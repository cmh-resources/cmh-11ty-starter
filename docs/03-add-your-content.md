# 3. Adding your content

This is the part you'll keep coming back to. Everything here is the same basic
move: **copy a file that already works, rename it, change what's inside.**

Never start from an empty file. Copying is not cheating; it's how everyone
does it.

---

## How to copy a file in VS Code

Right-click the file in the list on the left → **Copy**. Right-click the folder
→ **Paste**. It'll be called `something copy.md`. Right-click it → **Rename**,
and give it a proper name.

**File names matter**, because the file name becomes the web address:

- all lowercase
- hyphens instead of spaces
- no apostrophes, commas, accents or other punctuation
- end with `.md`

So `slow-mornings.md` becomes `yoursite.com/blog/slow-mornings/`.

`My Post's Title.md` will cause you trouble. `my-posts-title.md` won't.

---

## Writing a blog post

Posts live in **`src/posts/`**.

Copy `working-slowly-on-purpose.md`, rename it, and open it. The top of the file
looks like this:

```yaml
---
title: Working slowly on purpose
date: 2026-07-08
description: One sentence for the blog list and for Google.
tags:
  - notes
  - process
---
```

That block between the dashes is called **front matter**. It's information
*about* the post rather than part of it.

- **`title`** — the heading, and the browser tab
- **`date`** — written year-month-day. Controls the order posts appear in;
  newest first
- **`description`** — optional. One sentence, shown on the blog list and in
  search results. If you leave it out, the site uses your opening lines instead
- **`tags`** — optional. Each tag gets its own page at `/tags/whatever/`. Use
  two or three, and reuse the same ones, or they stop meaning anything
- **`draft: true`** — optional. See below

Everything below the closing `---` is the post itself, written in Markdown.
If you haven't written Markdown before, the site has a cheat sheet built in at
**`/blog/markdown-in-five-minutes/`** — it's a five-minute read and covers
everything you'll actually use.

Save the file, and the post appears on `/blog/` immediately.

### Two things that will bite you once

**Colons in front matter.** This breaks:

```yaml
title: My post: a subtitle
```

Wrap it in quote marks and it's fine:

```yaml
title: "My post: a subtitle"
```

**Don't use `#` for headings inside a post.** The title at the top is already
the page's main heading. Start your headings at `##`.

### Drafts

Add one line to the front matter:

```yaml
draft: true
```

The post now shows when you're previewing on your own computer, with a "Draft"
badge, and is left out completely when you publish — no page, no link, nothing
in the RSS feed.

Delete the line when you're ready. This is what lets you leave half-finished
things lying around without worrying, which is the main reason people stop
writing on their own sites.

---

## Adding a portfolio project

Projects live in **`src/pages/projects/`**. Each one gets its own page.

Copy `northwater-packaging.md` and rename it. The front matter has more in it:

```yaml
---
title: Northwater Coffee — packaging
summary: Labels for a four-bag range, printed two-colour.
role: Illustration
client: Northwater Coffee
year: 2024
order: 2
image: /assets/images/work-packaging.svg
imageAlt: Four coffee bag labels in a row
link: https://example.com
linkLabel: See the finished thing
---
```

- **`summary`** — one line, shown on the card in the grid
- **`role`, `client`, `year`** — small grey text under the title. Delete any
  line you don't want; nothing breaks
- **`order`** — the number decides position. `1` first, `2` second. Give a new
  project `0` to push it to the front
- **`image`** — the card and header image. See the images section below
- **`link`** and **`linkLabel`** — optional button at the bottom. Delete both if
  the work isn't online

Below the front matter, write about the project. The examples show one shape
that works: what it was, what you did, what was hard, what you'd change. People
are more interested in the thinking than the deliverable.

Projects support `draft: true` too.

---

## Adding artwork to the gallery

Gallery pieces live in **`src/pages/gallery/`**. These are the simplest files on
the site — front matter only, no writing underneath, and they don't get a page
of their own. They just appear in the grid.

