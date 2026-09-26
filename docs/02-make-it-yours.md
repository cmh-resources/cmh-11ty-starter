# 2. Making it yours

**Time: an hour, or an afternoon if you get absorbed. You probably will.**

Everything on this page happens in one file: **`src/_data/site.js`**.

Open it in VS Code. It's long, but almost all of it is notes explaining what
each line does. Keep `npm start` running and your browser open next to your
editor. Every time you save, the page updates, and that feedback loop is what
makes this fun rather than tedious.

---

## The three rules of editing this file

Before you change anything:

1. **Change what's between the quote marks. Keep the quote marks.**
   `name: "Sam Rivers",` becomes `name: "Your Name",`, and the quotes stay.

2. **Keep the comma at the end of the line.** It separates one setting from the
   next. A missing comma is the single most common thing that breaks this file.

3. **Anything after `//` is a note to you.** The computer ignores it. You can
   delete those lines or leave them; it makes no difference.

If you break it, the terminal will say so and the page will stop updating.
Undo with **Ctrl+Z** (**Cmd+Z** on Mac) until it works again, then try the same
change more carefully. [Part 5](05-when-it-breaks.md) covers this properly.

---

## Your name and what you do

```js
name: "Sam Rivers",
tagline: "Illustrator and occasional writer, working slowly on purpose.",
```

`name` shows in the top-left of every page, in the browser tab, and as the big
heading on your homepage. It can be your name or your project's name.

`tagline` sits under it on the homepage. Keep it short: one line, under about
twelve words. It's the thing someone reads to work out whether to keep scrolling.

Don't spend an hour on the tagline. Write something adequate and change it in a
fortnight when you've thought of better.

```js
description: "The portfolio, sketchbook and notes of Sam Rivers…",
```

Nobody sees this on the page. It's what appears under your link in Google
results, and in the preview when someone shares your site. One clear sentence
saying what the site is.

---

## Your photo and introduction

```js
author: {
  photo: "/assets/images/profile.svg",
  photoAlt: "Sam Rivers, in a paint-stained apron",
  intro: "I draw for books, magazines…",
},
```

**To use your own photo:** put the image file into `src/assets/images/`, then
write its name in the `photo:` line. If your file is called `me.jpg`, the line
becomes:

```js
photo: "/assets/images/me.jpg",
```

Note the path starts with `/assets/`, not `src/assets/`. That's the address the
browser uses, not the folder on your computer. It trips everyone up once.

