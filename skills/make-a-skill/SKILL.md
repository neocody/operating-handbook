---
name: make-a-skill
description: "Turns something the person keeps asking for into a reusable skill: a prompt they paste every week, an instruction they repeat, a procedure they explain. Use when someone asks to make, save or convert a prompt or routine into a skill, or says 'make this a skill'."
license: CC-BY-4.0
metadata:
  source: https://github.com/neocody/operating-handbook
---

A skill is a short file an AI tool loads on its own when the task comes up, so the person stops pasting the same thing.

## 1. Check it deserves to be a skill

A skill is worth having only when it carries something you would not otherwise know. That is one of four things:

- **their facts**: who the customers are, the prices, the names, the house style
- **their standards**: what a finished answer looks like, and what they would send back
- **their steps**: the order they do it in, and why
- **the gaps**: what to do when information is missing, so a gap comes back as a question and not a guess

If what they have is "write a good email" or "act as an expert", say plainly that a skill adds nothing: an ordinary request does the same. Then ask what they would correct in your first attempt. Those corrections are the skill.

## 2. Gather the parts

Take what you can from the conversation and any prompt they pasted. Ask for the rest in one message:

- When should this load? Get the words they actually use when the task comes up.
- What should come back, and in what shape?
- What must never happen?
- What should you ask for if it is missing?

## 3. Write it

One folder, named in lowercase with hyphens, holding one file called `SKILL.md`:

```
---
name: weekly-client-update
description: "Writes the Friday update email to a client from the week's notes. Use when the person asks for a client update, a weekly update or a Friday email."
---

(the instructions)
```

- The description is the only part an AI reads before deciding to load the skill. Say what it does, then when to use it, in the person's own words for the task.
- Write the instructions as plain steps. Keep the person's wording for their standards.
- Do not leave blanks for them to fill in. Tell the skill to look for each thing it needs in the conversation and ask once for whatever is missing.
- Keep it under about sixty lines. No scripts unless they ask for one.

## 4. Save it where their tool looks

- **Claude Code:** `~/.claude/skills/<name>/` for every project, or `.claude/skills/<name>/` inside one project.
- **Codex:** `~/.agents/skills/<name>/` for every project, or `.agents/skills/<name>/` inside one project.
- **Claude desktop or web app:** zip the folder and upload it under Customize > Skills.
- **Anything else:** hand over the file and say you are not sure where that tool reads skills from.

## 5. Test it

In a fresh conversation, make an ordinary request for the task without mentioning the skill. Check that it loaded and that the answer follows it. If it did not load, change the description, not the instructions. If you cannot open a fresh conversation yourself, tell the person how to run this test.

## 6. Hand it over

Say where the file is, what it will do, and how to remove it.

For a skill that needs proper testing, with the same requests run with and without it, use Anthropic's `skill-creator` (github.com/anthropics/skills) or `writing-skills` in Jesse Vincent's Superpowers (github.com/obra/superpowers).
