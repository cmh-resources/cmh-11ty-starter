# 1. Getting set up

**Time: about half an hour, most of it waiting for downloads.**

By the end of this page you'll have the website running on your own computer,
and you'll be able to change something and watch it update. Nothing will be on
the internet yet, that's [step 4](04-publish.md).

You don't need to understand everything here. Read it once, do it, and it'll
make more sense the second time.

---

## First: what are these things?

Four words are about to come up. Here's what they actually mean, so they stop
being scary.

**The terminal** is a window where you type commands instead of clicking
buttons. That's it. It looks intimidating because it's plain text on a plain
background, but you'll only ever type about four commands into it, and they're
all listed on this page. It's not going to break your computer. You can't
accidentally delete your holiday photos by opening it.

**Node** is a program that runs other programs written in JavaScript. Your site
is built by one of those. You install Node once and then never think about it
again.

**npm** comes with Node. It downloads the tools a project needs. When you type
`npm install`, it reads the project's shopping list and fetches everything on
it.

**Eleventy** is the tool that actually builds your site. It reads your writing
and your layouts, and turns them into finished web pages. You'll basically never
interact with it directly. You'll type `npm start` and it does its thing.

That's the whole vocabulary. Everything else you'll pick up as you go.

---

## Step 1: Install a code editor

A code editor is a text editor that understands code: it colours things in,
warns you about typos, and lets you see all your project's files in one place.

