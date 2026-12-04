# AI Prompts for Running a Company

Plain-language prompts for everyday company work, each run on two AI models with its real output and limits shown. Part of the [Operating Handbook](../README.md).

Every prompt here has a page on [codymclain.com/prompts](https://www.codymclain.com/prompts) with the answer it really produced, a note on how a second model did on the same case, and the places it falls short. This folder is the same library in two forms you can take with you: text to copy, and skills to install.

| Prompt | For | Evidence | Install |
|---|---|---|---|
| [Difficult Email Reply Prompt](difficult-email-reply.md) | Email | [Real output](https://www.codymclain.com/prompts/difficult-email-reply) | [Skill](../skills/difficult-email-reply/SKILL.md) |
| [Edit My Writing Prompt That Keeps Your Voice](edit-my-writing.md) | Editing | [Real output](https://www.codymclain.com/prompts/edit-my-writing) | [Skill](../skills/edit-my-writing/SKILL.md) |
| [Meeting Notes to Action Items Prompt](meeting-notes-to-action-items.md) | Meetings | [Real output](https://www.codymclain.com/prompts/meeting-notes-to-action-items) | [Skill](../skills/meeting-notes-to-action-items/SKILL.md) |
| [Pressure-Test a Plan Prompt](pressure-test-a-plan.md) | Decisions | [Real output](https://www.codymclain.com/prompts/pressure-test-a-plan) | [Skill](../skills/pressure-test-a-plan/SKILL.md) |
| [Write a Procedure Prompt for Handing Off a Task](write-a-procedure.md) | Delegation | [Real output](https://www.codymclain.com/prompts/write-a-procedure) | [Skill](../skills/write-a-procedure/SKILL.md) |
| [Spreadsheet Analysis Prompt That Shows Its Numbers](analyze-a-spreadsheet.md) | Data | [Real output](https://www.codymclain.com/prompts/analyze-a-spreadsheet) | [Skill](../skills/analyze-a-spreadsheet/SKILL.md) |
| [Turn One Article Into Social Posts Prompt](turn-an-article-into-posts.md) | Content | [Real output](https://www.codymclain.com/prompts/turn-an-article-into-posts) | [Skill](../skills/turn-an-article-into-posts/SKILL.md) |
| [Summarize a Document for a Decision Prompt](summarize-a-document.md) | Reading | [Real output](https://www.codymclain.com/prompts/summarize-a-document) | [Skill](../skills/summarize-a-document/SKILL.md) |

## Use a prompt

Open a file in this folder, copy the prompt, replace each part in [SQUARE BRACKETS AND CAPITALS] with your own details, and paste it into Claude, ChatGPT or any other chat assistant.

## Install them as skills

A skill is the same prompt in a form an AI tool loads on its own when the task comes up, so you stop pasting it. Each skill asks for whatever it still needs from you, then runs the prompt.

**Claude Code**

```
/plugin marketplace add neocody/operating-handbook
/plugin install business-prompts@operating-handbook
```

**Other tools that read Agent Skills**

```
npx skills add neocody/operating-handbook
```

**Claude desktop or web app:** download one of these eight folders from `skills/`, zip it, and upload it under Customize > Skills.

These skills are plain text with no scripts. Read one before you install it: each is a single short file.

## How these were run

Each prompt was run on a made-up example with every model named on its page. The page shows the first model’s answer and says how the others compared. We ran the models through their makers’ tools for developers, not the Claude or ChatGPT apps. It is not a controlled study.

On December 4, 2026 the skill form of each prompt was loaded in Claude Code with Claude Sonnet 5.5 and given the same made-up case as an ordinary request that did not mention the skill. All eight loaded on their own and answered in the shape the prompt asks for. We did not check every fact in those answers the way we did for the prompt runs.

## Licence and changes

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): copy, adapt and reuse these, including commercially, with credit and a link to https://www.codymclain.com/prompts.

The files in this folder and the eight matching skills are generated from the website, so a pull request against them would be overwritten. If a prompt fails for you, open an issue with what you gave it and what came back.
