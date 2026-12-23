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
| `--bg2` | `#f3f6f2` | `#141814` | alternate chapters (the greys lean faintly green, toward the accent) |
| `--card` | `#f3f6f2` (white on a grey chapter) | `#1b201b` | cards, pager, placeholders |
| `--fg` | `#1c1f1c` | `#f3f6f2` | text |
| `--muted` | `#6b7069` | `#9fa69d` | secondary text (5.1:1 on white) |
| `--rule` | `#d2d8d0` | `#3f463e` | hairlines |
| `--link` | `#275e1c` | `#7cc26a` | links |
| `--btn` | `#275e1c` | `#2f7023` | the one accent, Langley green: buttons, the timeline's dots, focus rings. White on it is 7.8:1 (6.1:1 in dark) |
| `--ink-dark`, `--ink-light` | `#1d1d1f`, `#f5f5f7` | | text on a project card's own colour |
| `--on-accent` | `#ffffff` | | text on the green |

The performances chapter is a grey chapter like the others (owner, 2026-12-22: the black band was too bold in light mode). `.ch-dark` is now used only for a project page's Screens.

**Project cards take their screenshot's colour.** `lib/tints.ts` reads each project's first screenshot at build
time and averages its lower 42% (the part that fades into the card). The card's ground is that colour, nudged
toward white or black only until its title reads at 7:1 or better; its text is `--ink-dark` or `--ink-light`. A new
screenshot brings its own colour. Without the image library the card keeps `--card`.

## Type

Two families. Headings (page titles, chapter headings, card and row names, the years, the greeting) are set in
**Newsreader**, a serif, weight 500 (the greeting 400); everything else is the system's SF Pro (Inter where SF is
missing). Both are served from this site, never from Google at load time. Eight sizes, each with one job:

| Token | Size | Job |
|---|---|---|
| `--t-hero` | 52-104px | a page's title |
| `--t-h2` | 36-64px | a chapter's heading |
| `--t-h3` | 24-28px | a card's or a project's name, the phone menu |
| `--t-lead` | 21-28px | the line under a title |
| `--t-big` | 21px | long paragraphs set large: the biography, a project's Why, the page bar's title |
| `--t-body` | 17px | body text, buttons |
| `--t-small` | 15px | card text, captions, dates |
| `--t-cap` | 13px | the bars' links, badges |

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

Photographs (the owner's own, in `public/photos/`, no captions) sit between chapters: one wide one at the end of
Activities, Awards and Projects, an upright pair at the end of Performances, his Kennedy Center beside the Venues list, and the canal at the end of
Languages.

The greeting above the biography, the etymology line under each heading (pressing it opens the word's journey to
English, from `trails` in `lib/etymology.ts`), and the turning project gallery. Sections no longer fade in on
scroll (owner, 2026-12-22): everything is there when the page loads.
