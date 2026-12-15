# Viewport example checks

This folder kept its old name, `guide-check`, from the guided analysis that phase 1 removed. It now checks the short
worked example that replaced it: the **Viewport example** in the components list. Scenarios for [`../shot.mjs`](../shot.mjs),
run in headless Chrome; each prints a line per thing checked, `PASS` or `FAIL`. From the repository's root:

```bash
node review-panel/shot.mjs . review-panel/guide-check/checks.json <temporary-output-folder>
```

It runs 61 checks in a few minutes. Any console error fails its scenario.

| Scenario | What it does | It passes when |
| --- | --- | --- |
| `guide-check-desktop` | Opens the example from the components list, locates the 16 bolts, follows the S9 tag on the hole row and comes back; reads the flange, follows the camera connection, and uses Back; inspects with the panel folded. | The left viewport's bolt sheet opens; the hole row gives 8.4 mm with S9; the thread is a *Standard reference* and the length *Derived*; S9 takes focus and its back link returns to the same row, piece and sheet; there is one part record and no guide overlay; history returns to the overview; the folded panel preference is kept. |
| `guide-check-reduced` | The same with `prefers-reduced-motion: reduce`. | As above, and the restored piece is at its view at once. |
| `guide-check-phone` | The same at 390 × 844 with touch. | As above; Take apart is under ⋯; the expanded drawer holds the flange sheet. |

`out/` is not committed.
