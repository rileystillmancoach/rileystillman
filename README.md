# Riley Stillman — Mental Performance Coaching

A one-page site that doubles as Riley's one-sheet. A solo brand under DVLPMNT.
Static HTML, CSS, and JS, built to deploy on Cloudflare Pages exactly like Casa del Paseo and The Rowan Studio.

Domain: **rileystillman.coach**

## What's here

```
index.html            The full page
css/style.css         Design system and all sections
js/main.js            Reveal-on-scroll, sticky nav, Substack feed, forms
functions/journal.js  Cloudflare Pages Function that serves /journal (Substack feed)
images/hero.jpg       Cinematic action hero (swap for video later)
images/riley.jpg      Portrait for the About section
favicon.svg           The Center mark
robots.txt
```

## Design notes

- Palette: paper `#F4F1EC`, ink `#181A1D`, steel blue `#0A6CA4` as the one accent, terracotta `#C78478` used only as a rare highlight (the parent callout border, the portrait corner, label ticks).
- Type: Fraunces for display, Inter for body and UI, loaded from Google Fonts.
- Signature element: The Center. Concentric rings that pull inward to a held point. It lives in the brand mark, the favicon, and faintly behind the thesis line.
- Structure follows StoryBrand: hero states the gap, the 1-2-3 is the plan, Who it's for qualifies the player and reassures the parent, About is the guide, then journal, email capture, and the inquiry form as the primary action.

## Before launch: four swap points

1. **Formspree (both forms).** In `js/main.js`, replace `YOUR_FORM_ID` in the `FORMSPREE` constant with your real endpoint (looks like `https://formspree.io/f/abcdwxyz`). Until you do, the forms catch the submit locally and show a friendly note instead of failing. The email capture and the inquiry form both post to the same endpoint and are labeled by subject line so they sort cleanly.

2. **Substack feed.** When Riley's Substack exists, set `SUBSTACK_FEED` in `functions/journal.js` to `https://HANDLE.substack.com/feed`. The journal section then fills itself with his three most recent posts automatically. Until then it shows the three sample cards already in the HTML, so the section always looks finished.

3. **Hero video.** `images/hero.jpg` is built to be replaced by a looping muted video in the same slot later. The headline and scrim are layered on top, so a video swap is a small change in `index.html` and `css/style.css` (the `.hero-img` element).

4. **DVLPMNT logo.** The nav and footer currently show a text lockup ("Mental Performance · DVLPMNT" and "Coaching under the DVLPMNT banner"). When you have the DVLPMNT mark, it can drop in beside the brand. Send it over and I'll place it.

Also confirm the contact email `hello@rileystillman.coach` is live, or point it at whatever inbox Riley wants.

## Deploy (Cloudflare Pages)

Same flow as the other two sites:

1. Push this folder to a GitHub repo.
2. Cloudflare Pages, create a project from the repo.
3. Build command: none. Output directory: `/` (root).
4. Add the custom domain `rileystillman.coach`.

The `functions/journal.js` endpoint runs automatically on Pages, no extra setup.

## Local preview

Fonts and the `/journal` function need a server context, but the layout previews fine by opening `index.html` directly. For a full local run with the function, use `npx wrangler pages dev .` from this folder.
