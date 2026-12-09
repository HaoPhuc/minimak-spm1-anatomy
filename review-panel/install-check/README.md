# Install checks

Scenarios for [`../shot.mjs`](../shot.mjs) that check **Install**, the reference sheets for each vacuum joint
([`joints.js`](../../joints.js)). Each prints a line per thing checked, `PASS` or `FAIL`. From the repository's root:

```bash
node review-panel/shot.mjs . review-panel/install-check/checks.json <temporary-output-folder>
```

It runs 111 checks in about a minute, and saves two PDFs and three screenshots in the output folder. Any console error
fails its scenario.

| Scenario | What it does | It passes when |
| --- | --- | --- |
| `install-data` | Checks `joints.js` against the drawn model and the parts' sheets, and adds up kits ([`data.js`](data.js)). | 21 joints with unique IDs and two ends; every piece, drawn sub-part and sheet row named exists; each drawn sub-part is counted once (the shares of "3 DN40 gaskets" add up to 3). The right–back joint, drawn as three pieces, rolls up to 1 gasket, 20 bolts and 20 nuts, with Ø8.4 mm from S9, M8 or 5/16-24 as a standard reference and M8 × 55 mm derived. The front port's reducer joint matches the left viewport's direct joint, and the reducer to its DN63CF viewport is a second joint with 8 bolts into tapped holes and no nuts. A KF joint takes a centring ring and a clamp, no copper. The probe's kit counts under Options. |
| `install-screen` | Uses Install with clicks and links ([`screen.js`](screen.js)). | It opens on the kit with focus on its heading, the tree, view and inspector aside; the kit keeps fitted, single-use, options and spares apart, with confirmed stock awaiting owner data; ticking one joint gives its kit alone; a sheet names both ends, spells out its evidence and lists four fields awaiting owner data; the CSV keeps units, sizes, evidence, *Reference only* and *Awaiting owner data* on every line and is saved as UTF-8 with a byte-order mark; links, Back, **Show in the 3D view**, **Study** and a part link all work, and the view's letter keys do nothing in Install. |
| `install-keyboard` | Tab, Enter, Space and Esc from the keyboard ([`keyboard.js`](keyboard.js)). | Tab from the heading reaches **Print** with a focus ring; Enter on a joint opens its sheet with focus on its title; Space on its checkbox takes it out of the kit; Esc leaves Install open. |
| `install-portrait-820`, `install-landscape-1024`, `install-text-200` | Install at 820 × 1180, at 1024 × 768 in Blueprint, and at 640 × 400 with a device pixel ratio of 2, as a 1280 × 800 window at 200% text, in Greyscale ([`layout.js`](layout.js)). | Nothing scrolls sideways; the controls lie inside the window and are at least 24 px tall; tables fit or scroll in their own box; the list is beside the sheet in landscape and above it otherwise. |
| `install-print-a4`, `install-print-letter` | Print media at A4's and Letter's printable width, then a PDF ([`print.js`](print.js)). | Only the print pack prints, black on white: the kit, then a sheet per selected joint, each from a new page, each with its status, revision and date, no buttons, *Awaiting owner data* for every kit line and gap, no table wider than the page and table headings that repeat. All 21 joints come to 23 A4 pages; four joints to 5 Letter pages. |

The `media` and `pdf` steps are in [`../shot.mjs`](../shot.mjs). `out/` is not committed.
