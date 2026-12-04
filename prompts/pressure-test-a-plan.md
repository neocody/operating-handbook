# Pressure-Test a Plan Prompt

An AI prompt that makes the case against your plan: the three likeliest ways it fails, the assumptions you haven’t backed up, and what to test first.

**When to use it.** Use it before you commit money or people to a plan you already like: a hire, a price change, a new product line. It is most useful when everyone around you agrees with you.

**Run on Claude Sonnet 5.5, Dec 3, 2026; GPT-6.2 Sol, Dec 4, 2026.** The real answer, how the second model compared and the sources are at https://www.codymclain.com/prompts/pressure-test-a-plan.

## The prompt

Replace each part in [SQUARE BRACKETS AND CAPITALS] with your own details, then paste the whole thing into a new chat.

````text
I'm about to commit to the plan below and I want it tested before I do. I'm close to it and the people around me mostly agree with me, so I need the case against it made properly.

<plan>
[DESCRIBE THE PLAN: WHAT YOU'LL DO, WHY, WHAT IT COSTS, WHAT YOU EXPECT TO HAPPEN AND BY WHEN]
</plan>

What I can't change: [BUDGET, DEADLINE, PEOPLE, PROMISES ALREADY MADE]
What would make this a failure: [THE OUTCOME YOU MOST WANT TO AVOID]

First, tell me in two or three sentences what the plan gets right, so I know you've understood it and what's worth keeping.

Then give me the three strongest reasons it could fail. For each: what goes wrong, what would have to be true for that to happen, the earliest sign I'd see, and what it would cost me to check or reduce that risk now. Pick the reasons specific to this plan and my constraints. Risks that apply to any plan ("execution is hard", "the market may shift") don't help me.

Then list the assumptions the plan depends on that I haven't backed up, most important first, and say which single one you'd test before spending anything.

Where you'd need to know something I haven't told you to judge a risk, ask me instead of assuming, and mark anything you're estimating as an estimate.

End with your honest read: go ahead, go ahead with a specific change, or stop and find out something first. If the plan is sound, say so. I don't need objections invented to fill the list.
````

## Where it falls short

The answer is long. Its figures mix your numbers with its own estimates about your industry, which it labels, and it cannot know your customers. We checked the arithmetic in this run by hand. The sums held, but one phrase is looser than it reads: “2+ years to break even” is when the monthly saving first covers the monthly cost, around month 27. Earning back everything spent up to then takes until about month 53. Check the numbers in your own run before you repeat one to anyone.
