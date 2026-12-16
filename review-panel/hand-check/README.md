# Hand checks

Scenarios for [`../shot.mjs`](../shot.mjs), run in headless Chrome; each prints a line per thing
checked, `PASS` or `FAIL`. From the repository's root:

```bash
node review-panel/shot.mjs . review-panel/hand-check/checks.json review-panel/hand-check/out
```

MediaPipe needs a real camera, so the checks feed synthetic landmark fixtures through
`__spm1.handLandmarks`, the same entry point the camera loop uses, and assert what the page does:
hand mode folds the study UI away, pointing names the pump, pinch selects, pinch again inspects,
pinch-drag orbits, a one-frame false pinch clicks nothing, an open palm steps back, pinching the
Explode edge target explodes, two pinching hands zoom, a lost hand hides the cursor, and exit
restores the study UI. Then the fixes from an adversarial review: releasing the last hand of a zoom
clicks nothing, starting a pinch and opening a fist do not move the ring, a broken frame is
skipped, a still ring does not rewrite the part card, "what does this do?" means the part under
the ring, F and / keep the study UI folded, Esc steps back before it leaves hand mode, a
calibrated ring lands on its ring, and only one camera opens and every camera stops on exit.
Desktop and phone, 31 checks each including the no-console-errors line.
`out/` is not committed.
