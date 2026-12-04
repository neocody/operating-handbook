# Operating Handbook

The best AI skill sets from the people who make them, in one handbook: credited, linked to the source, and able to set your AI up for the work you do.

The name comes from flying. Every aircraft has a pilot's operating handbook, the document a pilot reads before flying that type. This is that document for an AI that is about to do your work.

A skill is a short file your AI tool loads on its own when a task comes up. The good ones are not clever prompts. They are a way of working, written down by someone who has done the work: how Theo Browne gets a change merged, how Garry Tan has an idea questioned before any code is written, how Jesse Vincent makes an agent prove a thing works before it says so. This repository picks the sets worth having, says who made each one and what it installs, and gives your AI a way to choose among them for you.

## Start here

Paste this into Claude Code, Codex, or any AI tool that can open a web page:

```
Read https://raw.githubusercontent.com/neocody/operating-handbook/main/skills/handbook/SKILL.md and follow it to set yourself up for my work. If you cannot open web pages, say so.
```

It will ask what you do, recommend three sets at most, tell you what each one installs before anything runs, and then write skills of your own for the things you keep explaining.

## Or install it

**Claude Code**

```
/plugin marketplace add neocody/operating-handbook
/plugin install handbook@operating-handbook
```

**Other tools that read Agent Skills**

```
npx skills add neocody/operating-handbook
```

That gives you three skills, each one short text file with no scripts:

| Skill | What it does |
|---|---|
| [`handbook`](skills/handbook/SKILL.md) | Finds out what work you do, recommends sets from the catalogue below, and installs only what you say yes to. |
| [`make-a-skill`](skills/make-a-skill/SKILL.md) | Turns a prompt you keep pasting, or a routine you keep explaining, into a skill. |
| [`learn-from-corrections`](skills/learn-from-corrections/SKILL.md) | When you correct your AI, proposes a small written change so the mistake is not repeated. |

## Why a skill and not just asking

If a prompt only says "write a good email", it adds nothing. Your AI already tries to. A skill earns its place when it carries something the AI would not otherwise know:

- **your facts:** who your customers are, your prices, your house style
- **your standards:** what a finished answer looks like, and what you would send back
- **your steps:** the order you do the work in
- **the gaps:** what to do when information is missing, so you get a question and not a confident guess

And it loads by itself. You stop pasting.

## The sets

Facts below were read from each repository on December 4, 2026. Star counts move; licences and install commands can change, so read a set's own page before you install it.

<!-- picks:start -->
### A way of working, for any coding

#### [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent

A complete working method for a coding agent: talk the design through, write the plan, write the test first, build in small reviewed steps, and show proof before saying done.

