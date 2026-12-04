# Turn One Article Into Social Posts Prompt

An AI prompt that turns one article into several social posts in your own voice, using only facts from the piece and naming the part each came from.

**When to use it.** Use it after you have published something longer: a newsletter, an article, a talk transcript. It is for getting several posts out of work you already did, without the result sounding like it came from a content machine.

**Run on Claude Sonnet 5.5, Dec 3, 2026; GPT-6.2 Sol, Dec 4, 2026.** The real answer, how the second model compared and the sources are at https://www.codymclain.com/prompts/turn-an-article-into-posts.

## The prompt

Replace each part in [SQUARE BRACKETS AND CAPITALS] with your own details, then paste the whole thing into a new chat.

````text
<piece>
[PASTE THE ARTICLE, NEWSLETTER OR TRANSCRIPT]
</piece>

<my_posts>
[PASTE TWO OR THREE POSTS YOU'VE PUBLISHED]
</my_posts>

I wrote the piece above and want [NUMBER] posts for [PLATFORM] from it. Readers there: [WHO THEY ARE AND WHAT THEY CARE ABOUT].

Each post should carry one idea from the piece that stands on its own for someone who never reads the original. Pick ideas that are specific to this piece (a number, a story, a claim people would argue with) over its general theme, since the general theme is what everyone else is already posting.

Write them in my voice, going by my sample posts for length, line breaks, how I open, and whether I use hashtags or emoji. Use only facts, numbers and stories that are in the piece. Don't add statistics, quotes or examples, and don't sharpen a claim beyond what I wrote, because I have to stand behind every post.

For each post give me the post, ready to copy, then one line saying which part of the piece it came from.

Make the posts different in shape from each other. If the piece only has material for fewer good posts than I asked for, give me the good ones and say so rather than padding.

After the posts, tell me in a sentence which one you'd publish first and why.
````

## Where it falls short

It can only copy the voice it is shown, so with no sample posts expect a generic tone. In our run every number traced back to the piece, but it compresses: “after raising prices” stands for what the piece describes as the two months after the increase was announced. Check each post against your piece before you publish, because you are the one who has to stand behind it. Its pick of which post to publish first is a guess about your readers, not data.
