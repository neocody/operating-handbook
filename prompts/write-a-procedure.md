# Write a Procedure Prompt for Handing Off a Task

An AI prompt that turns the way you describe a task into a numbered procedure a new person can follow, and marks every gap as a question for you.

**When to use it.** Use it when a task lives in your head and someone else is about to take it over: refunds, invoicing, setting up a new client, closing the month. Type it out the way you would explain it across a desk, or paste a recording of yourself talking it through. The messy version is fine. Leave the [ASK: your question] marker in the prompt as it is: that is how the AI flags its questions to you.

**Run on Claude Sonnet 5.5, Dec 3, 2026; GPT-6.2 Sol, Dec 4, 2026.** The real answer, how the second model compared and the sources are at https://www.codymclain.com/prompts/write-a-procedure.

## The prompt

Replace each part in [SQUARE BRACKETS AND CAPITALS] with your own details, then paste the whole thing into a new chat.

````text
<how_i_do_it>
[DESCRIBE HOW YOU DO THE TASK, AS ROUGH AS YOU LIKE, OR PASTE A TRANSCRIPT OF YOURSELF TALKING IT THROUGH]
</how_i_do_it>

That's how I do [THE TASK] at the moment. I want to hand it to [WHO WILL DO IT AND WHAT THEY ALREADY KNOW], so I need a written procedure they can follow without asking me.

Write it so that person could do the task correctly the first time.

Start with one or two sentences on what the task is for and what a correct result looks like, because someone who knows the purpose handles the odd case better than someone following steps blind.

Then the steps, numbered, one action each, in the order they happen. Name the tool, screen or file where each step happens. Where I made a judgement call, write the rule I seem to be using rather than "use judgement".

After the steps: how to check the result is right, and what to do when the common problems come up, using only problems I mentioned.

I've done this so often that I'll have skipped things that are obvious to me. Don't fill those gaps with what's usual for a task like this. Mark each one in the step where it belongs as [ASK: your question], and list all the questions again at the end so I can answer them in one go.

Keep my names for things. Write plain numbered text I can paste into a document, so no tables.
````

## Where it falls short

The first answer is a draft, not a finished procedure. In our run it came back with 18 questions, and the procedure is only as good as your answers to them. Where you made a judgement call it writes a rule, as asked, and the rule can be firmer than your habit: in our run “usually half” became an instruction to refund half. Confirm each of those rules before you hand the procedure over, and follow it once yourself while doing the task. A few lines of its check list were also its own reading of the notes.
