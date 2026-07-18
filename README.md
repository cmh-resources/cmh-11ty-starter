# CMH 11ty Starter

A minimal [Eleventy](https://www.11ty.dev/) starter from [Creative Mind Habits](https://creativemindhabits.com), free to use for any project.

## Quick start

```bash
npm install
npm run start
```

Site runs at `http://localhost:8080`.

```bash
npm run build   # build to _site/
npm run clean   # remove _site/
```

## Pick your site type

The homepage links to four example page types. Keep the one you need and delete the rest (and their entries in `src/_data/site.js` nav / `src/index.njk`):

- **Blog** — `src/pages/blog.njk` + `src/posts/*.md`. Posts sort newest-first automatically and publish to an RSS feed at `/feed.xml`. Add a post by copying `src/posts/hello-world.md`.
- **Portfolio** — `src/pages/portfolio.njk` + `src/pages/projects/*.md`. Add a project by copying `src/pages/projects/example-project.md`.
- **Resume** — `src/pages/resume.md`, a single markdown page. Just edit the content directly.
- **Art site** — `src/pages/gallery.njk` + `src/pages/gallery/*.md`. Add a piece by copying `src/pages/gallery/example-piece.md` and dropping an image in `src/assets/`.

## Site settings

Edit `src/_data/site.js` for your site name, description, URL, and nav links — these are used across every page and in the RSS feed.

## Structure

```
src/
  _data/site.js       — global site settings
  _includes/layouts/  — base.njk (shell) and post.njk (blog post)
  _includes/partials/ — head, header, footer
  assets/              — CSS, favicon, images (copied as-is to output)
  pages/               — static pages + example page types
  posts/               — blog posts (if using the blog)
```

## License

MIT — see [LICENSE](LICENSE).
