# 6. Going further

You've got a site, it's published, it's yours. This page is the stuff you might
want in month two.

Nothing here is necessary. Skim it, remember what exists, come back when you
want one of them.

---

## Using a custom font

The starter uses fonts already installed on people's computers. That's why it
loads instantly and works offline. But if you want something with more
personality:

### From Google Fonts

1. Go to [fonts.google.com](https://fonts.google.com) and find one you like.
2. Click **Get font**, then **Get embed code**. You'll get some `<link>` tags.
3. Open `src/_includes/partials/head.njk` and paste them just above the
   `<link rel="stylesheet" href="/assets/css/style.css">` line.
4. Open `src/_data/themes.js` and change the theme's heading font:

   ```js
   fonts: { heading: `"Fraunces", Georgia, serif`, body: fonts.sans, mono: fonts.mono },
   ```

   Keep a couple of fallbacks after your font name, in case it fails to load.

**Two fonts maximum**, and honestly one is usually better. Pick a font for your
headings and leave the body text as the default — that's what most well-designed
sites do.

Each font weight you load costs a little loading time. One weight of one font is
plenty. Resist the urge to load nine.

### A note on privacy

Google Fonts loads from Google's servers, which means Google sees your visitors'
IP addresses. In the EU and UK this has caused real legal trouble for people.

If that matters to you, download the font files instead, put them in
`src/assets/fonts/`, and use `@font-face` in your CSS. Ask an AI to walk you
through it — it's about ten lines and the prompt in
[Working with AI](ai-prompts.md) covers this kind of question well.

---

## Adding a social icon that isn't included

Open `src/_includes/partials/icons.njk`. Each icon is a block like:

```njk
{%- elif name == "instagram" -%}
  <svg ...>...</svg>
```

To add one:

1. Find an SVG icon — [Simple Icons](https://simpleicons.org) has every brand,
   free to use.
2. Copy an existing block, change the name in the `elif` line.
3. Paste the icon's `<path>` into the `<svg>`, keeping the `<svg ...>` wrapper
   that's already there so it inherits size and colour.
4. Use your new name in `site.js`.

If you'd rather not bother, an unrecognised name just shows as a small text
pill. That looks perfectly good.

---

## Making a new kind of page

Say you want a "Reading" section with its own list, separate from the blog.

The pattern is always the same three pieces:

**1. A folder for the content** — `src/pages/reading/`, one Markdown file per
book.

**2. A settings file for that folder** — `src/pages/reading/reading.11tydata.js`,
copied from `src/pages/gallery/gallery.11tydata.js`. This gives every file in
the folder the same layout and address pattern.

**3. A collection**, so you can loop through them. In `eleventy.config.js`, copy
the gallery collection and change the two names:

```js
eleventyConfig.addCollection("reading", (collectionApi) =>
  collectionApi
    .getFilteredByGlob("src/pages/reading/*.md")
    .sort((a, b) => (a.data.order || 99) - (b.data.order || 99))
);
```

**4. A page that displays it** — copy `src/pages/gallery.njk`, rename it, change
`collections.gallery` to `collections.reading`.

This is a good one to do with AI: you can describe exactly what you want and
point at the four files it should copy from.

---

## Understanding the template language

The `.njk` files are written in **Nunjucks**. There are only three things in it:

```njk
{{ site.name }}
```
Put a value here.

```njk
{% if site.author.photo %} … {% endif %}
```
Only show this bit if that thing exists.

```njk
{% for post in collections.posts %} … {% endfor %}
```
Repeat this bit once for each item.

That's genuinely most of it. The `|` character is a filter — `{{ date |
readableDate }}` means "take the date and run it through the readableDate
function", which turns `2026-07-08` into `July 8, 2026`. All the filters are
defined in `eleventy.config.js`, with comments.

---

## Making the site faster with images

The starter copies images through as-is, which is simple and predictable. If you
end up with a lot of photographs, you may want them resized automatically into
modern formats.

The tool is [`@11ty/eleventy-img`](https://www.11ty.dev/docs/plugins/image/).
It's a genuine step up in complexity, so only bother when your site actually
feels slow.

Before you reach for it, just shrink your images with [Squoosh](https://squoosh.app).
That solves it for most people permanently.

---

## Analytics, if you want them

The starter has no tracking at all, which is why there's no cookie banner.

If you want to know how many people visit, avoid Google Analytics — it's why the
banners exist. Use something that doesn't track individuals:

- [GoatCounter](https://www.goatcounter.com) — free for personal sites
- [Plausible](https://plausible.io) or [Fathom](https://usefathom.com) — paid,
  around $9/month

Each gives you one line of script to paste into
`src/_includes/partials/head.njk`. No banner needed, because there's nothing to
consent to.

Also worth asking: will the number change what you do? If not, it's a small
pleasure to run a website nobody is counting.

---

## Letting people subscribe

Your site already has an RSS feed at `/feed.xml`. Anyone using a reader app can
follow your posts with no algorithm in between. It updates itself; you don't
have to do anything.

Add a link to it in your `social:` list so people can find it:

```js
{ icon: "rss", label: "RSS", url: "/feed.xml" },
```

For an email newsletter, [Buttondown](https://buttondown.email) and
[EmailOctopus](https://emailoctopus.com) both have free tiers and give you an
embed snippet you can paste into a page or the footer.

---

## What's worth learning next

In rough order of how much they'll pay you back:

**1. HTML** — the boxes and labels a page is made of. A couple of afternoons.
Suddenly every template file makes sense.

**2. CSS** — how things look. Infinite depth, but the first 20% covers almost
everything you'll want. Learn `flexbox` and `grid` and you can build any layout
you can picture.

**3. Markdown** — you already know it, from the post at
`/blog/markdown-in-five-minutes/`.

**4. Git** — the version history underneath GitHub Desktop. Learn it when the
Desktop app stops being enough, not before.

**5. JavaScript** — genuinely optional. This site doesn't use any. Learn it if
you want things to move and respond, not because you think you're supposed to.

Good places: [MDN](https://developer.mozilla.org/) for reference,
[web.dev/learn](https://web.dev/learn/) for structured courses,
[CSS-Tricks](https://css-tricks.com) for "how do I do this specific thing".

But the best way is the one you're already doing: wanting a specific change,
then finding out how to make it.

---

## When to outgrow this starter

You don't have to. Plenty of people run a site like this for years and it stays
fast, cheap and entirely theirs.

Consider moving on when:

- You want people to log in, or buy something directly
- You want to write in a proper editor rather than files — look at
  [Decap CMS](https://decapcms.org), which bolts onto exactly this setup
- You've got hundreds of pages and builds are getting slow

Even then, your writing is plain Markdown and your images are plain files.
Everything in `src/` comes with you wherever you go next.

That's the actual point of building it this way.

---

**Back to [the guide](../README.md#the-guide)**
