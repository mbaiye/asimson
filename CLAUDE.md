# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing site for Asimson Life Products (pure water factory setup, water treatment, borehole drilling, NAFDAC registration, home purification), Loburo, Ogun State, Nigeria. Live at https://asimson.com.ng/, deployed on Netlify from `github.com/mbaiye/asimson`.

Plain static HTML/CSS/JS: no package.json, no build step, no framework, no tests and no linter.

## Commands

```bash
python3 -m http.server 8000   # local preview at http://localhost:8000
```

Netlify publishes the repo root as-is (`netlify.toml`: `publish = "."`). Pushing to the default branch deploys to production, so ask before pushing.

## Structure

- `index.html` is the whole site: a single page of anchored sections (`#about`, `#services`, `#factory`, `#home-service`, `#videos`, `#gallery`, `#contact`). The nav links and footer links point at these ids, so renaming a section means updating both.
- `404.html` and `thank-you.html` reuse `css/style.css` through the `.simple` layout and use **root-absolute** paths (`/css/...`, `/assets/...`). `index.html` uses relative paths.
- CSS is three files: `css/tokens.css` (every colour, font, spacing step, radius and z-level as a custom property; brand navy `--color-navy`, blue `--color-accent`, Archivo display, IBM Plex Sans body), `css/base.css` (resets and floor rules), and `css/style.css` (the page, which `@import`s the other two). No colour or font literal belongs outside `tokens.css`. Breakpoints are 75rem, 60rem and 40rem.
- The comment block at the top of `style.css` is a Hallmark design stamp (`~/.claude/skills/hallmark`). It records the design decisions, dismissed findings and dropped content. Keep it as the first lines. After a design change, re-check with `node ~/.claude/skills/hallmark/scripts/sloplint.mjs index.html --genre modern-minimal --render --kept` (`--render` needs puppeteer-core via `HALLMARK_PUPPETEER`; `--kept` checks against `.hallmark/before.json` that no link, field or script hook was lost).
- `js/main.js` holds two vanilla IIFEs. The first runs the footer year, mobile nav toggle, `.reveal` scroll-in via IntersectionObserver, single-video playback, and a gallery lightbox (keyboard + swipe). The lightbox opens the `href` of each `.gallery__item` (full-size JPG) while the thumbnail `<img>` is WebP. The second runs the hero's looping clip (`[data-loop]`): it plays only on screen, pauses on hover, focus and reduced motion, and has a visible Pause button.
- `.reveal` elements start hidden only when `<html>` has class `js` (set by an inline script in `<head>`), so content stays visible without JS. Reduced-motion users skip the animation.

## Conventions that span files

- **Images:** every image ships as both `.jpg` and `.webp` in `assets/img/`. Use `<picture>` with a WebP `<source>` and a JPG fallback, with explicit `width`/`height`. The raw originals live one level up in `../` (outside the repo). Videos in `assets/video/` have matching poster JPG/WebP files and load with `preload="none"`.
- **Contact form:** a Netlify Form (`data-netlify="true"`, honeypot `bot-field`, hidden `form-name=contact`) that posts to `/thank-you.html`. Keep those attributes if you restyle it.
- **Contact details are repeated** in the JSON-LD `LocalBusiness` block, the hero, the contact section, the footer, the WhatsApp links (`wa.me/2348057219572` with prefilled `?text=`) and the OG description. Change them everywhere at once. Phones: 0805 721 9572 (WhatsApp), 0803 252 7148.
- **SEO:** canonical URL, OG tags, `sitemap.xml` (update `lastmod` after meaningful changes), and `robots.txt`. Netlify 301-redirects `www.` to the apex domain and sets security headers plus a 7-day cache on `/assets/*`. Because of that cache, rename changed assets rather than overwrite them.
