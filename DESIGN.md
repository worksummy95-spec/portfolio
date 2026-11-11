# Design: The Register

The site is built as the thing Sumanth actually makes: a governed register. It refuses the category default (dark editorial serif portfolio with one glowing accent), which is what the previous version was.

## Idea

- The hero demonstrates the headline. Four real problems arrive as loose fragments and settle into a table: as found, what was built, evidence, status. A switch replays it.
- Navigation is the workbook frame: a formula bar on top (name, current sheet, a formula for the section), sheet tabs along the bottom. Inside a case, the tabs become that case's chapters.
- Every claim carries a status stamp. Stamps differ by form, not colour: solid means it exists or was measured, outline means delivered through others or specified, dashed and dotted mean framework and roadmap.

## Tokens (`app/globals.css`)

| Role | Light | Dark |
|---|---|---|
| paper (ground) | `#EEF2EA` ledger paper | `#0B0E1D` |
| band (zebra rows, tab bar) | `#E1E8DC` | `#11152A` |
| sheet (raised cell) | `#F7FAF4` | `#161B34` |
| ink | `#0F1429` | `#E5ECDE` |
| mute / faint | `#424A62` / `#5E667C` | `#AAB2C6` / `#868FA8` |
| accent (stamp-pad ultramarine) | `#242CD4` | `#969EFF` |
| field (the one solid block) | `#242CD4` | `#242CD4` |

One accent only. Theme follows the system and can be switched from the top bar.

## Type

- Archivo Variable for everything. Its width axis (62 to 125) is the main expressive tool: condensed for column headers and inactive items, expanded for display and for whatever is selected.
- Martian Mono only where a sheet would use it: cell references, formulas, row numbers, dates.
- Roles: `.display`, `.title`, `.colhead`, `.mono`, `.num`.

## Shape and components

- Every corner is square. Buttons, stamps, images and panels are cells.
- `.cell-select` is the selection outline with its fill handle. It marks the active row, the active case, the node a process is at, and the key decision in a case.
- Rules: 2px ink above a table, 1px `--rule` between rows.

## Motion

- Opening, once per session: a solid field of ink with a counter, lifted away column by column. Route changes draw a blind of the same ink.
- Hero: the register sorting itself, over a grid whose cells fill under the cursor.
- Method pins on large screens and the scroll walks Diagnose, Build, Improve.
- Work: a proof card follows the cursor and tilts with its speed; the hovered title widens, the rest recede.
- Builds pins and pans sideways with the scroll (a swipe rail on phones).
- Career path marquee that speeds up and turns with the scroll. One marquee only.
- Point of view inks in word by word as it is scrolled. The email address swells under the cursor.
- Headings rise word by word. The selection glides between items.
- Pinned and cursor effects need a wide, tall, fine-pointer screen. Everything is disabled under `prefers-reduced-motion`; the register is then shown already structured.

## v4: the working register

- **Hero fragments are draggable** (anime.js `createDraggable`, spring release). "Structured" springs them into their cells; if nobody touches them they structure themselves after a moment. Touch devices get the animation without dragging, so scrolling is never blocked.
- **The formula bar is a command bar.** Click it, press Ctrl/Cmd+K or "/". It searches sheets, cases and actions. The formula text scrambles when the sheet changes (anime.js `scrambleText`).
- **Evidence section.** Charts of numbers already stated in the cases (`evidence` in `lib/content.ts`): paired before/after bars, an indexed bar pair, a range on a time axis, and unit grids. "Before" is hatched ink and "after" is solid accent, so the pair never depends on colour. Values are labelled directly, rows have a readout on hover, and every tile states its caveat.
- Libraries: `motion` (motion.dev) for React-driven animation and layout, `animejs` v4 for draggables, staggered chart entrances and text scramble.

## Rules for future work

- No eyebrow labels above headings, no em dashes, no gradients, no rounded corners, no second accent.
- New facts go in `lib/content.ts` with a status. Do not add a number without one.
