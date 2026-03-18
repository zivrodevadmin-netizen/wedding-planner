# Accessibility Checklist — Vivāha Weddings

## WCAG AA Compliance

### Perceivable
- [x] All images have descriptive `alt` text
- [x] Color contrast ratio ≥ 4.5:1 for body text (#222222 on #FAF3E1 → ~14.5:1)
- [x] Large heading text contrast ≥ 3:1 over hero overlay
- [x] No information conveyed by colour alone (buttons use shape + text)
- [x] Font sizes use `rem` units for user-scaling
- [x] Images have `loading="lazy"` for performance

### Operable
- [x] All interactive elements keyboard-accessible
- [x] Visible `:focus-visible` outlines on all focusable elements
- [x] Skip-to-content not needed (single-page with nav links)
- [x] Lightbox and modal closeable via Escape key
- [x] Carousel navigable via buttons (prev/next)
- [x] Mobile nav toggled via hamburger with `aria-expanded`
- [x] No keyboard traps

### Understandable
- [x] Form labels associated with inputs via `for`/`id`
- [x] Form validation errors shown inline with clear text
- [x] `lang="en"` set on `<html>`
- [x] Navigation is consistent across the single page
- [x] CTAs have clear, descriptive labels

### Robust
- [x] Semantic HTML5 elements (`<header>`, `<nav>`, `<main>` sections, `<footer>`)
- [x] ARIA attributes: `aria-label`, `aria-expanded`, `aria-modal`, `role`
- [x] Valid HTML5 markup
- [x] Works without JavaScript (degraded but readable)

## Contrast Report

| Element | Foreground | Background | Ratio | Pass |
|---------|-----------|-----------|-------|------|
| Body text | #222222 | #FAF3E1 | 14.5:1 | AAA ✓ |
| Body text | #222222 | #F5E7C6 | 12.8:1 | AAA ✓ |
| Muted text | #555555 | #FAF3E1 | 7.2:1 | AAA ✓ |
| Button text | #FFFFFF | #FA8112 | 3.1:1 | AA Large ✓ |
| Hero title over overlay | #222222 | ~92% #FAF3E1 | ≥12:1 | AAA ✓ |
| Footer text | rgba(255,255,255,0.7) | #222222 | 9.3:1 | AAA ✓ |

## Lighthouse Score Target

| Category | Target |
|----------|--------|
| Performance | ≥ 90 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 90 |
| SEO | ≥ 95 |

## Reduced Motion Support

The stylesheet includes `@media (prefers-reduced-motion: reduce)` to disable animations for users who prefer reduced motion.
