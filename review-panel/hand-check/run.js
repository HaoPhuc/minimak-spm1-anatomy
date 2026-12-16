// Hand gestures, driven through the same entry point the camera uses.
// MediaPipe needs a real camera, so the checks feed synthetic landmark
// fixtures in and assert what the page does with them.
// Hand mode is for a laptop or a big screen; a phone's top bar leaves it out so the title keeps its room.
ok(innerWidth > 640 ? 'hand button is on the top bar' : 'hand button stays off a phone\'s top bar', innerWidth > 640 ? shown($('bHand')) && !!$('bHand').closest('.top') : !shown($('bHand')));
ok('hand layer starts hidden', $('handLayer').hidden);

// A synthetic hand: wrist below, fingers up or folded, thumb near the index
// fingertip for a pinch. (fx, fy) is where the cursor should land, as a
// fraction of the view; the monitor profile's active area maps it back to
// mirrored image coordinates.
function handAt(fx, fy, pose = 'point', pinch = false) {
  const rawX = 0.12 + fx * 0.76, rawY = 0.09 + fy * 0.82;
  const cx = 1 - rawX + 0.045, cy = rawY + 0.12;
  const lm = Array.from({ length: 21 }, () => ({ x: cx, y: cy }));
  lm[0] = { x: cx, y: cy + 0.18 };
  const fingers = { index: [5, 8, -0.045], middle: [9, 12, -0.015], ring: [13, 16, 0.015], pinky: [17, 20, 0.045] };
  const extended = { point: ['index'], vee: ['index', 'middle'], open: ['index', 'middle', 'ring', 'pinky'], fist: [] }[pose] || ['index'];
  for (const [name, [mcp, tip, off]] of Object.entries(fingers)) {
    lm[mcp] = { x: cx + off, y: cy + 0.02 };
    lm[tip] = extended.includes(name) ? { x: cx + off, y: cy - 0.12 } : { x: cx + off, y: cy + 0.08 };
  }
  lm[4] = pinch ? { x: lm[8].x + 0.01, y: lm[8].y + 0.01 } : { x: cx - 0.09, y: cy + 0.02 };
  return lm;
}
let clock = 1000;
const feed = (hands, frames = 1) => {
  let events = [];
  for (let i = 0; i < frames; i++) events = A.handLandmarks(hands, clock += 33);
  return events;
};
const pinchAt = (fx, fy) => {
  feed([handAt(fx, fy)], 3);
  feed([handAt(fx, fy, 'point', true)], 3);
  feed([handAt(fx, fy)], 2);
};

A.handTest();
await settled();
ok('hand mode folds the study UI away', !$('handLayer').hidden && document.body.classList.contains('hand-mode'));
ok('edge targets are shown', shown($('handTargets')) && $('handTargets').children.length >= 4);

// Find a point on the pump to point at.
const stageRect = R($('stage'));
const box = A.screenBoxOf(A.boxOfPart('pump'));
let pumpPoint = null;
for (let fy = 0.1; fy < 0.95 && !pumpPoint; fy += 0.02) {
  for (let fx = 0.15; fx < 0.95; fx += 0.02) {
    const hit = A.pickAt(stageRect.left + fx * stageRect.width, stageRect.top + fy * stageRect.height);
    if (hit && hit.part === 'pump') { pumpPoint = [fx, fy]; break; }
  }
}
ok('a point on the pump exists in the view', !!pumpPoint, JSON.stringify(box));

feed([handAt(pumpPoint[0], pumpPoint[1])], 4);
ok('pointing names the pump', $('handLabel').textContent.includes('pump'), $('handLabel').textContent);

pinchAt(pumpPoint[0], pumpPoint[1]);
ok('pinch selects the pump', A.state.select === 'pump' && !A.iso.part);

pinchAt(pumpPoint[0], pumpPoint[1]);
await settled();
ok('pinching the selected part inspects it', A.iso.part === 'pump');

// Pinch-drag turns the machine.
const azBefore = A.goal.az;
feed([handAt(0.5, 0.5, 'point', true)], 3);
for (let i = 1; i <= 6; i++) feed([handAt(0.5 + i * 0.04, 0.5, 'point', true)]);
feed([handAt(0.74, 0.5)], 2);
ok('pinch-drag orbits', Math.abs(A.goal.az - azBefore) > 2, `${azBefore} -> ${A.goal.az}`);

// A one-frame pinch is a false pinch and clicks nothing.
feed([handAt(pumpPoint[0], pumpPoint[1], 'point', true)], 1);
feed([handAt(pumpPoint[0], pumpPoint[1])], 2);
ok('a false pinch changes nothing', A.iso.part === 'pump');

// Open palm held still steps back out of inspection. It opens where the hand already is: moving
// an open palm sideways on the way would be a swipe to the next piece instead.
// Like Esc, each raise steps back one level: the piece, then the part.
feed([handAt(pumpPoint[0], pumpPoint[1], 'open')], 30);
feed([], 2);
feed([handAt(pumpPoint[0], pumpPoint[1], 'open')], 40);
await settled();
ok('open palm steps back', !A.iso.part);
// The edge targets follow the next camera frame, as they do with a live hand.
feed([handAt(0.5, 0.5)], 1);

// Pinch the Explode edge target.
const explodeBtn = $('handTargets').querySelector('[data-hand-target="explode"]');
const er = R(explodeBtn);
pinchAt((er.left + er.width / 2 - stageRect.left) / stageRect.width,
        (er.top + er.height / 2 - stageRect.top) / stageRect.height);
ok('pinching the Explode target explodes', A.state.explode);

// Two pinching hands zoom.
const zoomBefore = A.goal.zoom;
feed([handAt(0.42, 0.5, 'point', true), handAt(0.58, 0.5, 'point', true)], 2);
feed([handAt(0.36, 0.5, 'point', true), handAt(0.64, 0.5, 'point', true)], 3);
ok('two hands zoom', A.goal.zoom > zoomBefore, `${zoomBefore} -> ${A.goal.zoom}`);

// A held V sign toggles voice control without the keyboard.
feed([handAt(0.5, 0.5, 'vee')], 30);
ok('V sign opens voice control', !$('voiceBar').hidden);
A.voiceCommand('close');

// Losing the hand hides the cursor and clicks nothing.
feed([], 2);
ok('lost hand hides the cursor', $('handCursor').hidden);

A.handStop();
await settled();
ok('exit restores the study UI', $('handLayer').hidden && !document.body.classList.contains('hand-mode'));

return finish();
