/* ==========================================================================
   THEMES
   --------------------------------------------------------------------------
   You probably don't need to open this file.

   To change your site's look, open `site.js` (right next to this one) and
   change the `theme:` line to one of the names below:

       "cream"   "ink"   "dusk"   "bloom"

   Come back here only if you want to invent your own theme. To do that,
   copy one of the blocks below, give it a new name, change the colours,
   and then put that name in `site.js`.

   Colours are hex codes. You can get them from any colour picker —
   https://coolors.co is a friendly one.
   ========================================================================== */

// Font stacks. These use fonts already installed on people's computers, so
// your site loads fast and works offline. (docs/06-going-further.md explains
// how to add a custom font from Google Fonts if you want one.)
const fonts = {
  serif: `Georgia, "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif`,
  sans: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`,
  mono: `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`,
};

module.exports = {
  /* ---------------------------------------------------------------------
     CREAM — warm paper, ink text, forest green. Serif headings.
     Good for: writers, bloggers, anyone who wants a calm, bookish feel.
     --------------------------------------------------------------------- */
  cream: {
    label: "Cream — warm paper and ink, serif headings",
    fonts: { heading: fonts.serif, body: fonts.sans, mono: fonts.mono },
    radius: "10px",
    light: {
      bg: "#faf8f3",
      surface: "#fffdf8",
      fg: "#1f1d1a",
      muted: "#6f6a61",
      accent: "#2a5b4f",
      accentContrast: "#ffffff",
      border: "#e4ded1",
    },
    dark: {
      bg: "#17181a",
      surface: "#1e2022",
      fg: "#eceae5",
      muted: "#9c968c",
      accent: "#7cc9b1",
      accentContrast: "#10201c",
      border: "#2e3134",
    },
  },

  /* ---------------------------------------------------------------------
     INK — high contrast black and white, bold sans headings.
     Good for: designers, photographers, anyone who wants the work to shout
     and the page to stay quiet.
     --------------------------------------------------------------------- */
  ink: {
    label: "Ink — high contrast black and white, bold sans headings",
    fonts: { heading: fonts.sans, body: fonts.sans, mono: fonts.mono },
    radius: "2px",
    light: {
      bg: "#ffffff",
      surface: "#f6f6f6",
      fg: "#0a0a0a",
      muted: "#666666",
      accent: "#0a0a0a",
      accentContrast: "#ffffff",
      border: "#dcdcdc",
    },
    dark: {
      bg: "#0a0a0a",
      surface: "#161616",
      fg: "#f2f2f2",
      muted: "#9b9b9b",
      accent: "#f2f2f2",
      accentContrast: "#0a0a0a",
      border: "#2a2a2a",
    },
  },

  /* ---------------------------------------------------------------------
     DUSK — deep blue night, soft lilac accent. Dark by default.
     Good for: musicians, game people, anyone whose work looks better on
     a dark background.
     --------------------------------------------------------------------- */
  dusk: {
    label: "Dusk — deep blue night with a lilac accent",
    fonts: { heading: fonts.sans, body: fonts.sans, mono: fonts.mono },
    radius: "14px",
    light: {
      bg: "#f5f6fa",
      surface: "#ffffff",
      fg: "#1a1c2b",
      muted: "#666b85",
      accent: "#5b4bd6",
      accentContrast: "#ffffff",
      border: "#dfe2ec",
    },
    dark: {
      bg: "#12141f",
      surface: "#1a1d2c",
      fg: "#e8e9f2",
      muted: "#9298b5",
      accent: "#a99cff",
      accentContrast: "#171429",
      border: "#282c3f",
    },
  },

  /* ---------------------------------------------------------------------
     BLOOM — soft peach and terracotta, rounded corners.
     Good for: illustrators, makers, small shops, anything handmade.
     --------------------------------------------------------------------- */
  bloom: {
    label: "Bloom — soft peach and terracotta, rounded and friendly",
    fonts: { heading: fonts.serif, body: fonts.sans, mono: fonts.mono },
    radius: "18px",
    light: {
      bg: "#fdf6f1",
      surface: "#fffaf6",
      fg: "#2c211c",
      muted: "#7d675c",
      accent: "#c4562f",
      accentContrast: "#ffffff",
      border: "#eedcd0",
    },
    dark: {
      bg: "#1d1715",
      surface: "#251d1a",
      fg: "#f2e7e0",
      muted: "#a89189",
      accent: "#ef8a5c",
      accentContrast: "#241310",
      border: "#382c27",
    },
  },
};