- **Worth knowing:** `brainstorming`, `writing-plans`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`

- **Licence:** MIT. 333k stars when checked.

- **Installs beyond text files:** A hook that runs at the start of every session and tells the agent to look for a matching skill before any task.

- **Us:** Installed in our own setup.

```
/plugin install superpowers@claude-plugins-official
```

#### [Matt Pocock's skills](https://github.com/mattpocock/skills) by Matt Pocock

Small skills you call by name, each fixing one way agents go wrong, with you steering: be questioned about a plan, turn a conversation into a spec and tickets, sort issues, debug properly.

- **Worth knowing:** `grill-with-docs`, `to-spec`, `to-tickets`, `triage`, `diagnosing-bugs`, `retro`

- **Licence:** MIT. 339k stars when checked.

- **Installs beyond text files:** Mostly text files. A few skills carry script templates, and one optional skill (`git-guardrails-claude-code`) adds a hook to your Claude settings that blocks dangerous git commands, if you run it. Its README asks you to run `/setup-matt-pocock-skills` once in each project.

- **Us:** Not installed in our setup; listed on its reputation.

```
claude plugin install mattpocock-skills@claude-plugins-official
```
Other tools:
```
npx skills@latest add mattpocock/skills
```

### Getting changes reviewed and merged

#### [tstack](https://github.com/t3dotgg/tstack) by Theo Browne

Ten short skills for taking a change from code to a merged pull request: prove it, have other models review it, file it, watch it through its checks, merge it.

- **Worth knowing:** `full-send`, `full-stop`, `council`, `sol-loop`, `takeover`, `babysit-pr`

- **Licence:** MIT. 5k stars when checked.

- **Installs beyond text files:** One small helper script. The thing to know is behaviour, not installation: saying "full send" gives the agent permission to merge without you watching.

- **Us:** Two of its skills (council, sol-loop) are adapted in our setup, with credit.

```
git clone https://github.com/t3dotgg/tstack && cp -R tstack/skills/* ~/.claude/skills/
```

#### [gstack](https://github.com/garrytan/gstack) by Garry Tan

An engineering team in one install: question the idea, review the plan, review the code with a second model, test in a real browser, ship. Ten skills install by default; about fifty more come in packs you opt into, including `/learn`, a log of what it learned about your project, and `/retro`.

- **Worth knowing:** `/office-hours`, `/autoplan`, `/review`, `/qa`, `/careful`, `/gstack-ship`

- **Licence:** MIT. 143k stars when checked.

- **Installs beyond text files:** A lot: a setup script that builds local tools and registers hooks in your Claude settings, including a guard against destructive commands. Its privacy page says the update check and second-model reviews are on by default and telemetry is off unless you turn it on.

- **Us:** Not installed in our setup; listed on its reputation.

```
git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup
```

### Bigger projects, planned in writing first

#### [GSD Core](https://github.com/open-gsd/gsd-core) by the Open GSD project

Project work in phases: discuss, plan, build, verify, with each plan run in a fresh context so long projects do not degrade. It continues the archived get-shit-done project.

- **Worth knowing:** `/gsd-new-project`

- **Licence:** MIT. 12k stars when checked.

- **Installs beyond text files:** A lot: an installer, helper programs and about thirty hook files (a status line, context and safety guards). Its hook documentation says a check for new versions runs in the background at the start of every session.

- **Us:** An earlier GSD release is installed in our setup.

```
npx @opengsd/gsd-core@latest
```

#### [BMAD Method](https://github.com/bmad-code-org/BMAD-METHOD) by BMad Code, LLC

Agile roles as agents: an analyst, a product manager, an architect and a developer who hand written documents to each other. The command below installs version 7; version 6 used different skill names.

- **Worth knowing:** `bmad-agent-analyst`, `bmad-agent-pm`, `bmad-agent-architect`, `bmad-agent-dev`, `bmad-code-review`, `bmad-retrospective`

- **Licence:** MIT (the BMAD name and logo are trademarks). 56k stars when checked.

- **Installs beyond text files:** An installer that asks which modules and tools you want.

- **Us:** Version 6 is installed in our setup.

```
npx bmad-method
```

### Design and frontend

#### [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus

Design taste written down as rules, plus a checker that flags the generic look AI interfaces tend to have. One skill with sub-commands: critique, polish, audit and more.

- **Worth knowing:** `/impeccable init`, `/impeccable critique`, `/impeccable polish`, `npx impeccable detect`

- **Licence:** Apache-2.0. 122k stars when checked.

- **Installs beyond text files:** A command-line tool and a design-check hook. Its README says the skill fetches design directions from the impeccable.style catalogue, and that anonymous telemetry and a daily update check are on unless you decline: the installer asks once, with yes as the default, and `npx impeccable telemetry off` turns them off.

- **Us:** Installed in our own setup.

```
npx impeccable install
```

### Video and motion

#### [HyperFrames](https://github.com/heygen-com/hyperframes) by HeyGen

Video made from HTML: the agent writes a page and it renders to an MP4, with a registry of ready-made blocks.

- **Worth knowing:** `hyperframes`, `hyperframes-cli`, `hyperframes-registry`

- **Licence:** Apache-2.0. 96k stars when checked.

- **Installs beyond text files:** A command-line tool that previews and renders video on your machine.

- **Us:** Installed in our own setup.

```
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```
Other tools:
```
npx skills add heygen-com/hyperframes
```

#### [GSAP skills](https://github.com/greensock/gsap-skills) by GreenSock

The animation library's own skills: timelines, scroll-driven animation, React use, performance.

- **Worth knowing:** `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`

- **Licence:** MIT. 20k stars when checked.

- **Installs beyond text files:** Nothing found: skill files only when checked.

- **Us:** Installed in our own setup.

```
npx skills add https://github.com/greensock/gsap-skills
```

#### [Remotion skills](https://github.com/remotion-dev/skills) by Remotion

Skills for making video with React: creating a project, captions, maps, rendering.

- **Worth knowing:** `remotion-create`, `remotion-captions`, `remotion-render`

- **Licence:** No licence file in the skills repository, and Remotion itself has its own licence terms for companies. 9k stars when checked.

- **Installs beyond text files:** Skill files; Remotion itself is a separate install.

- **Us:** Installed in our own setup.

```
npx skills add remotion-dev/skills
```

### Learning from its own work

#### [Compound Engineering](https://github.com/EveryInc/compound-engineering-plugin) by Every

Built on one idea: each piece of work should make the next one easier. After work is verified it records the lesson in the cheapest form that will last, such as a test, a rule or a note.

- **Worth knowing:** `ce-brainstorm`, `ce-plan`, `ce-work`, `ce-code-review`, `ce-compound`, `ce-retro`

- **Licence:** MIT. 26k stars when checked.

- **Installs beyond text files:** Many of its skills carry helper scripts (shell, Python and Node), including ones that call other models for review. Read a skill's scripts folder before you rely on it.

- **Us:** Not installed in our setup; listed on its reputation.

```
/plugin marketplace add EveryInc/compound-engineering-plugin
/plugin install compound-engineering
```

### Finding and making skills

#### [Anthropic's skills](https://github.com/anthropics/skills) by Anthropic

The reference skills from the company that defined the format. The one to know is skill-creator, which drafts a skill, runs it against test requests with and without the skill, and revises it. Also frontend design and document skills.

- **Worth knowing:** `skill-creator`, `frontend-design`, `webapp-testing`, `mcp-builder`, `docx / pdf / pptx / xlsx`

- **Licence:** Apache-2.0 on most skills, stated in the skill's own folder; the repository has no single licence file. 204k stars when checked.

- **Installs beyond text files:** Some skills carry scripts (the document skills, for example). Anthropic describes them as examples.

- **Us:** Its frontend-design skill is installed in our setup.

```
/plugin marketplace add anthropics/skills
/plugin install example-skills@anthropic-agent-skills
```

#### [skills (the installer) and find-skills](https://github.com/vercel-labs/skills) by Vercel

The `npx skills` installer that most sets here support, and find-skills, which searches the skills.sh directory when you ask whether a skill exists for something.

- **Worth knowing:** `find-skills`, `npx skills add`, `npx skills find`

- **Licence:** MIT. 42k stars when checked.

- **Installs beyond text files:** A command-line tool run through npx, which sends anonymous usage data unless you set `DISABLE_TELEMETRY=1`. A directory search can return copies and forks, so check who published a result before installing it.

- **Us:** find-skills is installed in our setup.

```
npx skills add vercel-labs/skills --skill find-skills
```

### Everyday company work

#### [Business prompts](https://github.com/neocody/operating-handbook/tree/main/prompts) by Cody McLain

Eight skills for the work that fills a founder's week, each with a page showing the answer it really produced on two models and where it falls short.

- **Worth knowing:** `difficult-email-reply`, `pressure-test-a-plan`, `meeting-notes-to-action-items`, `write-a-procedure`

- **Licence:** CC BY 4.0.

- **Installs beyond text files:** Nothing: each skill is one short text file.

- **Us:** Ours. Part of this repository.

```
/plugin marketplace add neocody/operating-handbook
/plugin install business-prompts@operating-handbook
```
<!-- picks:end -->

The eight business prompts are also there as plain text to copy, each with its evidence: see [prompts/](prompts/README.md).

## What is left off, and why

- **The very large lists.** There are directories with thousands of skills. They are useful for searching, and `find-skills` above searches one of them. This is the opposite: a short list someone has to answer for.
- **Two sets that do the same job.** Each "way of working" set wants to run the whole task, so installing several sets them against each other. Pick one.
- **Anything we could not read.** Every set here is public, with its files open to inspection.

## Before you install anything

A skill can carry scripts and hooks that run on your machine. The "installs beyond text files" line on each set says what we found. Read a set's files before you enable it, and install from the creator's own repository, which is where every command on this page points.

## Credit and licence

The sets in this handbook belong to their creators and stay in their creators' repositories. Nothing of theirs is copied here. Who made what, and under which licence, is in the [credits](CREDITS.md). Listing a set does not mean its creator endorses this list.

Our own writing here (the three skills, the catalogue and the business prompts) is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): copy, adapt and reuse it, including commercially, with credit and a link back.

Is a set missing, or a fact wrong? Open an issue. The `prompts/` folder and the eight business skills are generated from [codymclain.com/prompts](https://www.codymclain.com/prompts), so changes to those happen there.