A square image works best, and anything from 300 to 800 pixels across is plenty.
It gets cropped to a circle. (Prefer a rounded square? See "Small changes worth
knowing" below.)

**`photoAlt`** is a description of the photo, read aloud to people using screen
readers and shown if the image fails to load. Describe what's in it. Don't write
"photo of me".

**Don't want a photo at all?** Set it to empty quotes and it disappears cleanly,
with the text taking the full width:

```js
photo: "",
```

**`intro`** is two or three sentences. This is the most important writing on your
site and the bit people most often get wrong by trying to sound professional.
Write it how you'd say it out loud to someone who asked what you do. You can use
`**bold**` and `[links](/about/)` in here.

---

## Colours and fonts

```js
theme: "cream",
colorMode: "auto",
accentColor: "",
```

**`theme`** takes one of four words. Change it, save, and the entire site
changes:

| | |
|---|---|
| `"cream"` | Warm paper, ink text, forest green. Serif headings. Calm and bookish. |
| `"ink"` | Black and white, high contrast, bold sans headings. Lets the work shout. |
| `"dusk"` | Deep blue night, lilac accent. Good if your work looks better dark. |
| `"bloom"` | Soft peach and terracotta, rounded corners. Handmade and friendly. |

Genuinely try all four before deciding. It takes ten seconds each and you may be
surprised.

**`colorMode`** decides light or dark:

- `"auto"` follows whatever the visitor's own computer is set to. Recommended,
  someone browsing at midnight gets dark, someone at noon gets light.
- `"light"` and `"dark"` force one, always.

**`accentColor`** overrides your theme's highlight colour: links, buttons, the
line under the current menu item. Leave it empty to use the theme's own. To
change it, put in a hex code:

```js
accentColor: "#c4562f",
```

A hex code is a `#` and six characters. Get one from
[coolors.co](https://coolors.co) or any colour picker. The site works out
automatically whether button text should be black or white on top of your
colour, so you can't accidentally make an unreadable button.

**Want a theme that isn't one of the four?** Open `src/_data/themes.js`, copy
one of the blocks, rename it, change the colours, then put your new name in
`theme:`. There are notes in that file explaining each colour.

---

## Your menu

```js
nav: [
  { label: "Work", url: "/portfolio/" },
  { label: "Gallery", url: "/gallery/" },
  { label: "Notes", url: "/blog/" },
  { label: "About", url: "/about/" },
  { label: "Contact", url: "/contact/" },
],
```

Each line is one menu item. `label` is what people see, `url` is where it goes.

- **Remove one:** delete the whole line.
- **Reorder:** move the lines around.
- **Rename:** change the label. "Notes" instead of "Blog", "Studio" instead of
  "Portfolio", and the address stays the same, only the word changes.
- **Add one:** copy an existing line and change both parts.

The `url` must match the page's actual address, with a slash at the start and
the end. If you add a menu item pointing at a page that doesn't exist, the link
just 404s. Nothing dramatic happens.

**Five items is about the limit** before a phone starts wrapping them onto two
lines. Three or four is better.

---

## Your links

```js
social: [
  { icon: "instagram", label: "Instagram", url: "https://instagram.com/yourname" },
  { icon: "email", label: "Email", url: "mailto:hello@example.com" },
],
```

These appear as small circular icons in the footer. Delete the lines you don't
use. An empty list `social: [],` is perfectly fine, and plenty of good sites have
no social links at all.

Icons available: `github`, `instagram`, `bluesky`, `mastodon`, `linkedin`,
`youtube`, `twitter`, `tiktok`, `substack`, `email`, `rss`, `website`.

If you use a name that isn't on that list, the site shows the label as a small
text pill instead. That looks fine, so don't feel stuck.

For email, the url must start with `mailto:`, which is what makes it open a mail
app rather than trying to load a web page.

---

## Your homepage sections

```js
home: {
  button: { label: "See my work", url: "/portfolio/" },

  showProjects: true,
  projectsTitle: "Selected work",
  projectsCount: 3,
  projectsLinkLabel: "All work",
  …
},
```

Three sections (work, gallery, writing) each with the same four settings:

- `show…`: `true` shows it, `false` hides it entirely. No quote marks around
  true and false.
- `…Title`: the heading. Call it whatever you like.
- `…Count`: how many items to show before the "see all" link.
- `…LinkLabel`: the wording of that link.

**If you're only building one kind of site**, turn the other two off. A writer
sets `showProjects: false` and `showGallery: false` and gets a clean homepage
with an intro and a list of posts. Nothing breaks. The pages still exist if you
want them later; they're just not on the front page.

The `button` under your intro hides itself if you set its label to `""`.

---

## Your footer

```js
footer: {
  text: "Made in a small room with the window open.",
  showCredit: true,
},
```

`text` is one extra line: a location, a note, a joke. `""` for none.

`showCredit` controls the "Built with Eleventy, from a Creative Mind Habits
starter" line. **You're welcome to set it to `false`.** The licence doesn't
require credit. It's there if you want to pass the starter on to someone else.

---

## Turning off the setup checklist

```js
setupMode: true,
```

That's the dashed panel at the top of your homepage. It's a reminder list while
you're building. Set it to `false` when you're done and it vanishes.

It never appears on your published site regardless, so there's no risk in
forgetting.

---

## Small changes worth knowing

These are in the stylesheet rather than the settings file. Open
`src/assets/css/style.css`. It's organised into numbered sections with big
comment headers, so use **Ctrl+F** to find the bit you want.

**Make the whole site wider or narrower**, section 1:

```css
--width: 44rem;       /* the reading column */
--width-wide: 66rem;  /* pages with image grids */
```

**Square photo instead of a circle**, section 5, find `.hero__photo` and
change:

```css
border-radius: 50%;
```

to:

```css
border-radius: var(--radius);
```

**Bigger or smaller text overall**, section 2, in `body`:

```css
font-size: 1.0625rem;
```

Try `1.125rem` for larger. Small changes go a long way here.

---

## A reasonable order to do all this in

1. Name, tagline, description
2. Your intro paragraph
3. Try all four themes, pick one
4. Your photo
5. Prune the menu to what you'll actually have
6. Social links
7. Turn off homepage sections you don't need
8. Footer text

Then stop fiddling with settings and go put your actual work in, because that's
[part 3](03-add-your-content.md). The site is worth more with your content and
default colours than with perfect colours and nothing in it.

---

**Next: [3. Adding your content →](03-add-your-content.md)**
