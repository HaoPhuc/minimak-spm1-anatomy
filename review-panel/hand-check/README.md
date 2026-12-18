# Hand checks

Scenarios for [`../shot.mjs`](../shot.mjs), run in headless Chrome; each prints a line per thing
checked, `PASS` or `FAIL`. From the repository's root:

```bash
node review-panel/shot.mjs . review-panel/hand-check/checks.json review-panel/hand-check/out
```

The checks feed synthetic landmarks through `__spm1.handLandmarks`, the same entry point
the camera loop uses. They cover pointing and holding to select, pinching to inspect or
press a button, turning with an apple grip, panning with a fist, releasing with an open
palm, zooming with two apple grips, switching to two fists to pan, relaxed pointing,
voice control and restoring the study view.

Pointing checks replay noisy holds, small adjustments, sweeps and stops at 24, 30 and
60 frames per second. They measure frame-to-frame cursor movement in a 1440 × 900
reference view. These are simulated inputs, so they do not measure webcam accuracy.

Pinch checks cover finger curl during closure, brief occlusion, noisy depth,
one click per hold, actual ring position and switching to a fist without a click.

The scenarios also check finger depth, wide and uneven grips, fast movement, recovery
from brief interruptions without another hold, personal calibration, false triggers, tracking loss, wrapped status text
and mirrored fingertip placement on 4:3, widescreen and portrait feeds. A simulated
camera exercises irregular frame timing, duplicate frames, stalls and cancellation.
They run without webcam access. Try the poses on a live camera to evaluate recognition
under your own lighting and at your normal distance from the screen.
`out/` is not committed.

For live testing, `window.__spm1.hand.stats` holds counters for the current or most
recent hand session. Compare callback gaps above 100 ms and stalls at 200 ms with
detection time, transitions to zero hands, unclear poses and pauses during a drag.
A transition to zero hands also counts deliberately lowering the hand. The counters
reset on entering hand mode and contain no images or landmark coordinates.
