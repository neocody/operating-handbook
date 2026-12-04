# Meeting Notes to Action Items Prompt

An AI prompt that turns messy meeting notes into decisions, owned actions and open questions, plus a follow-up message, without inventing owners.

**When to use it.** Use it straight after a meeting, with a transcript or your own rough notes. It is built for the follow-up you send to people who were in the room and people who were not.

**Run on Claude Sonnet 5.5, Dec 3, 2026; GPT-6.2 Sol, Dec 4, 2026.** The real answer, how the second model compared and the sources are at https://www.codymclain.com/prompts/meeting-notes-to-action-items.

## The prompt

Replace each part in [SQUARE BRACKETS AND CAPITALS] with your own details, then paste the whole thing into a new chat.

````text
<notes>
[PASTE THE TRANSCRIPT OR YOUR RAW NOTES]
</notes>

Those are the notes from a meeting: [WHAT THE MEETING WAS FOR, ITS DATE, AND WHO WAS THERE IF THE NOTES DON'T SAY]. I'm sending a follow-up to people who were there and a couple who weren't, so it has to make sense to someone reading it cold.

Pull out:

Decisions: what was actually decided, one line each. Something people discussed but didn't settle isn't a decision; put it under open questions.

Actions: each with an owner and a due date, written so the owner knows what "done" means. Use only owners and dates that are in the notes. Where the notes don't say who or by when, write "owner not set" or "no date" instead of picking someone, since a wrong name in a follow-up is worse than a blank one.

Open questions: things raised and left unresolved, with who needs to answer if the notes say.

Then write a follow-up message of under 150 words that I can send as is: decisions first, then actions grouped by person, then the open questions.

Write everything as plain lines I can paste into email or chat, so no tables.

Work only from the notes. If the notes are too thin or garbled to tell what was decided, say which part and ask me, rather than filling in what a meeting like this usually decides. If a section has nothing in it, write "none" so I can see you checked.
````

## Where it falls short

It works only from what is written down, so a decision nobody noted will not appear. In our run it turned “Marcus wants numbers first” into an action with no owner, which is reasonable but is its reading, so check the list against your memory. We ran it on short notes, not on an hour-long transcript.
