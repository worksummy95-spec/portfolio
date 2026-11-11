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

- Signature: the hero register sorting itself.
- The selection glides between items (shared layout animation).
- Width-axis transitions on hover and selection.
- Rows fade up with a clearing blur on entry. Stamps land with a short stamp-in.
- All of it is disabled under `prefers-reduced-motion`; the register is then shown already structured.

## Rules for future work

- No eyebrow labels above headings, no em dashes, no gradients, no rounded corners, no second accent.
- New facts go in `lib/content.ts` with a status. Do not add a number without one.
