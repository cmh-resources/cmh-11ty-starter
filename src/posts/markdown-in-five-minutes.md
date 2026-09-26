---
title: Markdown in five minutes
date: 2026-05-14
description: Everything you need to know to write pages on this site, and nothing you don't.
tags:
  - how this site works
---

All the writing on this site is done in something called **Markdown**. It's just
normal typing with a few symbols that mean "make this bold" or "make this a
heading". You already know most of it, because it's the same shorthand people have been
using in emails and messages for years.

Here's the whole thing. Keep this post around while you're getting started, then
delete it.

## Headings

```
## A big heading
### A smaller heading
#### Smaller still
```

Don't use a single `#` in your posts, because the post title at the top of the page is
already the main heading, and having two confuses screen readers and search
engines. Start at `##`.

## Bold, italics, links

```
**bold text**
*italic text*
[the words people click](https://example.com)
[a link to another page on your site](/about/)
```

## Lists

```
- first thing
- second thing
- third thing

1. first step
2. second step
3. third step
```

Leave a blank line before a list starts, or it won't work.

## Images

```
![a description of the picture](/assets/images/my-drawing.jpg)
```

Two things to know:

1. **Put the file in `src/assets/images/` first.** Then the path in your post
   starts with `/assets/images/`, no matter which folder the post is in.
2. **The bit in square brackets matters.** It's read aloud to people who can't
   see the image, and it shows up if the image fails to load. Describe what's in
   the picture, not "image" or "photo".

## Quotes

```
> Something someone else said, indented and set apart.
```

## A line across the page

```
---
```

## Code

Wrap a bit of code in `single backticks` to keep it inline. For a whole block,
use three backticks on their own line above and below it.

## A highlighted box

This site has one extra piece of styling for when you want a note to stand out:

```
<div class="note">

Your text goes here. Leave those blank lines above and below or the
markdown inside won't get processed.

</div>
```

Which looks like this:

<div class="note">

Useful for a heads-up, a caveat, or a "read this bit first".

</div>

## The bit at the top of every file

Every page and post starts with a block between two lines of dashes. That's
called **front matter**, and it's information about the post rather than part of
the post:

```
---
title: Markdown in five minutes
date: 2026-05-14
description: A short summary for the blog list and for Google.
tags:
  - how this site works
---
```

- `title`: shows as the heading, and in the browser tab
- `date`: controls the order posts appear in. Write it as year-month-day
- `description`: one sentence, shows on the blog list page and in search results
- `tags`: optional. Each one gets its own page at `/tags/whatever/`
- `draft: true`: optional. Add this line and the post shows while you're
  previewing on your own computer, but stays off the published site

The dashes and the spacing matter here. Everywhere else, Markdown is forgiving.

## That's genuinely it

There's more to Markdown, but this is 95% of what anyone actually uses. If you
want something the list above doesn't cover, ask an AI assistant: *"How do I make
a table in Markdown?"* is a fine question, and the answer will be correct.
