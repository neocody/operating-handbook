# Summarize a Document for a Decision Prompt

An AI prompt that summarizes a contract or long document for a decision: exact quotes with section numbers, what is easy to miss and what is missing.

**When to use it.** Use it when a contract, policy, proposal or long report lands on your desk and you have to decide something from it without time to read every line. Tell it what you were told or what you expect, because the gap between that and the text is often what matters most.

**Run on Claude Sonnet 5.5, Dec 3, 2026; GPT-6.2 Sol, Dec 4, 2026.** The real answer, how the second model compared and the sources are at https://www.codymclain.com/prompts/summarize-a-document.

## The prompt

Replace each part in [SQUARE BRACKETS AND CAPITALS] with your own details, then paste the whole thing into a new chat.

````text
<document>
[PASTE THE DOCUMENT]
</document>

That's [WHAT THE DOCUMENT IS AND WHO SENT IT]. I need to [THE DECISION OR ACTION, AND BY WHEN], and I have about [NUMBER] minutes to read your summary.

About me: [YOUR ROLE, WHAT YOU ALREADY KNOW, AND WHAT YOU WERE TOLD OR EXPECTED THE DOCUMENT TO SAY]

Give me:

The short version: three or four sentences on what this document says and what it asks of me.

What matters for my decision: the points that bear on it, most important first. For each, quote the exact words from the document and say where they are (section, page or paragraph), so I can check the wording myself before I rely on it.

What's unusual or easy to miss: deadlines, money, commitments on my side, automatic renewals, and anything that conflicts with what I told you I was expecting. Say "nothing unusual" if that's the case.

What it doesn't say: things I'd expect it to cover for this decision that are absent or vague.

Questions to ask before I act.

Work only from the document. Where the wording is ambiguous, show me the wording and the ways it could be read rather than choosing one. This is a summary to help me read, not legal advice, so tell me which parts deserve a professional's eye.
````

## Where it falls short

It is a reading aid, not legal advice, and it says so. It only knows the text you paste, so a signature page, a schedule or a law that changes the picture is invisible to it. We checked its quotes and arithmetic against the document in this run and they held. On anything that costs real money, have a professional read the parts it flags.
