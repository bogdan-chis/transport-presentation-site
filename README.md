# Transitour Cargo — website

Static, no-build site. 5 pages, 3 languages (RO / ES / EN), no framework required.

## Structure

```
index.html       Home
services.html    Services
fleet.html       Fleet
about.html       About
contact.html     Contact
css/style.css    All styles (design tokens at the top)
js/translations.js  All text, per language
js/main.js       Language switching, nav, scroll animations
assets/mark.svg  Logo mark (vector, editable)
```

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

## Editing text

All copy lives in **`js/translations.js`**, one block per language (`ro`, `es`, `en`).
Each line is `"key": "text"`. Find the key used in the HTML (e.g. `data-i18n="hero.lede"`)
and edit the matching line in all three language blocks. No other file needs to change.

To edit the phone number or email, search-and-replace `+40 770 539 975` and
`transitourcargo@gmail.com` across the `.html` files.

## Editing the logo

`assets/mark.svg` is plain vector code — open it in any text/code editor or in
Figma/Illustrator to adjust colors or shape. It's referenced from every page's `<head>`
and header, so one edit updates the whole site.

## Notes

- Default/fallback language is Romanian; it also auto-detects the visitor's browser
  language on first visit, then remembers their choice.
- Placeholder numbers (years in business, fleet size, countries) are marked in
  `translations.js` under keys like `home.stats.*` — update them with real figures
  whenever you're ready.
- Fonts (Oswald, Inter, JetBrains Mono) load from Google Fonts via the `<link>` tags
  in each page's `<head>` — no local font files needed.
