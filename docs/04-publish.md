# 4. Publishing it

**Time: about twenty minutes. Cost: nothing, unless you want your own domain
name.**

Right now your site only exists on your computer. This page gets it onto the
internet with a real address you can send to people.

You have two routes. Read both paragraphs, then pick.

**The quick route** takes five minutes, needs no accounts beyond one signup, and
gets you a live site. But every time you change something you have to repeat the
whole upload by hand.

**The proper route** takes twenty minutes to set up once, and after that,
publishing an update means saving your work and clicking a button. Everything
also gets backed up automatically, so if your laptop dies your site doesn't.

**Do the proper route.** The extra fifteen minutes buys you something you'll be
glad of every single week. But if you just want to see it live tonight, the
quick route is right there and you can move over later.

---

## First: set your address

Before publishing either way, open `src/_data/site.js` and find:

```js
url: "https://example.com",
```

You don't know your real address yet. You'll get it in a few minutes. Leave it
for now, and **come back and change it once you do**. It's used for your RSS
feed, your sitemap, and social media previews. Everything else works regardless.

While you're in there, set `setupMode: false` to hide the setup checklist.

---

## The quick route: drag and drop

1. In your terminal, stop the preview (**Ctrl+C**) and run:

   ```bash
   npm run build
   ```

   This makes a folder called **`_site`**. That folder *is* your website.

2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).

3. Drag the `_site` folder onto the page.

That's it. You get an address like `curious-marzipan-8a2f1c.netlify.app` and
your site is live. Sign up for a free Netlify account to keep it (otherwise it
expires) and to rename it to something less silly.

**To update it:** run `npm run build` again and drag the folder again. Every
time. This is why the other route is worth it.

---

## The proper route: GitHub + Netlify

Two accounts, both free, connected once.

**GitHub** stores your project and keeps a history of every change, so you can
go back to how things were last Tuesday. **Netlify** watches GitHub, and every
time you save changes there, it rebuilds and publishes your site automatically.

### Step 1: Get a GitHub account

Sign up at [github.com](https://github.com). Free.

Yes, it's a website designed for programmers and it looks like it. You'll use
about four of its features and ignore the rest.

### Step 2: Get GitHub Desktop

**[Download GitHub Desktop](https://desktop.github.com/).** It's the official
app, it's free, and it means you never have to type a git command.

Programmers will tell you to learn git on the command line. They're not wrong,
but not today.

Install it, open it, sign in with your GitHub account.

### Step 3: Add your project

In GitHub Desktop:

1. **File → Add Local Repository**
2. Choose your website folder
3. It'll say it isn't a git repository and offer to **create one**. Say yes.
4. At the bottom left, type a message like `My website` in the Summary box, and
   click **Commit to main**
5. Click **Publish repository** at the top

Untick "Keep this code private" if you'd like people to be able to see and learn
from your setup. Either is fine, because a private repository still publishes a public
website.

Your project is now backed up on GitHub.

> **You may notice `node_modules` isn't included.** That's deliberate. It's
> enormous and it can be re-downloaded any time with `npm install`. The
> `.gitignore` file handles this for you.

### Step 4: Connect Netlify

1. Sign up at [netlify.com](https://netlify.com), and choose **Sign up with
   GitHub**, it saves a step
2. **Add new site → Import an existing project**
3. Choose **GitHub**, authorise it, pick your repository
4. Netlify will ask for build settings. It usually detects them, but check they
   say:

   | | |
   |---|---|
   | **Build command** | `npm run build` |
   | **Publish directory** | `_site` |

5. Click **Deploy**

Wait a minute or two. You'll get an address like
`curious-marzipan-8a2f1c.netlify.app`, and your site is live.

Under **Site configuration → Change site name**, rename it to something you'd be
willing to say out loud.

### Step 5: The routine from now on

This is the payoff. Whenever you've changed something:

1. Open GitHub Desktop
2. Look at the list of changes (a nice sanity check, it shows exactly what
   you altered)
3. Type a short summary: `Added three new projects`
4. **Commit to main**
5. **Push origin**

Netlify notices within seconds and rebuilds. Your site updates in about a
minute.

That's the whole workflow. Five clicks.

---

## Cloudflare Pages instead of Netlify

Equally good, equally free. Sign up at
[pages.cloudflare.com](https://pages.cloudflare.com), connect GitHub, and use
the same two settings: build command `npm run build`, output directory `_site`.

One difference: **the contact form won't work on Cloudflare Pages.** Netlify has
form handling built in; Cloudflare doesn't. If you're using the form, either
stay with Netlify, or delete the form and keep the email address. See the note
on `src/pages/contact.md`.

---

## Using your own domain name

`yourname.com` instead of `curious-marzipan.netlify.app`.

Buy one from [Namecheap](https://namecheap.com),
[Porkbun](https://porkbun.com) or [Cloudflare](https://cloudflare.com). Expect
£8–15 a year. Avoid GoDaddy; the renewal prices climb and the upsells never stop.

Then in Netlify: **Domain management → Add a domain**, type yours, and follow
the instructions. It'll tell you exactly what to change at the company you
bought the domain from. It takes ten minutes of clicking and then up to a few
hours for the internet to catch up.

HTTPS (the padlock) is set up automatically and free. You don't have to do
anything.

**Then go back to `src/_data/site.js`** and set `url:` to your real address, no
slash at the end:

```js
url: "https://yourname.com",
```

Commit, push, done.

---

## What if I break the live site?

You won't, really, but if a change goes wrong, both Netlify and Cloudflare keep
every previous version. In Netlify, go to **Deploys**, find one from before the
problem, and click **Publish deploy**. Your site is back in about five seconds.

This is a genuinely good safety net. It's also why committing little and often
is worth the habit: small changes are easy to undo.

---

## A checklist before you tell anyone

- [ ] `url:` in `src/_data/site.js` is your real address
- [ ] `setupMode: false`
- [ ] Your name, tagline and intro are yours, not Sam Rivers'
- [ ] The example projects, gallery pieces and posts are deleted or replaced
- [ ] The social links point at your actual accounts
- [ ] The email address on the contact page is yours
- [ ] Someone else has looked at it on a phone
- [ ] Click every link in the menu

That last one takes thirty seconds and catches most things.

---

**Next: [5. When it breaks →](05-when-it-breaks.md)**, worth reading before
anything goes wrong, not after.
