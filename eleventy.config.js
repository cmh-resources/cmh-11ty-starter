/* ==========================================================================
   ELEVENTY CONFIGURATION
   --------------------------------------------------------------------------
   This is the engine room. It tells Eleventy how to turn your files into a
   website: which folders to read, how to format dates, how to group your
   posts together.

   You almost certainly don't need to change anything here. If you're just
   getting started, close this file — everything you actually want to change
   lives in src/_data/site.js.

   (If you're curious later, docs/06-going-further.md walks through what the
   pieces below do.)
   ========================================================================== */

const { DateTime } = require("luxon");
const pluginRss = require("@11ty/eleventy-plugin-rss").default;
const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");

// Are we running `npm start` (previewing on your own computer) or
// `npm run build` (making the real thing)? Drafts only show up in preview.
const isPreview =
  process.env.ELEVENTY_RUN_MODE === "serve" ||
  process.env.ELEVENTY_RUN_MODE === "watch";

module.exports = function (eleventyConfig) {
  /* ----------------------------------------------------------------------
     Files copied straight through to the finished site
     ---------------------------------------------------------------------- */
  eleventyConfig.addPassthroughCopy("src/assets");

  // Rebuild the preview when the stylesheet changes
  eleventyConfig.addWatchTarget("src/assets/css/");

  /* ----------------------------------------------------------------------
     Dates
     ---------------------------------------------------------------------- */
  eleventyConfig.addFilter("readableDate", (dateObj) =>
    DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat("LLLL d, yyyy")
  );

  eleventyConfig.addFilter("htmlDateString", (dateObj) =>
    DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat("yyyy-LL-dd")
  );

  eleventyConfig.addFilter("year", (dateObj) =>
    DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat("yyyy")
  );

  /* ----------------------------------------------------------------------
     Text helpers
     ---------------------------------------------------------------------- */

  // "About 4 min read"
  eleventyConfig.addFilter("readingTime", (content) => {
    const text = content ? String(content).replace(/<[^>]*>/g, "") : "";
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return minutes === 1 ? "1 min read" : `${minutes} min read`;
  });

  // Pull the first paragraph out of a post, for the blog listing
  eleventyConfig.addFilter("excerpt", (content, length = 160) => {
    const text = content ? String(content).replace(/<[^>]*>/g, " ") : "";
    const clean = text.replace(/\s+/g, " ").trim();
    if (clean.length <= length) return clean;
    return clean.slice(0, clean.lastIndexOf(" ", length)) + "…";
  });

  // Turn "My Great Project" into "my-great-project"
  eleventyConfig.addFilter("slug", (str) =>
    String(str)
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
  );

  /* ----------------------------------------------------------------------
     List helpers
     ---------------------------------------------------------------------- */
  eleventyConfig.addFilter("head", (array, n) => {
    if (!Array.isArray(array) || array.length === 0) return [];
    return n < 0 ? array.slice(n) : array.slice(0, n);
  });

  // Same thing with a friendlier name, used on the homepage
  eleventyConfig.addFilter("limit", (array, n) =>
    Array.isArray(array) ? array.slice(0, n) : []
  );

  /* ----------------------------------------------------------------------
     Colour helper
     --------------------------------------------------------------------
     If you set your own accentColor in site.js, this works out whether
     black or white text sits more readably on top of it — so your buttons
     never end up white-on-yellow.
     ---------------------------------------------------------------------- */
  eleventyConfig.addFilter("readableOn", (hex) => {
    const clean = String(hex || "").replace("#", "").trim();
    if (clean.length !== 3 && clean.length !== 6) return "#ffffff";
    const full =
      clean.length === 3
        ? clean.split("").map((c) => c + c).join("")
        : clean;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
    const channel = (c) =>
      c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    const luminance =
      0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
    return luminance > 0.45 ? "#111111" : "#ffffff";
  });

  /* ----------------------------------------------------------------------
     Collections — the groups of things your pages loop through
     ---------------------------------------------------------------------- */

  // Blog posts, newest first. Anything with `draft: true` in its front
  // matter shows while you're previewing, but is left out when you publish.
  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .filter((post) => isPreview || !post.data.draft)
      .sort((a, b) => b.date - a.date)
  );

  // Portfolio projects, in the order you give them
  eleventyConfig.addCollection("projects", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/pages/projects/*.md")
      .filter((item) => isPreview || !item.data.draft)
      .sort((a, b) => (a.data.order || 99) - (b.data.order || 99))
  );

  // Gallery pieces, in the order you give them
  eleventyConfig.addCollection("gallery", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/pages/gallery/*.md")
      .filter((item) => isPreview || !item.data.draft)
      .sort((a, b) => (a.data.order || 99) - (b.data.order || 99))
  );

  // Every tag used across your posts, alphabetically — used to build a
  // page for each one at /tags/whatever/
  eleventyConfig.addCollection("tagList", (collectionApi) => {
    const tags = new Set();
    collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .filter((post) => isPreview || !post.data.draft)
      .forEach((post) => {
        (post.data.tags || []).forEach((tag) => tags.add(tag));
      });
    return [...tags].sort((a, b) => a.localeCompare(b));
  });

  /* ----------------------------------------------------------------------
     Markdown
     ---------------------------------------------------------------------- */
  const md = markdownIt({
    html: true, // lets you drop raw HTML into a post if you ever need to
    breaks: true, // a single line break in your writing stays a line break
    linkify: true, // bare URLs become clickable links
  }).use(markdownItAnchor, {
    permalink: markdownItAnchor.permalink.headerLink(),
  });

  eleventyConfig.setLibrary("md", md);

  // Lets you write markdown inside a template, e.g. for the intro text
  eleventyConfig.addFilter("markdown", (content) =>
    content ? md.render(String(content)) : ""
  );

  eleventyConfig.addFilter("markdownInline", (content) =>
    content ? md.renderInline(String(content)) : ""
  );

  /* ----------------------------------------------------------------------
     Plugins and odds and ends
     ---------------------------------------------------------------------- */
  eleventyConfig.addPlugin(pluginRss);

  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  return {
    templateFormats: ["md", "njk", "html"],

    // Deliberately off. It means you can type absolutely anything into your
    // posts — curly brackets, percent signs, code samples — and it comes out
    // on the page exactly as written, instead of the build failing with a
    // confusing error. Templating still works in .njk files, which is where
    // it belongs.
    markdownTemplateEngine: false,

    htmlTemplateEngine: "njk",
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
  };
};
