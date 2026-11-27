# orkaypazarci.com

Composer website of Orkay Pazarcı, built with [Astro](https://astro.build).

## Where things are

| What | File |
|---|---|
| Name, side-menu info (about, education, email), social links, menu | `src/data/site.ts` |
| Works list | `src/data/works.ts` |
| Events (list cards + one page per event) | `src/data/events.ts` |
| Page frame (head, menus, dark-mode button) | `src/layouts/Base.astro` |
| Pages | `src/pages/` |
| Styles | `src/styles/` (`global.css` = shared by all pages) |
| Images, fonts, favicon, CNAME | `public/` |

**Add an event:** put the cover image in `public/assets/images/`, add an entry at the top of `src/data/events.ts`.
The event page (`<slug>.html`) and its card on the Events page are created automatically.

**Add a work:** add an entry to `src/data/works.ts` (newest first).

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml`: it builds the site and
publishes the result to the `gh-pages` branch, which GitHub Pages serves.

Local: `npm install`, then `npm run dev` (preview) or `npm run build` (output in `dist/`).
