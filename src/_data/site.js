/* ==========================================================================
   YOUR SITE SETTINGS
   --------------------------------------------------------------------------
   This is the main file you edit. Almost everything you'd want to change
   about your site — your name, your photo, your colours, your menu, your
   links — lives right here.

   HOW TO EDIT THIS FILE
   Everything between quote marks "like this" is yours to change.
   Keep the quote marks. Keep the commas at the end of each line.
   Anything after a // is a note to you, and the computer ignores it.

   If you break something, don't panic — see docs/05-when-it-breaks.md.
   ========================================================================== */

module.exports = {

  /* ------------------------------------------------------------------
     1. THE BASICS
     ------------------------------------------------------------------ */

  // Your name, or the name of your site. Shows in the top-left corner
  // and in the browser tab.
  name: "Sam Rivers",

  // One short line about what you do. Shows under your name on the
  // homepage. Keep it under about twelve words.
  tagline: "Illustrator and occasional writer, working slowly on purpose.",

  // A sentence describing your site. Nobody sees this on the page — it's
  // what shows up in Google results and when someone shares your link.
  description:
    "The portfolio, sketchbook and notes of Sam Rivers, an illustrator working in ink and gouache.",

  // Your website's address, once it's published. Leave the example for now
  // and come back to it when you've deployed (docs/04-publish.md).
  // No slash at the end.
  url: "https://example.com",

  // Language of your site. "en" for English, "fr" French, "es" Spanish...
  language: "en",

  // The picture that appears when someone shares a link to your site on
  // social media. Put an image in src/assets/images/ and name it here.
  // Around 1200 x 630 pixels works best. Set to "" for none.
  shareImage: "/assets/images/share.svg",

  // SETUP MODE
  // While this is true, your homepage shows a checklist reminding you what
  // to personalise. Change it to false when you're done — the checklist
  // disappears, and it never appears on your published site.
  setupMode: true,

  /* ------------------------------------------------------------------
     2. ABOUT YOU
     This fills in the top of your homepage.
     ------------------------------------------------------------------ */

  author: {
    // Your photo. Put your image file in src/assets/images/ and then write
    // its name here, like "/assets/images/me.jpg".
    // Don't want a photo? Set this to "" (empty quotes) and it vanishes.
    photo: "/assets/images/profile.svg",

    // A description of the photo, for people using screen readers.
    photoAlt: "Sam Rivers, in a paint-stained apron",

    // Two or three sentences introducing yourself. This is the first thing
    // people read, so write it the way you'd say it out loud.
    intro:
      "I draw for books, magazines, and people who email me nice things. I've kept this site since 2019 as a place to put work that doesn't fit anywhere else — finished pieces, half-finished pieces, and notes about how they got made.",
  },

  /* ------------------------------------------------------------------
     3. HOW IT LOOKS
     ------------------------------------------------------------------ */

  // Pick one: "cream", "ink", "dusk", or "bloom".
  // See src/_data/themes.js for what each one looks like.
  theme: "cream",

  // "auto"  — follows the visitor's own light/dark setting (recommended)
  // "light" — always light
  // "dark"  — always dark
  colorMode: "auto",

  // Want a different accent colour than your theme's? Put a hex code here,
  // like "#c4562f". Leave it as "" to use the theme's own colour.
  accentColor: "",

  /* ------------------------------------------------------------------
     4. YOUR MENU
     The links across the top of every page. Delete any line you don't
     want. Add one by copying a line and changing it.
     The url must match the page's address, with slashes on both ends.
     ------------------------------------------------------------------ */

  nav: [
    { label: "Work", url: "/portfolio/" },
    { label: "Gallery", url: "/gallery/" },
    { label: "Notes", url: "/blog/" },
    { label: "About", url: "/about/" },
    { label: "Contact", url: "/contact/" },
  ],

  /* ------------------------------------------------------------------
     5. YOUR LINKS
     Shown as small icons in the footer.
     "icon" must be one of these known names:
       github, instagram, bluesky, mastodon, linkedin, youtube,
       twitter, tiktok, substack, email, rss, website
     Use a name that isn't on the list and the label shows as plain text
     instead — which is also fine.
     Delete any line you don't use. An empty list is fine too.
     ------------------------------------------------------------------ */

  social: [
    { icon: "instagram", label: "Instagram", url: "https://instagram.com/yourname" },
    { icon: "bluesky", label: "Bluesky", url: "https://bsky.app/profile/yourname" },
    { icon: "github", label: "GitHub", url: "https://github.com/yourname" },
    { icon: "email", label: "Email", url: "mailto:hello@example.com" },
  ],

  /* ------------------------------------------------------------------
     6. YOUR HOMEPAGE
     Turn sections on and off by changing true to false.
     ------------------------------------------------------------------ */

  home: {
    // The button under your intro. Set label to "" to hide the button.
    button: { label: "See my work", url: "/portfolio/" },

    // Featured work
    showProjects: true,
    projectsTitle: "Selected work",
    projectsCount: 3, // how many to show
    projectsLinkLabel: "All work",

    // Recent gallery pieces
    showGallery: true,
    galleryTitle: "From the sketchbook",
    galleryCount: 3,
    galleryLinkLabel: "Full gallery",

    // Latest writing
    showPosts: true,
    postsTitle: "Recent notes",
    postsCount: 3,
    postsLinkLabel: "All notes",
  },

  /* ------------------------------------------------------------------
     7. YOUR FOOTER
     ------------------------------------------------------------------ */

  footer: {
    // An extra line of text in the footer. Set to "" for none.
    text: "Made in a small room with the window open.",

    // Show the "Built with Eleventy" credit? No obligation either way.
    showCredit: true,
  },

  /* ------------------------------------------------------------------
     8. BLOG SETTINGS
     Only matters if you're using the blog.
     ------------------------------------------------------------------ */

  blog: {
    // Show an estimated reading time on each post?
    showReadingTime: true,

    // Show tags on posts, and build a page for each tag?
    showTags: true,
  },
};
