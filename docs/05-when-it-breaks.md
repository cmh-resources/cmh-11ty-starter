# 5. When it breaks

It will break. Not because you're doing it wrong. It's because this is what building
something is like. Professional developers break things dozens of times a day.
The difference is they've stopped finding it alarming.

**Read this page before you need it.** Ten minutes now saves an evening later.

---

## The two things to know first

**1. You cannot break your computer.** The worst thing that can happen is your
site stops building, and the page in your browser goes stale or shows an error.
Nothing catches fire. Nothing is lost.

**2. Almost every problem is undone with Ctrl+Z.** (**Cmd+Z** on a Mac.) Click
into the file you just changed and press it until things work again. This solves
maybe 80% of everything on this page.

---

## The rule: change one thing at a time

The reason a problem is hard to fix is almost never the problem itself. It's not
knowing which of your last nine changes caused it.

So: change one thing, save, look at the browser. Change the next thing.

When it breaks, you'll know exactly what did it, because it's the thing you just
did.

---

## How to read an error

When something goes wrong, the terminal, the panel at the bottom of VS Code,
fills up with red text. It looks like a lot. It usually isn't.

Here's a real one:

```
[11ty] Problem writing Eleventy templates:
[11ty] 1. Having trouble reading front matter from template
       ./src/posts/my-new-post.md
[11ty] 2. bad indentation of a mapping entry (3:30)
[11ty]  2 | title: My post
[11ty]  3 | summary: A thing: with a colon in it
[11ty] ------------------------------^
```

Ignore everything except three things:

- **Which file**: `./src/posts/my-new-post.md`
- **Which line**: `(3:30)` means line 3
- **The little arrow**: pointing at exactly the character it choked on

That's the whole skill. The file, the line, the arrow. The rest of the wall of
text is the computer explaining itself to other computers.

If you scroll up, the *first* error is usually the real one. Everything after it
is often just knock-on damage.

---

## The six things that will actually happen to you

### 1. The address doesn't work, or it opens something else

**Looks like:** you type `localhost:8080` and get "can't connect", or a
completely different program appears.

Eleventy asks for port 8080. If another program on your computer already has it,
Eleventy takes the next free number instead and says so, quietly, in the
terminal:

```
[11ty] Server at http://localhost:8081/
```

**Use the address on that line, not the one in the guide.** This is the single
most common way the first run goes sideways, and nothing is actually wrong. It
just means you already run something else that wanted 8080, which is common
enough that plenty of people hit it.

If you'd rather always have the same address, you can pin one:

```bash
npx @11ty/eleventy --serve --port=3000
```

---

### 2. A colon in your front matter

**Looks like:** `bad indentation of a mapping entry`

**Cause:** a colon in a title or summary.

```yaml
title: My post: a subtitle     ← breaks
```

**Fix:** wrap it in quote marks.

```yaml
title: "My post: a subtitle"   ← fine
```

The same applies to any value with a `#` in it, or one starting with a quote
mark. When in doubt, quote it.

---

### 3. A missing comma in site.js

**Looks like:** a wall of red mentioning `SyntaxError` and `site.js`

**Cause:** every line in that file ends with a comma, and one of yours doesn't.

```js
name: "My Site"          ← missing comma
tagline: "Hello",
```

**Fix:** add the comma. VS Code usually shows a red squiggle at the exact spot,
scroll up through the file looking for it.

The same goes for deleting a quote mark by accident. `name: "My Site,` is
broken; the closing quote went missing.

---

### 4. An image that doesn't show up

**Looks like:** a broken-image icon, or nothing at all. No error in the terminal.

Check, in this order:

1. **Is the file in `src/assets/images/`?** Not `src/assets/`, not the same
   folder as your post.
2. **Does the path start with `/assets/`?** Not `src/assets/`, not
   `assets/`. It needs the leading slash.
3. **Does the name match exactly, including capital letters and the
   extension?** `Photo.JPG` is not `photo.jpg`. This is the one that works on
   your Mac and then breaks after you publish.

Ninety-five percent of the time it's number three.

---

### 5. A page that won't appear

**Looks like:** you made a page, there's no error, and the address 404s.

Check:

- Does the front matter have a `permalink:` with slashes on both ends?
  `/now/`, not `now`?
- Does it have a `layout:` line?
- Is the whole front matter block between two lines of exactly `---`?
- Did you add it to `nav:` in `site.js`? (The page can exist without being in
  the menu, so try typing the address directly to find out which problem you have.)
- Is it a draft? A `draft: true` post won't appear on the published site at all.

---

### 6. The page stopped updating when you save

**Looks like:** you save, and nothing happens.

Usually one of:

- **The preview isn't running.** Look at your terminal. If you can type a new
  command, it stopped. Run `npm start` again.
- **The last build failed.** Scroll up in the terminal for red text. It's
  serving the last version that worked. Fix the error and it'll catch up.
- **The browser is caching.** Force-refresh with **Ctrl+Shift+R**
  (**Cmd+Shift+R** on Mac).

---

## When you've no idea what's happening

Try these in order.

**1. Stop and restart the preview.**
Click into the terminal, press **Ctrl+C**, then `npm start`. Fixes a
surprising amount.

**2. Undo everything since it last worked.**
**Ctrl+Z** repeatedly in the file you were editing.

**3. Clear the build and start fresh.**

```bash
npm run clean
npm start
```

**4. Reinstall the tools.**
If the errors mention modules, packages, or things you never touched:

```bash
npm install
```

**5. The heavy option.**
Delete the `node_modules` folder entirely, then `npm install`. Takes a few
minutes. Cures a whole category of weird.

**6. Ask an AI, properly.**
Not "my site is broken". Copy the actual error and ask specifically. See
[Working with AI](ai-prompts.md), which has a prompt written for exactly this.

---

## Undo, at three different sizes

**Small, the last few edits:** **Ctrl+Z** in the file.

**Medium, a whole file, back to how it was:** if you're using GitHub Desktop,
find the file in the Changes list, right-click, **Discard Changes**. It goes
back to your last commit as if you'd never touched it.

**Large, the entire site, back to yesterday:** in GitHub Desktop, the History
tab shows every commit you've made. Right-click one and **Revert** to undo it.

This is the real reason to commit often. Every commit is a save point. Committing
after every small working change costs thirty seconds and means you're never
more than thirty seconds from safety.

---

## Getting help without being told to learn JavaScript first

**[The Eleventy docs](https://www.11ty.dev/docs/)**: thorough, and more
readable than most.

**[The Eleventy Discord](https://www.11ty.dev/blog/discord/)**: genuinely
friendly, unusually so. Beginner questions are welcome.

**An AI assistant**: best for "what does this error mean" and "which file
controls X". See [Working with AI](ai-prompts.md).

When you ask anywhere, include: what you were trying to do, what you changed,
and the exact error text. People can almost always help with those three things,
and almost never without them.

---

## One last thing

Every person who builds websites has sat looking at a red error message with no
idea what it means. The difference between them and you is a few hundred
repetitions of exactly that feeling.

It doesn't stop being annoying. It does stop being frightening.

---

**Next: [6. Going further →](06-going-further.md)**
