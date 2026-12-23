# Yuzhe Chen: design system

The site of a pianist who also makes learning sites. It is set in the manner of Apple's own pages: large type, a
lot of air, chapters that alternate between a white ground and a light grey one, and one dark chapter for the
performances. Everything here is a token in `app/globals.css`; the code uses only these.

Check every page against `~/Cursor/CLAUDE.md` (the five questions and the vibe-code list) before deploying, at
1280x800 and 390x844, in light and dark.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#ffffff` | `#000000` | page ground, the bars |
| `--bg2` | `#f5f5f7` | `#161617` | alternate chapters |
| `--card` | `#f5f5f7` (white on a grey chapter) | `#1d1d1f` | cards, pager, placeholders |
| `--fg` | `#1d1d1f` | `#f5f5f7` | text |
| `--muted` | `#6e6e73` | `#a1a1a6` | secondary text |
| `--rule` | `#d2d2d7` | `#424245` | hairlines |
| `--link` | `#275e1c` | `#7cc26a` | links |
| `--btn` | `#275e1c` | `#2f7023` | the one accent, Langley green: buttons, the timeline's dots, focus rings. White on it is 7.8:1 (6.1:1 in dark) |
| `--ink-dark`, `--ink-light` | `#1d1d1f`, `#f5f5f7` | | text on a project card's own colour |
| `--on-accent` | `#ffffff` | | text on the green |

The performances chapter is a grey chapter like the others (owner, 2026-12-22: the black band was too bold in light mode). A project page's Screens is a plain chapter too.

**Project cards take their screenshot's colour.** `lib/tints.ts` reads each project's first screenshot at build
time and averages its lower 42% (the part that fades into the card). The card's ground is that colour, nudged
toward white or black only until its title reads at 7:1 or better; its text is `--ink-dark` or `--ink-light`. A new
screenshot brings its own colour. Without the image library the card keeps `--card`.

## Type

Three text styles, and no others (owner, 2026-12-22). Two families: **Newsreader**, a serif served from this site,
for titles only; the system's SF Pro (Inter where SF is missing) for everything else. One weight per style; no
bold anywhere else, no other sizes, no letter-spacing but the two below.

| Style | Token | Size | Set in | Job |
|---|---|---|---|---|
| Title | `--t-title` | 32-52px | Newsreader 500, -0.015em | page and chapter titles, project names, the greeting, the phone menu |
| Body | `--t-body` | 17px | SF 400, -0.022em | everything read: paragraphs, names in lists, years, buttons, video titles, the bar's name |
| Small | `--t-small` | 14px | SF 400 | etymology, captions, dates, levels and cities, the bar's links |

Muted colour (`--muted`) marks secondary text; it is a colour, not another style.

Text is never shrunk to fit; layout gives way.

## Space and shape

- Spacing: `--sp-1` to `--sp-6` (8, 16, 24, 32, 48, 80px) and `--chapter` between chapters.
- Radii: `--r-card` 28px (cards, the portrait, photographs), `--r-img` 20px (screenshots, videos, the search box),
  `--r-pill` (buttons, badges). Nothing else.