```yaml
---
title: Willow root, February
medium: Ink on paper, 2026
image: /assets/images/piece-01.svg
imageAlt: A tangle of willow roots drawn in fine ink lines
order: 1
---
```

That's the whole file. Copy one, change five lines, drop your image in, done.

The gallery arranges itself around whatever shapes your images are — tall,
wide, square, all mixed together — so you don't have to crop anything to fit.

---

## Using images

**Every image goes in `src/assets/images/`.** Drag the file into that folder in
VS Code, or copy it there in Finder/Explorer.

Then refer to it starting with `/assets/images/`:

```markdown
![A description of the picture](/assets/images/my-drawing.jpg)
```

In front matter, no exclamation mark or brackets:

```yaml
image: /assets/images/my-drawing.jpg
```

### The three rules

**1. The path starts with `/assets/`, not `src/assets/`.** The `src` part is
where the file lives on your computer; the browser doesn't see it. This catches
everyone once.

**2. The file name must match exactly, including capitals.** `Photo.JPG` and
`photo.jpg` are different files. It may work on your Mac and then break when you
publish, because the server is stricter than your laptop. Keep every file name
lowercase and you'll never meet this problem.

**3. Shrink your images before you add them.** A photo straight off a phone or
camera is often 5+ MB. That's enormous for a web page, and there's no automatic
resizing here.

Aim for:

| Where | Width | File size |
|---|---|---|
| Gallery and project images | 1600px | under 400 KB |
| Images inside a post | 1200px | under 250 KB |
| Your profile photo | 600px square | under 150 KB |

Use [Squoosh](https://squoosh.app) — free, runs in your browser, nothing
uploaded anywhere. Drop the image in, drag the quality slider until it looks
about 70%, download. You'll rarely see the difference and the page will load
several times faster.

JPG for photographs, PNG when you need a transparent background, SVG for logos
and line art.

### Always write the description

The bit in square brackets, and the `imageAlt` in front matter. It's read aloud
to people who can't see the image, shows if the image fails to load, and is one
of the few things search engines can read about a picture.

Describe what's in it. "A tangle of willow roots in fine ink lines", not
"image1" or "my artwork".

---

## Making a new page

Say you want a page at `yoursite.com/now/`.

Copy `src/pages/about.md`, rename it `now.md`, and change the top:

```yaml
---
layout: layouts/page.njk
title: Now
permalink: /now/
description: What I'm working on at the moment.
---
```

- **`permalink`** is the address. Slashes at both ends.
- **`layout: layouts/page.njk`** gives you a heading and your writing. That's
  the one you want for ordinary pages.

Then add it to your menu in `src/_data/site.js`:

```js
{ label: "Now", url: "/now/" },
```

That's all there is to it.

---

## Deleting the parts you don't want

Most people won't want all four sections. Deleting cleanly takes three steps.

**To remove the gallery:**

1. Delete `src/pages/gallery.njk` and the whole `src/pages/gallery/` folder
2. Remove the Gallery line from `nav:` in `src/_data/site.js`
3. Set `showGallery: false` in the `home:` section of the same file

**To remove the portfolio:** the same, with `src/pages/portfolio.njk`,
`src/pages/projects/`, and `showProjects`.

**To remove the blog:** delete `src/pages/blog.njk`, the `src/posts/` folder,
`src/pages/tags.njk` and `src/feed.njk`, remove it from the nav, and set
`showPosts: false`.

**To remove the resume or contact page:** delete the file, remove it from the
nav. Done.

If you delete a folder and something goes wrong, the page will tell you which
file it can't find, and undo (**Ctrl+Z**) or the recycle bin will get it back.
Nothing here is permanent.

> **A suggestion:** don't delete anything for a week or two. Set the sections to
> `false` instead. It costs nothing to leave them, and people change their minds
> about wanting a blog surprisingly often.

---

## What good looks like when you're starting

You don't need twenty projects. A site with three well-described pieces of work
and one honest about page is better than one with thirty thumbnails and no
words.

Write the description. That's the part almost nobody does, and it's the part
that makes someone email you.

---

**Next: [4. Publishing it →](04-publish.md)**
