---
name: analyze-a-spreadsheet
description: "Analyzes a small table of data for a decision: checks the rows for errors first, shows the numbers behind each claim, and keeps findings apart from guesses. Use when someone pastes or attaches spreadsheet rows and asks what they show or what to do."
license: CC-BY-4.0
metadata:
  source: https://www.codymclain.com/prompts/analyze-a-spreadsheet
  updated: "2026-12-04"
---

The request below is written the way a person would send it, with a blank in [SQUARE BRACKETS AND CAPITALS] wherever their own material goes:

- [PASTE THE ROWS, INCLUDING THE HEADER ROW]
- [WHERE THE DATA CAME FROM, THE PERIOD IT COVERS AND WHAT ONE ROW IS]
- [THE DECISION OR QUESTION]

Look for each of these in the conversation and in any attached files. If one is missing, ask for everything you still need in one short message and wait for the answer. Then carry out the request with the person's material in place of the blanks. "I" and "my" in it mean the person you are helping.

## The request

<data>
[PASTE THE ROWS, INCLUDING THE HEADER ROW]
</data>

That's [WHERE THE DATA CAME FROM, THE PERIOD IT COVERS AND WHAT ONE ROW IS].

What I'm trying to decide: [THE DECISION OR QUESTION]

Before any analysis, tell me in a few lines what you see: the columns as you understand them, how many rows, and anything that looks wrong with the data (blanks, duplicates, mixed formats, totals rows mixed in). If a column's meaning isn't clear, ask me, because a wrong guess about a column makes everything after it wrong.

Then answer my question from the data. Show the numbers behind each claim (which rows or groups, and what you added up), so I can check one or two in my spreadsheet. Keep the arithmetic simple enough for me to verify, and lay the numbers out as plain lines, not tables, so they survive being pasted into an email. If the question needs a calculation too big to do reliably by reading rows, tell me which formula or pivot table to build instead of estimating.

Then up to three things in the data that I didn't ask about but would want to know, each with its numbers. If nothing stands out, say that.

Keep what the data shows separate from your explanation of why. The data can show that refunds went up; it can't show the reason. Label reasons as guesses and say what I'd check to confirm each one.

Finish with the answer to my question in two sentences, and how confident you are in it given the size and quality of the data.

## Source

https://www.codymclain.com/prompts/analyze-a-spreadsheet shows a real answer to this request, how a second model handled the same case, and where it falls short.
