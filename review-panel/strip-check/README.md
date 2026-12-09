# Toolstrip checks

Run from the repository root, with output outside the repository:

```bash
node review-panel/shot.mjs . review-panel/strip-check/checks.json <temporary-output-folder>
```

The 59 scenarios run 4,287 assertions covering the Study and Inspecting tabs, themes, search, panels, first visits,
selection and history, inspection, sheets, keyboard and touch input, and layout in three themes at 1× and 2× text. Each
assertion prints `PASS` or `FAIL`; JavaScript exceptions and console errors also fail the run. Output images are
disposable.

Allow about eight minutes for a full run. Run this suite, desk-check and guide-check one at a time, so renderer
contention cannot affect the results.

`settled.js` replaces a fixed start delay. It waits for `__spm1`, a completed model draw, `document.fonts.ready`, and
two consecutive unchanged animation-frame intervals for the strip, viewport, view tools, title block and caption.
Finite animations on those elements must also finish. A 30-second timeout fails explicitly. Layout state changes use
the same wait before measuring controls.

Every layout also inspects the longest part name from `parts.js` (currently “Inner PF coils (PF1, PF2)”). It checks
fit, overlap and pointer hit testing, including controls reached through the strip's own scroll.

| Scenarios | What they check |
| --- | --- |
| `study-arrival` | Study opens with the assembly index and Overview together; Overview links to the viewport example and keeps the plan view. |
| `study-selection-history` | Selecting names and counts the part in the index and updates its record; Hide offers Restore; Inspect, Done, Clear and browser Back restore the part, the assembly and the panels. |
| `part-address` | A shared part link opens its record and inspection tools. |
| `explore` | Explode and Spread, Cutaway, Copy link, Find a part. |
| `keyboard` | The keyboard tree selects in place; `I` inspects; Done and Clear return focus. |
| `piece-figures-and-step` | Sourced headline figures follow the piece in view (front, left and back viewports, ports, coils); Resume step, Esc and Show me restore a step; Esc steps back one level at a time. |
| `phone-touch`, `phone-sheets` | At 390 × 844 with touch: the full-width index, selecting hardware, the record and diagram, the sheet drawer peeking and expanded, and every header button hit-tested. |
| `themes`, `title` | The theme menu offers exactly Colour, Greyscale and Blueprint and works in each, Controls names no Hologram, and Blueprint's title block. |
| `layout-…` | 961 × 640, 1024 × 768, 1280 × 660, 1280 × 800, 1366 × 700 and 1440 × 900 in all three themes at both text sizes: the view strip sits at the view's top left (at least 4 px inside Blueprint's inner frame), clear of the triad, title block and step caption; Views opens downward and every choice takes pointer input; no turntable control on the desktop strip. |
| `hologram-gone-saved`, `hologram-gone-system` | The Hologram is removed (last in commit `bc66486`): on a system set to dark, with a saved Hologram choice or none, the page opens in Colour and saves Colour again; the menu has no Hologram; nothing animates the page root and no plasma textures are baked; old `#theme=dark` links, alone or with a part, open Colour, and `#theme=night` still opens Blueprint. |
| Controls (in `learn.js`) | The keyboard reference, the PDF link, text size and Sources. |
