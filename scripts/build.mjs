// Rewrites the generated parts (the picks in README.md, the catalogue inside the handbook skill, and CREDITS.md) from skills/handbook/catalog.json:
//   node scripts/build.mjs          write
//   node scripts/build.mjs --check  fail if a generated part is stale or a skill is in no plugin
import fs from 'node:fs';

const catalog = JSON.parse(fs.readFileSync('skills/handbook/catalog.json', 'utf8'));
const url = (set) => `https://github.com/${set.repo}${set.path ? `/tree/main/${set.path}` : ''}`;
const stars = (n) => (n ? `${Math.round(n / 1000).toLocaleString('en-US')}k stars` : '');
const code = (text) => `\`\`\`\n${text}\n\`\`\``;

const picks = catalog.groups.map((group) => {
  const sets = catalog.sets.filter((set) => set.group === group.id).map((set) => [
    `#### [${set.name}](${url(set)}) by ${set.creator}`,
    set.what,
    `- **Worth knowing:** ${set.standouts.map((name) => `\`${name}\``).join(', ')}`,
    `- **Licence:** ${set.licence}${set.stars ? `. ${stars(set.stars)} when checked.` : '.'}`,
    `- **Installs beyond text files:** ${set.beyond_text}`,
    `- **Us:** ${set.ours}`,
    code(set.install) + (set.install_other ? `\nOther tools:\n${code(set.install_other)}` : ''),
  ].join('\n\n'));
  return `### ${group.title}\n\n${sets.join('\n\n')}`;
}).join('\n\n');

const others = catalog.sets.filter((set) => set.repo !== 'neocody/operating-handbook');
const credits = `# Credits

Every set in this handbook belongs to the people who made it. Nothing of theirs is copied here: each one installs from its creator's own repository, under its creator's licence. Listing a set does not mean its creator endorses this list.

Checked on ${catalog.checked}.

| Set | Made by | Licence | Source |
|---|---|---|---|
${others.map((set) => `| ${set.name} | ${set.creator} | ${set.licence} | [${set.repo}](${url(set)}) |`).join('\n')}

## Where our own three skills come from

\`handbook\`, \`make-a-skill\` and \`learn-from-corrections\` were written from scratch for this repository. The ideas behind them have owners:

- Recording what an agent learns so the next session starts ahead: Garry Tan's gstack (\`/learn\`), Every's Compound Engineering (\`ce-compound\`) and Matt Pocock's \`retro\`.
- Testing a skill by running the same request with and without it: Anthropic's \`skill-creator\` and \`writing-skills\` in Jesse Vincent's Superpowers.
- Searching for a skill before writing one: Vercel's \`find-skills\`.

If a credit here is wrong or missing, open an issue and it will be corrected.
`;

// The skill carries its own copy, so an assistant sent to it by a link needs one page and no second file.
const groupTitle = Object.fromEntries(catalog.groups.map((group) => [group.id, group.title]));
const inline = (text) => text.split('\n').map((line) => `\`${line}\``).join(' then ');
const forSkill = `Checked on ${catalog.checked}. Licences and install commands change: step 4 says to re-read each set's own page.\n\n${catalog.sets.map((set) => [
  `### ${set.name} by ${set.creator}`,
  `- For: ${groupTitle[set.group]}`,
  `- What: ${set.what}`,
  `- Link: ${url(set)}`,
  `- Licence: ${set.licence}`,
  `- Beyond text files: ${set.beyond_text}`,
  `- Install: ${inline(set.install)}${set.install_other ? ` (other tools: ${inline(set.install_other)})` : ''}`,
].join('\n')).join('\n\n')}`;

const fill = (file, name, body) => {
  const text = fs.readFileSync(file, 'utf8');
  const [start, end] = [`<!-- ${name}:start -->`, `<!-- ${name}:end -->`];
  if (!text.includes(start) || !text.includes(end)) throw new Error(`${file} has lost its ${name} markers`);
  return [text, `${text.slice(0, text.indexOf(start) + start.length)}\n${body}\n${text.slice(text.indexOf(end))}`];
};
const SKILL = 'skills/handbook/SKILL.md';
const [readme, nextReadme] = fill('README.md', 'picks', picks);
const [skill, nextSkill] = fill(SKILL, 'catalogue', forSkill);

// Every skill folder must be offered by exactly one plugin, or an install would silently leave it out.
const listed = JSON.parse(fs.readFileSync('.claude-plugin/marketplace.json', 'utf8')).plugins.flatMap((plugin) => plugin.skills).sort();
const folders = fs.readdirSync('skills').map((name) => `./skills/${name}`).sort();
const problems = [];
if (listed.join() !== folders.join()) problems.push(`plugins list ${listed.length} skills but skills/ holds ${folders.length}: ${folders.filter((f) => !listed.includes(f)).concat(listed.filter((f) => !folders.includes(f))).join(', ')}`);

if (process.argv.includes('--check')) {
  if (nextReadme !== readme) problems.push('README.md picks are stale');
  if (nextSkill !== skill) problems.push(`${SKILL} catalogue is stale`);
  if (credits !== fs.readFileSync('CREDITS.md', 'utf8')) problems.push('CREDITS.md is stale');
} else {
  fs.writeFileSync('README.md', nextReadme);
  fs.writeFileSync(SKILL, nextSkill);
  fs.writeFileSync('CREDITS.md', credits);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`${catalog.sets.length} sets, ${folders.length} skills: ok`);
