# Edit My Writing Prompt That Keeps Your Voice

An AI editing prompt that fixes what gets in the reader’s way, leaves your style alone, and lists what it changed and why.

**When to use it.** Use it on a draft you wrote yourself: a client email, a post, a proposal section. It is for the stage where the content is right and you want a second pair of eyes, and where a full AI rewrite would make it sound like everyone else.

**Run on Claude Sonnet 5.5, Dec 3, 2026; GPT-6.2 Sol, Dec 4, 2026.** The real answer, how the second model compared and the sources are at https://www.codymclain.com/prompts/edit-my-writing.

## The prompt

Replace each part in [SQUARE BRACKETS AND CAPITALS] with your own details, then paste the whole thing into a new chat.

````text
Below is a draft I wrote. I want it edited, and I want it to still sound like me when you're done.

<draft>
[PASTE YOUR DRAFT]
</draft>

Who will read it: [THE READER, AND WHAT THEY ALREADY KNOW]
What I want them to do or understand afterwards: [THE POINT]
Where it's going: [EMAIL, POST, PROPOSAL, WEB PAGE]

Fix what gets in the reader's way: unclear sentences, a point that arrives too late, repetition, anything a reader with this background wouldn't follow, grammar and typos. Leave alone what is just my style, like my word choices, sentence rhythm and humour, even where you'd have written it differently. I'm asking for an editor, so when a sentence works, don't touch it.

Don't add new claims, examples or facts. If the draft needs something it doesn't have (a missing number, a step that's skipped, a claim with nothing behind it), tell me rather than writing it in.

Reply in three parts:
1. The edited draft, complete, so I can copy it.
2. What you changed and why: the changes that matter, each in one line, biggest first. Skip typo fixes.
3. What you'd still fix that only I can: missing information, a claim I should check, or a structural problem bigger than an edit.

If the draft is already in good shape, say so and make only the small fixes. A short list of changes is a fine answer.
````

## Where it falls short

It is conservative on purpose. A draft that needs restructuring gets a note in part 3, not a rewrite. In our run it treated comma splices as the writer’s style and left them, so if you want strict grammar, add that line yourself.