- No shadows, no blur, no glass: the bars are solid with a hairline. The only gradient is the fade of a screenshot
  into its card (a mask, into the card's own colour).

## Motion

Things move only in answer to the hand, never on their own or on scroll. Two curves: `--ease` for things that
open and close, `--ease-spring` (a small overshoot) for hover, press and the tab highlight; `--dur` (0.3s) is the
usual length. All of it is off under reduced motion.
- The tab highlight follows the pointer along the bar and returns to the current tab when it leaves; its leading
  edge moves first and it squeezes a little in flight.
- Icon buttons grow a little on hover; their name is the browser's own tooltip.
- An etymology line pops up a bubble with the word's journey; it stays until a click elsewhere, Escape or a scroll,
  then floats away. No timer.
- Buttons give a little when pressed.
- The theme button turns between a moon and a sun, and the new theme washes out from it in a circle (the
  browser's page transition; browsers without it switch at once).
- Translate brings its new words in softly.

## Layout

- Every chapter heading, page title and opening is left-aligned on the same margin (`.wrap`, 1080px). No centred
  hero.
- A project's page: title, tagline and button, then its screenshot on the same margin; then Why, What it does,
  History and Next in the two-column `.split` (heading left, text right).
- History is a vertical line with a dot per entry, in the right-hand column, oldest first. It grows downward and is
  never scrolled sideways.
- Lists (venues, languages) are ruled rows, not cards.

## Words

Projects are described in plain statements: what it is, who uses it, what they can do. No praise, no emphasis, no
claims that are not in the project itself; real counts only. Labels are plain verbs ("Open Canere", "All projects").
The status of a project is shown only when it is not yet open to everyone.

## Kept on purpose (owner's choices)

Search (components/site-search) looks through what the sections say as well as the pages: every award, activity,
performance, venue and language, and the biography. It ignores capitals, accents and spaces ("youngarts" finds
YoungArts) and forgives one wrong letter in a longer word.

Photographs (the owner's own, in `public/photos/`, captioned only on hover; see below) sit beside things rather than between them, so
they add no scrolling (owner, 2026-12-22: no photo bands, no section of their own): four small tiles under the
portrait in Biography, two in the Activities puzzle, his Kennedy Center beside Venues, a row of five at the end of
Languages (the first across the top on a phone), and the road as the
404 page's closing divider. The Performances page has no photographs, only the performances (its collage was
removed, owner, 2026-12-23); no page has a picture beside its title. The tinted panel behind each
screenshot on the Projects page leaves only `--sp-4` of colour round it.

The project gallery: the middle card is exactly as wide as every other section's content (`.wrap`), 16:9. Each card
is the project's most characteristic picture as its own site shows it (`feature` in lib/projects.ts, files in
`public/projects/feature`; owner's choice, 2026-12-22): Trajan's Column's hero photo, Canere's Tiber at dusk, the
Plaza de España behind Profe's Spanish translator, the inside of a piano for Mazurka, Departed's timeline, the
Great Falls for Due Process. On hover the current screenshot comes up over it. The Projects page's rows show only the screenshot in its tinted panel, with no
swap as it scrolls (owner, 2026-12-23: too much motion). Rows are `--sp-5` apart (`--sp-6` when stacked on a phone). The top of a project's own page shows only its
screenshot. Credits for other people's photos are on the Credits page, not the project pages.

Project names: wherever a project is named as a heading (gallery cards, Projects page rows, the project's own page),
it is its site's own wordmark (`public/projects/wordmarks`, components/wordmark, `markFor` in lib/projects.ts), not
our title type: in its own colours on light pages, white on dark pages and over photographs, sizes evened by eye.
Every card is darkened with its colour turned up to make up for it (the picture at brightness 0.6, the screenshot at 0.5, both at saturation 1.7), with the
name in white in the title style resting on the lower left edge; on hover it rises and the project's line unfolds
under it. One Read more button under the wheel. No fades.

The Projects page's list of projects floats in the left margin like Paul Stamatiou's sidebar (fixed, about 150px
down, from 1360px, where the margin holds the names without touching the rows): the names in grey with no panel
behind them, the current one darker under a highlight that glides as the page scrolls. It pops in, name after name,
when the page opens. The Projects page's title photo takes the same column as the project pictures under it.

Activities pieces: two blocks, each one paragraph with its lines run together: the title over the organisation in
grey, then the dates in grey over the description, one line's space between the blocks. All in the body size and
weight. Photographs fill the short rows and never share a row or a column: two sit in opposite corners, top right
and bottom left.

Divider photographs: one wide, short strip (4:1, 5:2 on phones) inside the margins at the END of Activities,
Performances, Selected Honors and Projects on the home page, and of the Projects page (the Palace of Fine Arts; the
page's title has no picture beside it), so the photos spread through the page (owner, 2026-12-22: dividers, not
pictures beside the headings).

Project pages: the Open button sits on the title's line at the right, as every section's one action does. Screens
stay inside the page's margins (`.wrap`), two across, always an even number. A project's video plays from
YouTube, so plays count as views (components/demo-video), poster first (Due Process: its logo on white) until it is
actually playing. A clear layer over the player takes the pointer, so YouTube's own bars never show, and the player
is taller than its box so YouTube's title strip is clipped off; our pause button and a thin progress line show only
while the pointer moves over it.

The name in the bar: on hover it gives way to the same name in calligraphy (Pinyon Script, OFL,
`lib/signature-OFL.txt`), drawn as outlines baked into `lib/signature.ts` so no third font loads: it is written
once, left to right (a clip that opens over a second), and un-written right to left when the pointer leaves, then
the typed name returns. Centred on the bar, 3px lower, so its n sits on the typed n's line.
Under reduced motion it appears at once.

The greeting above the biography, the etymology line under each heading (pressing it opens the word's journey to
English, from `trails` in `lib/etymology.ts`, its steps oldest first and joined by ">", the historical linguists'
sign for "became"; never dashes or arrows), and the turning project gallery. Sections no longer fade in on
scroll (owner, 2026-12-22): everything is there when the page loads.

Photo captions (owner, 2026-12-23): every section picture, tile photo and the puzzle's photographs, dim on
hover as the gallery's pictures do (brightness 0.6, saturation 1.7) and show where they were taken in white body type
at the lower left (`lib/photos.ts`). Places are read from the originals' location data and kept loose: a place a
visitor would know, never a street or road ("American Road Trip" for the road at dusk). The portrait has none.

Credits (owner, 2026-12-23): every credit lives on one page, /credits/ (`app/credits/page.tsx`): the gallery
pictures' photographers and licences (from each project's `feature.credits`), the owner's own photographs, the
Merriam-Webster definitions, Wiktionary for the etymologies, and the type. No other page carries a credit line; the
way there is a small "Credits" text link on the right under the home page's last row of photographs.
