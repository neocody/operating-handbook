# Difficult Email Reply Prompt

An AI prompt that drafts a reply to a hard email in your own voice, says only what you decided, and flags what you still need to answer.

**When to use it.** Use it when you know what your answer is but not how to word it: a client pushing on scope, a late payment, a request you have to turn down. You supply the decision in rough notes and a sample of how you write. The AI supplies the wording.

**Run on Claude Sonnet 5.5, Dec 3, 2026; GPT-6.2 Sol, Dec 4, 2026.** The real answer, how the second model compared and the sources are at https://www.codymclain.com/prompts/difficult-email-reply.

## The prompt

Replace each part in [SQUARE BRACKETS AND CAPITALS] with your own details, then paste the whole thing into a new chat.

````text
I need to reply to the email below, and I'd like a draft I can send with light edits.

<email_i_received>
[PASTE THE EMAIL OR THREAD]
</email_i_received>

<what_i_want_to_say>
[YOUR ANSWER IN ROUGH NOTES: THE DECISION, WHAT YOU CAN AND CAN'T DO, ANY DATES OR NUMBERS]
</what_i_want_to_say>

<how_i_write>
[PASTE ONE OR TWO EMAILS YOU'VE SENT, OR DESCRIBE YOUR STYLE IN A LINE]
</how_i_write>

About the situation: [WHO THIS PERSON IS TO YOU, AND HOW YOU WANT THINGS TO STAND AFTER THIS EMAIL]

Write the reply the way I would write it, using my sample for length, greeting, sign-off and how formal I am. Lead with the answer to what they asked, since they'll read the first two lines and skim the rest. Say only what's in my notes: if the reply needs a fact, date, price or commitment that I haven't given you, put it in [square brackets] as a question for me rather than guessing, because a confident wrong promise costs me more than a gap.

If they've raised something my notes don't address, don't answer it for me. List it under the draft so I can decide.

Give me the draft first, ready to copy. Under it, in a few plain lines: anything in brackets I need to fill in, anything they asked that I haven't answered, and one thing in the draft that could land badly with this person, if there is one.
````

## Where it falls short

It can only match the voice it is shown. With a one-line style description in place of a real sample, expect a more generic tone. It knows nothing about your history with the person beyond what you paste, so read the “could land badly” note as a prompt for your own judgement.
