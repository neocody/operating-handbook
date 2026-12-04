# Spreadsheet Analysis Prompt That Shows Its Numbers

An AI prompt for spreadsheet data that checks the rows for errors first, shows the numbers behind each claim, and keeps findings apart from guesses.

**When to use it.** Use it when you have an export of a few dozen rows and a decision to make from it: where to cut spend, which product is slipping, which customers pay late. It is for people who can read a spreadsheet but would not call themselves analysts.

**Run on Claude Sonnet 5.5, Dec 3, 2026; GPT-6.2 Sol, Dec 4, 2026.** The real answer, how the second model compared and the sources are at https://www.codymclain.com/prompts/analyze-a-spreadsheet.

## The prompt

Replace each part in [SQUARE BRACKETS AND CAPITALS] with your own details, then paste the whole thing into a new chat.

````text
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
````

## Where it falls short

It reads the rows as text and does the sums itself. We ran it on 25 rows and have not tested a long file; for one, use a chat tool that can run code on the file, or build the pivot table it suggests. We checked every figure in this run by hand and the arithmetic held, apart from a $5 rounding slip in a part we trimmed. Correct sums are not proof, though. Its advice rests on each channel’s average return, which cannot show what the next dollar of spend earns, and “brought $950 more revenue” describes two numbers that moved together, not a proven cause. It cannot see your margins or anything else that is not in the export.
