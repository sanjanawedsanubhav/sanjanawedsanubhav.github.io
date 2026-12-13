# Anubhav & Sanjana — wedding invitation

A single-page wedding invitation built with
**Next.js 15 (App Router) + TypeScript**, exported as a static site and deployed to **GitHub Pages**.
Content and artwork come from the supplied invitation PDF — see [`docs/REDESIGN.md`](docs/REDESIGN.md).

## Quick start

```bash
nvm use              # Node 22 (see .nvmrc)
npm install
npm run format       # first run only: normalise formatting
npm run dev          # http://localhost:3000
```

| Script                    | Purpose                                                  |
| ------------------------- | -------------------------------------------------------- |
| `npm run validate`        | format check + lint + typecheck + tests (run before PRs) |
| `npm run build`           | static export to `out/`                                  |
| `npm run preview`         | serve `out/` locally                                     |
| `npm test` / `test:watch` | Vitest unit tests (`src/lib/__tests__`)                  |

## Changing content

**Everything editable lives in [`src/constants/content.ts`](src/constants/content.ts)**: names and family lines,
each event's date/time/venue/address/map link, countdown target, copy for every section, asset paths, music
on/off, SEO/OG text and animation timings. Components contain no hard-coded copy or magic numbers.

- Card colours: `src/styles/themes.css` (`[data-theme]`), one block per card.
- Global tokens (cream, ink, fonts): `src/styles/base.css`.
- Add an event: append to `EVENTS`, add a theme block, drop its illustration in `public/assets/`, then list it in `VIEWS`.
- Personalised greeting: `?to=Anu%20%26%20Family` → "Dear Anu & Family,".

## Routes (which event cards are shown)

| URL           | Shows                                   |
| ------------- | --------------------------------------- |
| `/`           | Invitation only — no event cards        |
| `/sangeet/`   | Sangeet card (+ countdown to it)        |
| `/reception/` | Wedding Reception card (+ countdown)    |
| `/all/`       | Both cards (+ countdown to the Sangeet) |

Add or change routes in `VIEWS` (`src/constants/content.ts`). Combine with `?to=`, e.g. `/reception/?to=Anu`.

## Architecture

```
src/
  app/            layout (fonts, metadata, CSS), / and /[view]/ routes, 404
  components/     Hero, InviteText, Events, Countdown, Closing; client components only where needed
  providers/      MusicProvider (single <audio>, autoplay fallback), GuestProvider (?to=)
  lib/            pure, unit-tested logic (countdown, url, guest, views) + petal motion engine
  styles/         plain CSS by concern: base → themes → frame → hero → sections → fx → controls → reveal → responsive
  constants/      content.ts — single source of truth
public/assets/    logo, vine, petals, event illustrations, share image (see assets/README.md)
```

- `lib/motion.ts` spawns short-lived petal images into a fixed layer, outside React state; it cleans up all
  timers on unmount (StrictMode-safe). After Press play, petals keep drifting over the whole page.
- `.leaf-frame` draws the invitation's leaf-and-diamond border as an SVG mask, so each card theme just sets `--accent`.
- Fonts via `next/font`; `prefers-reduced-motion` disables animation; a `<noscript>` rule shows content without JS.
- Guest text from the URL is rendered as text (never HTML) and length-capped.

## Deployment (GitHub Pages)

Push to `main` and `.github/workflows/deploy.yml` builds the static site and publishes it with GitHub Pages.
The base path is detected automatically (`<user>.github.io/<repo>/`, `<user>.github.io`, or a custom domain).

One-time setup: commit `package-lock.json`, then **Settings → Pages → Source: GitHub Actions**.
Step-by-step guide, custom domains and troubleshooting: [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Conventions

Branch from `main`, open a PR, CI must pass. Conventional Commits (`feat:`, `fix:`, `content:`, `chore:`).
Copy-only changes should touch `src/constants/content.ts` only. Dependabot opens weekly grouped npm updates.
