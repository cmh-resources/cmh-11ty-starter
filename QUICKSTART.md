# Quick start

**The whole thing on one page.** About an hour, most of it waiting for
downloads. Free. No experience needed.

If a step doesn't go how it says here, that's normal and it's fixable.
[When it breaks](docs/05-when-it-breaks.md) covers it.

---

## 1. Install two free programs · 15 min

**[VS Code](https://code.visualstudio.com/)**: where you'll type.

**[Node](https://nodejs.org/)**: what builds your site. Download the one
marked **LTS** and click through the installer without changing anything.

**Then restart your computer.** On Windows especially, nothing works until you
do.

---

## 2. Get the template · 2 min

At the top of [this repo](https://github.com/cmh-resources/cmh-11ty-starter):
green **Code** button → **Download ZIP**.

Unzip it into your Documents folder, not Downloads, you'll lose it there, and
rename the folder to whatever your site is called.

You don't need a GitHub account yet.

---

## 3. Switch it on · 5 min

Open VS Code → **File → Open Folder** → pick your folder.

> Check you're in the right place: you should see `package.json` in the list
> down the left. If you see a folder containing another folder, go one level in.

Then **Terminal → New Terminal** from the menu. A panel opens at the bottom.
Type this, press Enter, wait a minute:

```bash
npm install
```

If it ends with a line about `vulnerabilities`, ignore it. It's about the build
tools on your own computer, not your published site, and
[getting set up](docs/01-getting-set-up.md) explains why.

Then:

```bash
npm start
```

The terminal prints the address it picked:

```
[11ty] Server at http://localhost:8080/
```

**Open the address on that line.** It's usually `localhost:8080`, but if
something else on your computer is already using 8080 you'll get 8081 or 8082
instead, and only the address in the terminal is right.

**That's your website.** It's running on your own computer, that address only
works for you, and nothing is on the internet yet.

> This is the step that looks frightening and is two lines of typing. You can't
> break your computer from here.

---

## 4. Make it yours · as long as you like

Open **`src/_data/site.js`**. This one file holds your name, photo, intro,
menu, colours and links. Every setting has a note next to it explaining what it
does.

Change the name near the top to yours, keeping the quote marks and the comma:

```js
name: "Your Name",
```

Save with **Ctrl+S** (**Cmd+S** on Mac) and look at your browser.

**It changed by itself.** No refreshing, no uploading. That's the loop you'll
work in from now on: change, save, look.

Now try changing this line to `"ink"`, `"dusk"` or `"bloom"`:

```js
theme: "cream",
```

The whole site changes colour. Try all four.

After that:

- Replace the example projects in `src/pages/projects/`
- Replace the artwork in `src/pages/gallery/`
- Write a post in `src/posts/`, copy an existing one
- Delete the sections you don't want

Full detail: **[making it yours](docs/02-make-it-yours.md)** and
**[adding your content](docs/03-add-your-content.md)**.

---

## 5. Put it online · 20 min

Quickest version: stop the preview with **Ctrl+C**, then:

```bash
npm run build
```

That makes a folder called `_site`. Drag it onto
**[app.netlify.com/drop](https://app.netlify.com/drop)**.

Your site is live, free, with a real address you can send to people.

There's a slightly longer setup that makes future updates publish themselves,
which is worth the extra fifteen minutes.
**[Publishing](docs/04-publish.md)** covers both, plus using your own domain
name.

---

## Coming back tomorrow

1. Open VS Code → **File → Open Recent** → your project
2. **Terminal → New Terminal**
3. `npm start`

That's it. You don't run `npm install` again.

---

## When something goes wrong

It will. Everyone breaks this constantly; the only difference is they've
stopped finding it alarming.

- **Ctrl+Z** undoes most things
- The red text in the terminal names the **file** and the **line**, and that's the
  bit to read, ignore the rest
- **[When it breaks](docs/05-when-it-breaks.md)** has the five problems you'll
  actually hit
- **[Working with AI](docs/ai-prompts.md)** has prompts to copy when you're
  stuck

---

## The rest of the guide

| | |
|---|---|
| [1. Getting set up](docs/01-getting-set-up.md) | The longer version of steps 1–3, with what these tools actually are |
| [2. Making it yours](docs/02-make-it-yours.md) | Every setting, explained |
| [3. Adding your content](docs/03-add-your-content.md) | Posts, projects, artwork, images, new pages |
| [4. Publishing it](docs/04-publish.md) | Both routes, and custom domains |
| [5. When it breaks](docs/05-when-it-breaks.md) | Reading errors, undoing things |
| [6. Going further](docs/06-going-further.md) | Fonts, new page types, what to learn next |
| [Working with AI](docs/ai-prompts.md) | Using ChatGPT or Claude without losing the plot |
