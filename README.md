# A website starter for people who don't code

You don't need to become a developer before you're allowed to make your own
website.

This is a complete, working website: blog, portfolio, gallery, about page, the
lot, and you download it and make yours. It's for the person who's used Wix or
Squarespace or Canva, wants something that actually feels like theirs, and has
been put off by every tutorial that opens with "first, install Node and clone
the repository."

You'll still learn things. That's the point. But you'll learn them while
building something real, with a working site in front of you the whole time,
instead of memorising a language first and hoping you get to make something
eventually.

**Free to use for anything, including commercial work. No credit required**
(though the footer credit is there if you'd like to leave it).

### 👉 New to this? Start with [QUICKSTART.md](QUICKSTART.md)

The whole process on one page, in five steps, about an hour. Everything else on
this page is detail you can read later.

---

## What you're getting

Not an empty folder. A finished website with:

- **A homepage** with your photo, your introduction, and sections for your work
  and your writing
- **A blog** with tags, drafts, an RSS feed, and reading times
- **A portfolio** where each project gets its own page
- **A gallery** for artwork or photographs
- **About, contact and resume pages**, ready to rewrite
- **Four colour themes**, switched by typing one word
- **A settings file** that reads like filling in a profile, not like programming
- **A guide** that assumes you've never opened a terminal

It's fast, it works on phones, it works in light and dark mode, it's readable by
screen readers, and there's no cookie banner because there's nothing tracking
anybody.

---

## Start here

**Never done this before?** [QUICKSTART.md](QUICKSTART.md) is the whole thing on
one page. If you want the same steps with more hand-holding and an explanation
of what a terminal actually is, read
[docs/01-getting-set-up.md](docs/01-getting-set-up.md) instead.

If you already have Node and a code editor:

```bash
npm install
npm start
```

Then open the address the terminal prints (usually <http://localhost:8080>, but
take it from the terminal). Edit `src/_data/site.js`, save, and watch the
page change by itself.

---

## The guide

Read them in order the first time. After that, use them as reference.

| | |
|---|---|
| **[Quick start](QUICKSTART.md)** | The whole process on one page. Start here if you're new. |
| **[1. Getting set up](docs/01-getting-set-up.md)** | Installing what you need, opening a terminal without fear, and getting the site running. Includes what all these things actually are. |
| **[2. Making it yours](docs/02-make-it-yours.md)** | Your name, photo, colours, menu, links. The part that feels like filling in a profile. |
| **[3. Adding your content](docs/03-add-your-content.md)** | Writing posts, adding projects and artwork, using images, making new pages. |
| **[4. Publishing it](docs/04-publish.md)** | Getting it onto the internet with a real address, free, in about twenty minutes. |
| **[5. When it breaks](docs/05-when-it-breaks.md)** | It will. Here's how to read the error, fix it, and undo things. Read this *before* something goes wrong. |
| **[6. Going further](docs/06-going-further.md)** | Custom fonts, new page types, and what's worth learning next. |
| **[Working with AI](docs/ai-prompts.md)** | How to use ChatGPT or Claude as a helper without ending up with a pile of code you don't understand. Includes prompts you can copy. |

---

## The idea behind this

Most tutorials start too far ahead. They assume you know what npm is, what a
terminal does, and why anyone would want a static site generator.

Meanwhile, asking an AI to "build me a website" from nothing tends to produce a
pile of disconnected files. Not because the AI is bad at it, but because you
don't yet know what to ask for, what should exist, whether what came back is
right, or what to do when it breaks.

This starter is the missing middle. You get a structure that already works, so
your questions become specific and answerable, "which file controls the
homepage introduction?" rather than "how do I make a website?", and you stay in
control of a thing you understand.

Three pieces, and you need all three: the **template** gives you structure, the
**guide** gives you enough understanding to stay in charge, and **AI** helps
with the parts you haven't learned yet.

---

## What it's built on

[Eleventy](https://www.11ty.dev/), a static site generator. It takes your
writing and your layouts and turns them into a plain, fast website. No database,
no logins, no monthly fee, nothing to keep updated for security. The finished
site is just files, which is why you can host it for free and why it'll still
work in ten years.

You own all of it. If you ever outgrow this starter, everything in `src/` comes
with you.

---

## Commands

| Command | What it does |
|---|---|
| `npm install` | Downloads the tools. Run once, at the start. |
| `npm start` | Runs the site on your computer, at `localhost:8080` unless that port is taken, and reloads when you save. The terminal prints the address. |
| `npm run build` | Makes the finished site in the `_site` folder. |
| `npm run clean` | Deletes the `_site` folder. Occasionally useful when things get weird. |

---

## From Creative Mind Habits

Made by [Creative Mind Habits](https://creativemindhabits.com). If you build
something with it, I'd genuinely like to see it.

MIT licensed, see [LICENSE](LICENSE).
