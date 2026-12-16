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

// ---- Review fixes ----
A.handTest();
await settled();
A.select(null);
feed([], 2);
// The view has turned and zoomed since: find the pump again.
pumpPoint = null;
{
  const r = R($('stage'));
  for (let fy = 0.1; fy < 0.95 && !pumpPoint; fy += 0.02) {
    for (let fx = 0.15; fx < 0.95; fx += 0.02) {
      const hit = A.pickAt(r.left + fx * r.width, r.top + fy * r.height);
      // Not under the hand mode's own buttons or preview, which the ring would point at instead.
      const over = document.elementFromPoint(r.left + fx * r.width, r.top + fy * r.height);
      if (hit && hit.part === 'pump' && !over?.closest('.hand-targets, .hand-exit, .hand-preview')) { pumpPoint = [fx, fy]; break; }
    }
  }
}
ok('the pump is still in view for the review checks', !!pumpPoint);

// After a two-hand zoom, the hand still pinched must open before it can click.
feed([handAt(pumpPoint[0] - 0.05, pumpPoint[1], 'point', true), handAt(pumpPoint[0] + 0.05, pumpPoint[1], 'point', true)], 4);
feed([handAt(pumpPoint[0] - 0.08, pumpPoint[1], 'point', true), handAt(pumpPoint[0] + 0.08, pumpPoint[1], 'point', true)], 4);
feed([handAt(pumpPoint[0] - 0.08, pumpPoint[1], 'point', true)], 30);
feed([handAt(pumpPoint[0] - 0.08, pumpPoint[1])], 3);
ok('releasing the last hand of a zoom selects nothing', !A.state.select && !A.iso.part, String(A.state.select));
feed([], 2);

// Closing the thumb to pinch does not move the ring off the part pointed at.
feed([handAt(pumpPoint[0], pumpPoint[1])], 8);
const ringBefore = { ...A.hand.tracker.cursor };
feed([handAt(pumpPoint[0], pumpPoint[1], 'point', true)], 4);
const ringAfter = A.hand.tracker.cursor;
ok('starting a pinch keeps the ring still', Math.hypot(ringAfter.x - ringBefore.x, ringAfter.y - ringBefore.y) < 0.003);
feed([handAt(pumpPoint[0], pumpPoint[1])], 3);
A.select(null);
feed([], 2);

// A hand that enters as a fist and opens to point glides; it does not jump.
feed([handAt(0.5, 0.5, 'fist')], 5);
const fistRing = { ...A.hand.tracker.cursor };
feed([handAt(0.5, 0.5)], 1);
const openRing = A.hand.tracker.cursor;
ok('opening a fist to point does not jump the ring', Math.hypot(openRing.x - fistRing.x, openRing.y - fistRing.y) < 0.03);
feed([], 2);

// A frame with a broken point is skipped and leaves the ring usable.
feed([handAt(0.5, 0.5)], 3);
feed([Array.from({ length: 21 }, () => ({ x: NaN, y: NaN }))], 1);
feed([handAt(0.5, 0.5)], 3);
ok('a broken frame does not break the ring', Number.isFinite(A.hand.tracker.cursor.x) && !$('handCursor').hidden);
feed([], 2);

// The part card is written only when its part changes, not on every frame.
feed([handAt(pumpPoint[0], pumpPoint[1])], 4);
let writes = 0;
const watch = new MutationObserver((list) => { writes += list.length; });
watch.observe($('handCard'), { subtree: true, childList: true, characterData: true, attributes: true });
feed([handAt(pumpPoint[0], pumpPoint[1])], 30);
await sleep(30);
watch.disconnect();
ok('a still ring does not rewrite the part card', writes === 0, String(writes));

// Voice: "this" is the part under the ring.
A.voice.speak = false;
const asked = A.voiceCommand('What does this do?');
ok('"what does this do?" answers for the part under the ring', asked.answer && asked.answer.partId === 'pump', `under the ring: ${A.hand.hoverPart}; answered: ${asked.answer && asked.answer.partId}`);
A.voiceCommand('close');
A.select(null);
feed([], 2);

// F and / do not bring the study UI back in hand mode.
key('f', document.body);
key('/', document.body);
await settled();
ok('F and / keep the study UI folded in hand mode', !A.panels.top && !A.panels.insp && A.hand.on);

// Esc steps back like the open palm, and leaves hand mode only when nothing is left.
A.select('pump');
key('Escape', document.body);
ok('Esc first clears the selection in hand mode', !A.state.select && A.hand.on);
key('Escape', document.body);
ok('Esc then leaves hand mode', !A.hand.on);

// Calibration: pinching the four rings maps each ring back onto itself.
A.handTest();
await settled();
$('bHandCalibrate').click();
for (const [fx, fy] of [[0.06, 0.08], [0.94, 0.08], [0.94, 0.92], [0.06, 0.92]]) {
  feed([handAt(fx, fy)], 6);
  feed([handAt(fx, fy, 'point', true)], 3);
  feed([handAt(fx, fy)], 3);
}
feed([handAt(0.06, 0.08)], 25);
const calRing = A.hand.tracker.cursor;
ok('after calibrating, pointing at a ring lands on it', Math.abs(calRing.x - 0.06) < 0.01 && Math.abs(calRing.y - 0.08) < 0.01, `${calRing.x.toFixed(3)},${calRing.y.toFixed(3)}`);
localStorage.removeItem('spm1-hand-cal');
A.handStop();
await settled();

// One camera at a time: a second Start while the first is opening opens nothing, and Exit stops it.
const streams = [];
const realGetUserMedia = navigator.mediaDevices.getUserMedia;
navigator.mediaDevices.getUserMedia = async () => {
  await sleep(300);
  const c = document.createElement('canvas');
  c.width = 64; c.height = 48; c.getContext('2d').fillRect(0, 0, 8, 8);
  const stream = c.captureStream(5);
  streams.push(stream);
  return stream;
};
A.hand.landmarker = { detectForVideo: () => ({ landmarks: [] }) };
localStorage.setItem('spm1-hand-profile', 'monitor');
$('bHand').click();
await sleep(30);
$('bHandSetup').click();
$('bHandStart').click();
await sleep(1200);
ok('a second Start opens no second camera', streams.length === 1, String(streams.length));
A.handStop();
await sleep(100);
ok('exit stops every camera track', streams.every((st) => st.getTracks().every((tr) => tr.readyState === 'ended')));
// Exit while the camera is still opening: the late camera stops itself.
$('bHand').click();
await sleep(30);
A.handStop();
await sleep(600);
ok('a camera that opens after exit stops itself', streams.length === 2 && streams[1].getTracks().every((tr) => tr.readyState === 'ended'));
navigator.mediaDevices.getUserMedia = realGetUserMedia;
localStorage.removeItem('spm1-hand-profile');

return finish();
