---
layout: layouts/page.njk
title: Contact
permalink: /contact/
description: How to get in touch.
---

The quickest way to reach me is email:
**[hello@example.com](mailto:hello@example.com)**

If you're writing about a commission, it helps to include what it's for, when
you need it, and what you're able to pay. I'll usually reply within a few days.

## Or use the form

<form class="form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field">
  <p hidden><label>Leave this empty: <input name="bot-field"></label></p>

  <div>
    <label for="name">Your name</label>
    <input type="text" id="name" name="name" required>
  </div>

  <div>
    <label for="email">Your email</label>
    <input type="email" id="email" name="email" required>
  </div>

  <div>
    <label for="message">Message</label>
    <textarea id="message" name="message" required></textarea>
  </div>

  <div>
    <button class="button" type="submit">Send</button>
  </div>
</form>

<div class="note">

**About this form.** A website like yours is just files, and there's no computer
sitting behind it to catch a form submission. So the form above needs a helper
service to actually deliver the message.

- **If you publish on Netlify**, it already works. The `data-netlify="true"` bit
  in the form tells Netlify to collect submissions for you, and you'll find them
  under Forms in your Netlify dashboard. Nothing else to do.
- **If you publish somewhere else** (Cloudflare Pages, GitHub Pages), the form
  won't send anything. Either delete it and keep just the email address above,
  or sign up for a free form service like [Formspree](https://formspree.io) and
  follow their instructions.

Honestly? For most people, an email address is enough. Deleting the form is a
perfectly good choice.

</div>