**Install [Visual Studio Code](https://code.visualstudio.com/).** It's free,
it's from Microsoft, it works on Mac and Windows, and it's what most people use.
Download it, install it like any other app, open it.

You could use something else. If you already have a favourite, use that. If you
don't, use VS Code, because every guide you find online will match what's on your
screen.

---

## Step 2: Install Node

Go to **[nodejs.org](https://nodejs.org/)** and download the version marked
**LTS**. That stands for Long Term Support and means "the stable one". Install
it like any other program: click through, accept the defaults, don't change
anything.

On Windows, when the installer offers to also install "Tools for Native
Modules", you can say no. You won't need them.

**Then restart your computer.** This sounds like a joke, but on Windows
especially, Node won't be found in your terminal until you do.

---

## Step 3: Open a terminal

You need a terminal window. You can use the one built into VS Code, which is
easiest, because it's already pointed at your project.

In VS Code: **Terminal → New Terminal** from the menu at the top. A panel opens
along the bottom of the window with a blinking cursor. That's it. That's the
terminal.

To check Node installed properly, type this and press Enter:

```bash
node --version
```

You should get something like `v22.11.0`. The exact number doesn't matter, as
long as it's 18 or higher and it isn't an error.

<details>
<summary><strong>"command not found" or "not recognized"?</strong></summary>

Node didn't install, or your terminal doesn't know about it yet.

1. Close the terminal window and open a new one.
2. If that doesn't work, restart your computer.
3. If that doesn't work, install Node again from
   [nodejs.org](https://nodejs.org/) and pay attention to any error message the
   installer gives you.

</details>

---

## Step 4: Get the starter onto your computer

Two ways. Pick whichever sounds less unpleasant.

### The easy way: download a zip

1. Go to the
   [starter on GitHub](https://github.com/cmh-resources/cmh-11ty-starter).
2. Click the green **Code** button, then **Download ZIP**.
3. Unzip it somewhere you'll find again. Your Documents folder is fine. Not
   Downloads; you'll lose it.
4. Rename the folder to whatever your site is called.

### The way that makes publishing easier later: use it as a template

If you already have a GitHub account, this saves you a step in
[part 4](04-publish.md):

1. Go to the
   [starter on GitHub](https://github.com/cmh-resources/cmh-11ty-starter).
2. Click **Use this template → Create a new repository**.
3. Name it, make it public or private, create it.
4. On your new repository, click **Code → Download ZIP**, or use GitHub Desktop
   to clone it if you have that.

Either is fine. You can move from the first to the second later.

---

## Step 5: Open the folder in VS Code

In VS Code: **File → Open Folder**, and pick the folder you just unzipped.

You should see a list of files down the left-hand side: `src`, `docs`,
`package.json`, and some others. If you see a folder *containing* your folder,
you've gone one level too high, so open the one with `package.json` directly
inside it.

Now open a terminal in VS Code (**Terminal → New Terminal**). Because you opened
the folder first, the terminal is already in the right place.

---

## Step 6: Install the tools

Type this and press Enter:

```bash
npm install
```

This downloads everything the project needs. It takes a minute or two and
produces a wall of text. Some of it may look like warnings. That's normal, and
you're looking for it to finish, not for it to be silent.

**About the "vulnerabilities" line.** At the end you'll probably see something
like `2 high severity vulnerabilities`. It reads alarming and it isn't. npm
checks every tool in the chain against a public list of reported bugs, and
counts anything it finds, including bugs in tools that only ever run on your own
computer while you build. Your published website is plain HTML and CSS with none
of this in it. There is nothing for a stranger to attack.

Don't run `npm audit fix --force` to make the message go away. That is allowed
to install different major versions of the build tools and is a genuinely good
way to break a working site. Plain `npm audit fix` is harmless if the number
bothers you, but leaving it alone is fine too.

When it's done, you'll have a new folder called `node_modules`. It's enormous
and you should never open it, edit it, or worry about it. If it ever gets
corrupted, delete it and run `npm install` again.

You only do this once per project.

---

## Step 7: Start the site

```bash
npm start
```

After a moment you'll see something like:

```
[11ty] Server at http://localhost:8080/
```

**Open the address printed on that line**, whatever it says. It's usually
`localhost:8080`. If some other program on your computer already has 8080,
Eleventy quietly takes the next free number instead, so you'd see
`localhost:8081`. Typing 8080 in that case gets you either an error or a
completely different program, which is confusing in a way that has nothing to
do with your site.

**That's your website.** It's running on your own computer, nobody else can see
it, and that address only works for you. You can close the browser and it keeps
running; you can stop it by clicking in the terminal and pressing **Ctrl+C**
(that's Ctrl even on a Mac).

---

## Step 8: Change something

This is the bit that makes it real.

1. In VS Code, open `src/_data/site.js`.
2. Find the line near the top that says `name: "Sam Rivers",`.
3. Change it to your own name, keeping the quote marks and the comma.
4. Save the file (**Ctrl+S**, or **Cmd+S** on a Mac).
5. Look at your browser.

It changed by itself. You didn't have to refresh, or rebuild, or upload
anything. That's what `npm start` is doing in the background, watching your
files, and rebuilding the moment you save.

Leave it running while you work. Just remember it's running, or you'll wonder
why your terminal won't take new commands.

---

## How the whole thing fits together

Now that it's working, here's the mental model. Five parts:

**Your content** lives in `src/posts/` and `src/pages/`. These are your words,
in plain text files. This is the part you'll touch most.

**Your settings** live in `src/_data/site.js`. Your name, photo, menu, colours.
One file, and it feeds every page.

**Your layouts** live in `src/_includes/`. These decide the *shape* of a page:
where the title goes, where the menu sits. Write one layout, and every post uses
it.

**Your styling** lives in `src/assets/css/style.css`. Colours, spacing, sizes.

**The build** is what `npm start` does: takes all four of those, combines them,
and produces a finished website in the `_site` folder. You never edit `_site`,
it gets thrown away and rebuilt every time you save.

Once you've got that, everything else in these docs will make sense.

---

## What if I close everything and come back tomorrow?

1. Open VS Code.
2. **File → Open Recent**, pick your project.
3. **Terminal → New Terminal**.
4. Type `npm start`.

That's the whole routine. You don't need to run `npm install` again.

---

**Next: [2. Making it yours →](02-make-it-yours.md)**
