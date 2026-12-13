# Redesign log — Anubhav & Sanjana

Source: `Wedding_Invite_Final.pdf` (Naumi Designs) plus supplied vine and petal artwork.

## Page structure (v2, approved via preview)

| Order | Section         | Notes                                                                                                                                                    |
| ----- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | Hero            | Hanging engraved vines, AS wreath (no frame, no disc), "Anubhav & Sanjana", "Wedding celebrations", Press play, "February 2027 · Kolkata", "Scroll down" |
| 2     | Invitation text | PDF page 1 wording on the page background (no card): "We are delighted to invite you…"                                                                   |
| 3     | Event cards     | Framed cards in PDF colours; which ones appear depends on the route (below)                                                                              |
| 4     | Countdown       | To the first event on the page; hidden on `/`                                                                                                            |
| 5     | Closing         | Wreath, "Your gracious presence will make our celebration memorable", "With love," and a larger "Chhonda and Adinapunya (Apu)" (no card)                 |
| 6     | Footer          | "Invitation designed by Naumi Designs"                                                                                                                   |

## Routes

| URL           | Event cards                |
| ------------- | -------------------------- |
| `/`           | none                       |
| `/sangeet/`   | Sangeet                    |
| `/reception/` | Wedding Reception          |
| `/all/`       | Sangeet, Wedding Reception |

Configured in `VIEWS` (`src/constants/content.ts`); each key is pre-rendered by `src/app/[view]/page.tsx`.

## Motion

Press play (or tap the wreath) → petal burst from the wreath, then a gentle drizzle of pink petals and
jasmine over the whole page for as long as it is open. A light shower also falls on first load.
Disabled under `prefers-reduced-motion`.

## Removed since v1

Album framing (CD case, spinning discs, tracklist, track numbers, Side B, Outro), Bou Bhaat, the
instrument band, the scroll progress bar, music notes, the paper texture and the SVG sprite.

## Open points

1. Spellings are kept as printed: "Adinyapunya" (page 1) vs "Adinapunya (Apu)" (page 5); "Late Gouri", "Jibananda".
2. Site URL is a placeholder until the `SITE_URL` GitHub variable is set.
3. No music supplied (`ASSETS.song` is empty, so the music button is hidden).
