/* Settings shared by every blog post, so you don't have to repeat them in each
   file. This is why a new post only needs a title and a date at the top.

   It also handles drafts: a post with `draft: true` in its front matter is
   built while you're previewing on your own computer, and skipped entirely
   when you publish. */

const isPreview =
  process.env.ELEVENTY_RUN_MODE === "serve" ||
  process.env.ELEVENTY_RUN_MODE === "watch";

module.exports = {
  layout: "layouts/post.njk",
  pageType: "article",

  eleventyComputed: {
    // The web address, built from the file name:
    // src/posts/slow-mornings.md  ->  yoursite.com/blog/slow-mornings/
    permalink: (data) =>
      data.draft && !isPreview ? false : `/blog/${data.page.fileSlug}/`,

    eleventyExcludeFromCollections: (data) =>
      (data.draft && !isPreview) || data.eleventyExcludeFromCollections,
  },
};
