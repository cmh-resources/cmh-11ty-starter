/* Settings shared by every project page. Each file in this folder gets the
   project layout and an address like yoursite.com/work/its-file-name/.
   Add `draft: true` to a project to hide it from the published site. */

const isPreview =
  process.env.ELEVENTY_RUN_MODE === "serve" ||
  process.env.ELEVENTY_RUN_MODE === "watch";

module.exports = {
  layout: "layouts/project.njk",

  eleventyComputed: {
    permalink: (data) =>
      data.draft && !isPreview ? false : `/work/${data.page.fileSlug}/`,

    eleventyExcludeFromCollections: (data) =>
      (data.draft && !isPreview) || data.eleventyExcludeFromCollections,
  },
};
