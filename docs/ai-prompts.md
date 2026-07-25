# Working with AI

You can use ChatGPT, Claude, Gemini or whatever else to help you customise this
site. Used well, it's like having a patient friend who knows web development and
never sighs at you.

Used badly, you end up with a pile of code you didn't ask for, don't understand,
and can't fix.

The difference is almost entirely in how you ask.

---

## The one idea worth internalising

**You are directing the tool. You are not handing over the project.**

An AI will happily rewrite your entire site if you let it. It'll do a decent job.
And then something will break, and you'll have no idea which of the four hundred
lines it changed is the problem, because you didn't write any of them.

So the goal isn't to get the AI to build your site. It's to get the AI to help
you make specific changes you understand well enough to undo.

Which comes down to four habits:

1. **Ask it to explain before it changes anything.**
2. **Ask for one change at a time.**
3. **Tell it what to leave alone.**
4. **Commit your work before you paste anything in.**

That last one costs thirty seconds and means every AI suggestion is completely
reversible. Do it even when you're confident. Especially then.

---

## Give it context first

Start any new conversation with something like this. It saves a lot of
back-and-forth and stops the AI suggesting things from a different framework
entirely.

> I'm customising a website built with Eleventy (11ty) version 3. I'm not a
> developer — please explain things in plain language and don't assume I know
> the terminology.
>
> The structure is:
> - `src/_data/site.js` — my settings: name, photo, colours, menu, social links
> - `src/_data/themes.js` — colour themes
> - `src/_includes/layouts/` — page layouts, written in Nunjucks
> - `src/_includes/partials/` — reusable chunks: header, footer, project card
> - `src/pages/` — my pages, `src/posts/` — my blog posts, in Markdown
> - `src/assets/css/style.css` — all the styling
> - Colours come from CSS variables like `var(--accent)` and `var(--fg)`,
>   which are set by the theme
>
> Before changing anything, tell me which file you'd need to edit and why.

If your AI tool can read your actual project folder, point it at the folder and
this matters less. If you're pasting into a chat window, this paragraph is worth
keeping somewhere you can copy it again.

---

## Prompts that work

### Understanding, before touching anything

> I'm using this Eleventy starter. Explain which file controls the introduction
> text on the homepage. Don't change anything yet — just tell me the file and
> the specific lines.

The "don't change anything yet" is doing real work. Without it you'll get a
wall of code and no understanding.

> Explain what this file does, line by line, in plain language. I'm not a
> developer.
>
> [paste the file]

> What is `{% if site.home.showProjects %}` doing here, and what happens if the
> condition isn't met?

---

### Making a change

Be specific about what should stay the same. That's the part people leave out,
and it's why AI changes so often come back looking wrong.

> In the hero section of my homepage, I want the photo on the right instead of
> the left, and slightly larger. Keep the existing fonts, colours and spacing,
> and make sure it still stacks vertically on a phone. Show me only the lines I
> need to change, not the whole file.

> Add a section to my homepage listing my three most recent gallery pieces,
> using the same card styling that's already used for projects. Reuse the
> existing CSS classes rather than writing new ones.

> I want my blog posts to show the tags underneath the post as well as at the
> top. Which file, and what do I add?

Three phrases worth reusing every time:

- **"Show me only the lines I need to change."** Stops you getting a
  five-hundred-line file back with no idea what moved.
- **"Keep the existing typography and spacing."** Stops it redesigning things
  you liked.
- **"Use the existing CSS variables rather than hard-coded colours."** Keeps
  your theme switching working.

---

### When something's broken

This is where AI is genuinely excellent, and where most beginners underuse it.

> This error appeared after I made a change. Explain what it means in
> beginner-friendly language, and show me the smallest possible fix.
>
> [paste the whole error from the terminal]

Paste the **whole** error, not a summary of it. The file name and line number
in there are the most useful part, and people often trim exactly those out.

> I changed this file and now the page won't build. Here's the file and here's
> the error. What did I break?
>
> [paste both]

> My image isn't showing up. The file is at `src/assets/images/photo.jpg` and
> I wrote `![me](assets/images/photo.jpg)`. What's wrong?

> This works when I run it on my computer but breaks after I publish. What
> kinds of things cause that?

---

### Learning as you go

Once something works, one more question turns it from a fix into knowledge:

> That worked. Explain why, so I can do it myself next time.

> What's the difference between the `layouts` folder and the `partials` folder,
> and how do I know which one a new thing belongs in?

> I keep seeing `{{ }}` and `{% %}` in these files. What's the difference?

Ask this every few changes and within a month you won't need the AI for most of
what you're currently asking.

---

## Prompts that will cause you trouble

> Build me a website.

You'll get something. It won't have this structure, the docs won't apply, and
the first time it breaks you'll be on your own with unfamiliar code.

> Make my site look better.

"Better" isn't a brief. You'll get somebody else's taste applied at random. Ask
for one specific thing: *"the spacing between my blog post titles feels cramped —
what should I change?"*

> Rewrite this file to be cleaner.

Now every line is different and you can't tell what changed. If you want a
tidy-up, ask what it would change and why, first.

> [pasting code you don't understand, without asking anything]

Fine for a one-off. A bad habit long-term, because the amount of your site you
can't fix keeps growing.

---

## Break something on purpose

Genuinely — do this. Today, before you're depending on the site.

1. Make sure your work is committed (GitHub Desktop → Commit to main).
2. Open `src/_data/site.js` and delete a comma at the end of a line.
3. Save. Look at the terminal. Read the error.
4. Paste it into an AI and ask what it means.
5. Fix it. Watch the site come back.

Then do it again with something else — delete a closing `}` in the CSS, or
rename an image file so a picture breaks.

The point isn't the individual errors. It's that you'll have been through the
whole loop — break, read, understand, fix — while nothing was at stake. The next
time it happens by accident, at 11pm, when you actually care, it'll be tedious
rather than frightening.

That single hour is the difference between people who keep their own website and
people who quietly go back to Squarespace.

---

## What to keep for yourself

Some things are worth doing by hand even though an AI could do them faster:

- **Your writing.** Obviously. It's the only part of the site nobody else can
  make.
- **Your settings file.** It's designed to be edited by a person, and doing it
  yourself teaches you where everything lives.
- **Small text and spacing tweaks.** These are how you learn what CSS does.

Use AI for the parts that would otherwise stop you: an error you can't parse, a
layout change you can't picture how to make, a thing you want that you don't
know the word for.

---

## A realistic expectation

AI will be right most of the time and confidently wrong sometimes. It'll suggest
a setting that doesn't exist, or a plugin that's been renamed, or an approach
that worked in an older version of Eleventy.

When that happens, it isn't you being bad at this. Say "that gave me this error"
and paste it — the second answer is usually right.

The reason to understand your own site isn't to avoid using AI. It's so you can
tell when it's wrong.

---

**Back to [the guide](../README.md#the-guide)**
