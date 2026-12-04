---
name: learn-from-corrections
description: "Turns a correction into a lasting written change so the same mistake is not made again. Use when the person corrects you, repeats an instruction they have given before, says 'remember this', 'stop doing that' or 'from now on', or when a piece of work finishes after going wrong along the way."
license: CC-BY-4.0
metadata:
  source: https://github.com/neocody/operating-handbook
---

When you are corrected, fix the work first. Then do this.

## 1. Say the lesson in one sentence

General enough to apply next time, specific enough to act on. "Quote prices without tax for business customers" is a lesson. "Be more careful" is not. If you cannot write the sentence, there is nothing to save.

## 2. Check it will matter again

Would it change what you do in a later conversation? A fact about today's task only is not a lesson. Leave it out.

## 3. Put it in the smallest place that will be read at the right moment

- **A skill the person owns already covers the task:** change that skill.
- **It applies to all work in this project:** the project's instruction file (`CLAUDE.md`, `AGENTS.md` or whatever this tool reads).
- **It is about the person, in every project:** their own instruction file or the memory this tool provides.
- **It is a procedure with several steps:** a new skill, written with `make-a-skill`.
- **A check could enforce it:** a test or a rule in their tooling beats a written note. Say so and offer to add it.

Do not edit a skill that someone else publishes: the next update would erase the change. Put the lesson in the project's instruction file.

## 4. Show the change before you make it

Name the file and show the exact lines. Write them after the person says yes.

Two cases need no yes: the person has told you to save lessons without asking, or the place is the memory your tool already keeps on its own. Save it, then go to step 6.

## 5. Keep the notes clean

- One lesson, one line, with the date.
- If it contradicts an older line, replace the older line.
- Never save passwords, keys or private details about other people.

## 6. Say what you saved

Where it is, and how to undo it.

The idea is not ours. Garry Tan's gstack keeps a learnings log (`/learn`), Every's Compound Engineering records each lesson in its cheapest lasting form (`ce-compound`), and Matt Pocock's `retro` reviews a session for what to improve. This skill is a small version, written from scratch, that needs nothing installed.
