# Assets

Paths are defined in `src/constants/content.ts` (`ASSETS`, `PETALS`, and `scene` on each event).

| File                             | Source / use                                                          |
| -------------------------------- | --------------------------------------------------------------------- |
| `logo.webp`                      | "AS" monogram in the parrot-and-flower wreath (PDF) — hero and closing |
| `scene-sangeet.webp`             | Sangeet illustration (PDF page 2)                                      |
| `scene-reception.webp`           | Wedding Reception floral arch (PDF page 4), edges feathered            |
| `vine.webp`                      | Engraved hanging vine on a string (supplied art, edge speckle removed) |
| `petal1-3.webp`, `flower.webp`   | Pink bougainvillea petals and white jasmine (first row of the supplied petal sheet) |
| `share.jpg`                      | Link-preview image (1200×630)                                         |
| `icon-180.png`, `../favicon.ico` | Icons generated from the monogram                                     |
| `song.mp3`                       | **Not supplied.** Add one and set `ASSETS.song` to enable music        |

Regenerate the PDF-derived files with `python3 scripts/extract-assets.py "<invite>.pdf"`.
