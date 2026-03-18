
# Vivāha Weddings — Landing Page

A polished, production-ready single-page website for a boutique wedding planning agency based in Bangalore.

## Quick Start

1. Open `index.html` in any modern browser.
2. For local development with live-reload, use VS Code + Live Server extension or:
   ```bash
   npx serve .
   ```

## Customising the Palette

All brand colours are CSS custom properties in `styles.css`:

```css
:root {
  --bg-soft:   #FAF3E1;   /* page background */
  --bg-card:   #F5E7C6;   /* card / section background */
  --accent:    #FA8112;    /* primary CTA, links */
  --accent-dk: #E0710F;   /* hover state */
  --text:      #222222;    /* primary text */
}
```

Change these five values to rebrand the entire site. The same colours are mirrored in `style-tokens.json` for use in design tools.

## Replacing Images

All images live in `images/`. Replace any `.png` file with your own, keeping filenames the same, or update the `src` attributes in `index.html`. For optimal performance:

- Use WebP or compressed JPG/PNG.
- Aim for hero ≤ 400 KB, thumbnails ≤ 100 KB.
- Add `srcset` for retina/responsive delivery.

## Replacing Copy

All text is inline in `index.html`. Search-and-replace company name `Vivāha`, phone numbers, addresses, and venue names.

## Deployment

### Static Host (Recommended)
Upload the entire folder to Netlify, Vercel, GitHub Pages, or any static host.

### PHP Contact Endpoint
The contact form currently simulates submission. To add real email forwarding:

1. Create a `send.php` on your host.
2. Change the form `action` to `send.php` and `method` to `POST`.
3. Use PHP `mail()` or a transactional service (Mailgun, SendGrid).

## Project Structure

```
wedding-planner/
├── index.html           ← Single-page HTML
├── styles.css           ← Full design system
├── main.js              ← Vanilla JS interactivity
├── style-tokens.json    ← Design tokens for tools
├── accessibility-checklist.md
├── README.md
└── images/
    ├── hero-banner.png
    ├── venue-palace.png
    └── venue-lakeside.png
```

## Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, Grid, Flexbox, media queries
- **Vanilla JS** — No framework dependencies
- **Google Fonts** — Playfair Display + Inter

## Lighthouse Target

Desktop score ≥ 90 across Performance, Accessibility, Best Practices, SEO.
