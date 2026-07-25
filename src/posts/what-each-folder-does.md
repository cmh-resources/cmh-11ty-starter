---
title: What each folder actually does
date: 2026-06-02
description: A plain-English tour of the files that make up this site, so you know where to click.
tags:
  - how this site works
---

The folder you downloaded looks like a lot. It isn't, really — most of it is
plumbing you'll never open. Here's the whole thing in the order you're likely to
need it.

## The one file you'll edit most

**`src/_data/site.js`** — your name, your photo, your intro, your colours, your
menu, your links. If you want to change something about your site and you don't
know where to look, look here first. It's written in plain language with notes
explaining every line.

## Where your words live

**`src/posts/`** — one file per blog post. Copy an existing one, rename it,
change the words. The file name becomes the web address, so
`slow-mornings.md` ends up at `yoursite.com/blog/slow-mornings/`.

**`src/pages/`** — the pages that aren't posts: about, contact, resume. One file
each.

**`src/pages/projects/`** — one file per portfolio project. Each gets its own
page.

**`src/pages/gallery/`** — one small file per artwork. These don't get their own
pages; they just appear in the gallery grid.

## Where your pictures live

**`src/assets/images/`** — drop image files in here. Then in your writing you
refer to them starting with `/assets/images/`, like
`![a sketch](/assets/images/sketch.jpg)`.

## How it looks

**`src/assets/css/style.css`** — spacing, sizes, layout. Long, but broken into
labelled sections.

**`src/_data/themes.js`** — the colour schemes. You pick one by name in
`site.js`; you only open this file if you want to invent your own.

## The shape of the pages

**`src/_includes/layouts/`** — the wrappers. `base.njk` is the outline every page
sits inside — the menu at the top, the footer at the bottom. `post.njk` is the
shape of a blog post. `project.njk` is the shape of a project page.

**`src/_includes/partials/`** — reusable chunks: the header, the footer, a
project card. Changing one of these changes it everywhere it's used, which is the
whole point.

These use a language called Nunjucks. The only two things you really need to
recognise:

- `{{ something }}` means "put a value here"
- `{% if %}` and `{% for %}` mean "only show this sometimes" and "repeat this for
  each thing"

## The plumbing

**`eleventy.config.js`** — instructions for the program that builds your site.
Genuinely fine to never open.

**`package.json`** — a list of the tools this project uses.

**`node_modules/`** — those tools, downloaded. Enormous. Never edit anything in
here, never commit it, and if it goes missing just run `npm install` again.

**`_site/`** — the finished website, rebuilt every time you save. Don't edit
anything in here; your changes get wiped on the next build. This folder is what
actually gets published.

## The rule of thumb

Everything you write or choose lives in **`src/`**. Everything else is machinery.
If you're about to edit a file outside `src/` and you're not sure why, you're
probably in the wrong place.
