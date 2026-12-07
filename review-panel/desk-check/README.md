# Run overview checks

This folder kept its old name, `desk-check`, from the simulated control desk that phase 1 removed. It now checks what
replaced it: **How a run works** and the old desk links. Scenarios for [`../shot.mjs`](../shot.mjs), run in headless
Chrome; each prints a line per thing checked, `PASS` or `FAIL`. From the repository's root:

```bash
node review-panel/shot.mjs . review-panel/desk-check/checks.json <temporary-output-folder>
```

It runs 28 checks in under a minute. Any console error fails its scenario.

| Scenario | What it does | It passes when |
| --- | --- | --- |
| `desk-check-desktop` | Opens an old `#desk=1` link, then uses the run cards' part pictures, inspects, and goes Back twice. | The link opens the run overview with focus on it; all four steps cite sources and link to parts; the desk is gone; a picture selects its part; Back restores the part, then the run overview. |
| `desk-check-reduced` | The same with `prefers-reduced-motion: reduce`. | As above, with no animation. |
| `desk-check-phone` | The same at 390 × 844 with touch. | As above, from the inspector under the view. |

`out/` is not committed.
