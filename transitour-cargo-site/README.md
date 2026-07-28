# Transitour Cargo — website

Every `.html` page is now **fully self-contained** — CSS, JavaScript, and the logo
are all embedded directly in each file. There are no external file references at
all, so the site can't break from a missing folder, a wrong relative path, or
files getting separated during download. Open any `.html` file directly in a
browser and it renders exactly as intended, styling and all.

(What went wrong last time: the site referenced `css/style.css`, `js/main.js`
and `assets/mark.svg` as separate files. When those get downloaded individually
instead of as a folder, the browser can't find them and you get raw, unstyled
HTML — which is exactly what happened. This version can't have that problem.)

## Structure

```
index.html          Home
services.html        Services
fleet.html            Fleet
about.html            About
contact.html          Contact
css/style.css         Same styles, kept here too as an easy-to-edit reference copy
js/main.js            Same script, kept here too as an easy-to-edit reference copy
js/translations.js    Same text, kept here too as an easy-to-edit reference copy
assets/mark.svg        Logo mark source file
```

The `css/`, `js/`, and `assets/` folders aren't loaded by the site (everything
needed is already inside each `.html` file) — they're just kept as clean,
separate source files so you can find and edit things easily. If you change
something in one of them, paste the update into the matching spot inside each
`.html` file too (search for the same text to find it).

## Push to your GitHub repo

```bash
cd transitour
git init
git add .
git commit -m "Initial site"
git remote add origin <your-empty-repo-url>
git branch -M main
git push -u origin main
```

## Publish for free with GitHub Pages

1. On GitHub: repo → **Settings** → **Pages**
2. Under "Build and deployment", source = **Deploy from a branch**
3. Branch = `main`, folder = `/ (root)` → **Save**
4. Your site will be live at `https://<username>.github.io/<repo-name>/` within a minute or two.

## What's dynamic on this version

- Animated drifting background glow (subtle, always-on)
- Headline words stagger in on page load
- Dashboard panel tilts toward your cursor (desktop)
- A small amber marker literally drives along the route line in the hero
- Cards glow a soft blue spotlight that follows your cursor, with a slight lift on hover
- Countries list on the Fleet page scrolls as an infinite marquee (pauses on hover)
- Scroll-triggered fade-ins throughout, animated counters on the stats strip
- Full RO / ES / EN switcher, remembers your choice, auto-detects browser language
  on first visit

All motion respects `prefers-reduced-motion` and turns off gracefully on
touch devices (no cursor to follow).

## Editing text

All copy lives in the `TRANSLATIONS` object near the bottom of each `.html`
file (also mirrored in `js/translations.js`), one block per language
(`ro`, `es`, `en`). Find the key used in the HTML (e.g. `data-i18n="hero.lede"`)
and edit the matching line — update it in all three language blocks, and in
every `.html` file where that key appears.

To change the phone number or email, search-and-replace `+40 770 539 975` and
`transitourcargo@gmail.com` across the `.html` files.

## Notes

- Placeholder numbers (years in business, fleet size, countries) are marked
  under keys like `home.stats.*` in the translations — update with real
  figures whenever ready.
- Fonts (Oswald, Inter, JetBrains Mono) load from Google Fonts via `<link>`
  tags — needs an internet connection when the page is viewed; everything
  else works fully offline.
