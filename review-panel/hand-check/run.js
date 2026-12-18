// Hand gestures, driven through the same entry point the camera uses.
// MediaPipe needs a real camera, so the checks feed synthetic landmark
// fixtures in and assert what the page does with them.
// Hand mode is for a laptop or a big screen; a phone's top bar leaves it out so the title keeps its room.
ok(innerWidth > 640 ? 'hand button is on the top bar' : 'hand button stays off a phone\'s top bar', innerWidth > 640 ? shown($('bHand')) && !!$('bHand').closest('.top') : !shown($('bHand')));
ok('hand layer starts hidden', $('handLayer').hidden);

// Synthetic hands with four joints per finger, curling towards the camera.
// Point and pinch are placed by fingertip. A grip is placed by palm centre.
function handAt(fx, fy, pose = 'point', bends = {}) {
  const x = 1 - (0.12 + fx * 0.76), y = 0.09 + fy * 0.82;
  const tip = pose === 'point' || pose === 'pinch';
  const cx = x + (tip ? 0.06 : 0), cy = y + (tip ? 0.17 : -0.08);
  const lm = Array.from({ length: 21 }, () => ({ x: cx, y: cy, z: 0 }));
  lm[0].y += 0.16;
  const angles = { open: [0,0,0], claw: [44,54,30], fist: [85,100,55],
    broad: [27,33,20], wide: [22,27,14], soft: [19,19,10],
    looseFist: [58,75,35], relaxedFist: [48,70,34], palm: [9,26,10] };
  for (let i = 0; i < 4; i++) {
    const m = 5 + i * 4;
    lm[m].x += (i - 1.5) * 0.04;
    const straight = (i === 0 && tip) || (pose === 'vee' && i < 2);
    // Two straight fingers and two cupped ones have no curved majority.
    const mixed = pose === 'uncertain' && (i === 1 || i === 2 ? angles.claw : angles.open);
    const joints = bends[i] || mixed || angles[pose] || (straight ? angles.open : angles.fist);
    let angle = 0;
    for (let j = 0; j < 3; j++) {
      angle += joints[j] * Math.PI / 180;
      const len = [0.075,0.055,0.04][j], prev = lm[m+j];
      lm[m+j+1] = { x: prev.x, y: prev.y - len * Math.cos(angle), z: prev.z - len * Math.sin(angle) * 0.75 };
    }
  }
  lm[4] = pose === 'pinch' ? { ...lm[8], x: lm[8].x + 0.01 } : { x: cx - 0.12, y: cy + 0.03, z: -0.03 };
  return lm;
}
let clock = 1000;
const feed = (hands, frames = 1) => {
  let events = [];
  for (let i = 0; i < frames; i++) events = A.handLandmarks(hands, clock += 33);
  return events;
};
const poseAt = (pose, x = 0.5, y = 0.5, frames = 1) => feed([handAt(x, y, pose)], frames);
const pinchAt = (x, y) => {
  poseAt('point', x, y, 4);
  poseAt('pinch', x, y, 4);
};

A.handTest();
await settled();
ok('hand mode folds the study UI away', !$('handLayer').hidden && document.body.classList.contains('hand-mode'));
ok('edge targets are shown', shown($('handTargets')) && $('handTargets').children.length >= 4);

// Projected fingers can look straight when the grip is curved towards the
// lens. MediaPipe supplies metric 3D joints separately from image locations.
const H = window.SPM1_HAND;
const world = handAt(.5, .5, 'claw').map(p => ({ x: p.x, y: p.y * .75, z: p.z }));
const projected = handAt(.5, .5, 'open');
ok('depth distinguishes a foreshortened claw from a palm',
  H.readHand(projected, world).gesture === 'claw' && H.readHand(projected).gesture === 'open');
const tracker = H.createTracker();
for (let t = 0; t <= 300; t += 33) tracker.push([projected], t, [world]);
ok('a stale camera gap disarms motion',
  !tracker.push([handAt(.65, .5, 'claw')], 650, [world]).some(e => e.type === 'orbit'));
const mixed = tracker.push([projected, handAt(.35,.5,'fist')], 683);
ok('mixed two-hand poses pause control', mixed.length === 1 && mixed[0].gesture === 'hand');

// Camera cadence and display refresh are independent. Simulate fast, jittery
// delivery, a repeated frame, a stall and an already queued callback on exit.
{
  let callback, detected = 0, stalled = 0, cancelled = false;
  const camera = {
    readyState: 2,
    requestVideoFrameCallback(fn) { callback = fn; return 42; },
    cancelVideoFrameCallback(id) { cancelled = id === 42; },
  };
  const stop = A.observeHandFrames(camera, () => detected++, () => stalled++);
  for (const ms of [0,16,33,33,50,82,99]) callback(ms, {mediaTime: ms / 1000});
  ok('all distinct video frames run exactly once', detected === 6);
  await sleep(230);
  ok('a stalled camera releases without a new frame', stalled === 1);
  stop();
  callback(340, {mediaTime: .34});
  ok('exit cancels pending frame work', cancelled && detected === 6);
}
{
  const moving = H.createTracker();
  const step = (ms, x, pose = 'claw', bends = {}) =>
    moving.push([handAt(x, .5, pose, bends)], ms, [], 4/3);
  const turns = events => events.some(e => e.type === 'orbit');
  for (let t = 0; t <= 240; t += 30) step(t, .2, 'claw', {3:[85,100,55]});
  ok('an apple grip works with a tightly bent pinky', turns(step(270, .25, 'claw', {3:[85,100,55]})));
  const fast = step(336, .56);
  ok('fast movement across a third of the screen stays armed',
    fast.some(e => e.type === 'orbit' && e.dx > .29 && e.dx < .33));
  ok('one uncertain frame pauses the grip', !turns(step(369, .60, 'uncertain')));
  ok('recovery uses a fresh anchor without jumping', !turns(step(402, .67)) && turns(step(435, .73)));
  ok('a clear palm immediately disarms even during fast motion',
    !turns(step(468, .56, 'open')) && !turns(step(501, .48)) && !turns(step(534, .43)));
  for (let t = 567; t <= 800; t += 33) step(t, .43);
  ok('a large tracking jump cannot whip the model around', !turns(step(831, .95)) && !turns(step(864, .85)));
  const bentPinky = handAt(.5, .5, 'open', {3:[85,100,55]});
  ok('one bent finger cannot start an apple grip', H.readHand(bentPinky, null, 4/3).gesture !== 'claw');

  // The old grey area (27/33/20 degrees) and a still wider grip are
  // intentional grips. Use the same hand geometry at multiple locations.
  moving.reset();
  for (let t = 0; t <= 240; t += 30) step(t, .2, 'wide');
  ok('a wide apple grip starts rotation', turns(step(270, .25, 'wide')));
  ok('the previous borderline shape stays in rotation', turns(step(300, .28, 'broad')));
  const relaxed = Array.from({length: 35}, (_, i) => step(330 + 30*i, .30 + .012*i, 'soft'));
  ok('a softer grip sustains a turn for over a second without rearming',
    relaxed.every(ev => turns(ev) && ev[0].ready && ev[0].gesture === 'claw'));
  for (let t = 1380; t <= 1500; t += 30) step(t, .70 - (t-1380)*.002, 'uncertain');
  ok('a short ambiguous patch resumes without replaying motion',
    !turns(step(1530, .36, 'wide')) && turns(step(1560, .32, 'wide')));
  ok('full release resets the wide grip', step(1590, .58, 'open')[0].gesture === 'open'
    && !turns(step(1620, .52, 'soft')) && !turns(step(1650, .46, 'wide')));
  const flat = handAt(.5, .5, 'open');
  for (let i = 0; i < 4; i++) {
    const m = 5 + 4*i, a = (i - 1.5) * .34;
    for (let k = 1; k <= 3; k++) {
      const d = flat[m].y - flat[m+k].y;
      flat[m+k].x += Math.sin(a) * d * .75;
      flat[m+k].y = flat[m].y - Math.cos(a) * d;
    }
  }
  ok('spreading straight fingers still releases', H.readHand(flat, null, 4/3).gesture === 'open');
  moving.reset();
  for (let t = 0; t <= 240; t += 30) step(t, .35, 'wide');
  const gap = moving.push([], 270);
  const back = step(360, .44, 'wide');
  ok('a missing frame pauses and resumes nearby without the hold prompt',
    gap[0].type === 'lost' && back[0].ready && !turns(back) && turns(step(390, .5, 'wide')));
  const misread = step(420, .51, 'fist');
  ok('a fleeting fist cannot switch or restart an active turn',
    misread[0].pausedDrag && !turns(step(450, .54, 'wide')) && turns(step(480, .57, 'wide')));
  moving.push([], 510);
  ok('a longer loss requires another hold', !step(675, .58, 'wide').find(e => e.type === 'hover').ready);
}
{
  const drag = H.createTracker();
  const step = (ms, x, pose, bends) => drag.push([handAt(x, .5, pose, bends)], ms, [], 4/3);
  const pans = events => events.some(e => e.type === 'pan');
  const moves = events => events.some(e => ['pan','orbit','zoom'].includes(e.type));
  const noisyPalm = {3: [44,54,30]};
  for (let t = 0; t <= 240; t += 30) step(t, .35, 'wide');
  const released = step(270, .44, 'palm', noisyPalm);
  ok('three extended fingers immediately override a held wide grip',
    released[0].gesture === 'open' && !moves(released) && !moves(step(300, .5, 'wide')));
  const hiddenPinky = {3: [44,54,30]};
  for (let t = 330; t <= 570; t += 30) step(t, .35, 'looseFist', hiddenPinky);
  ok('a less tightly closed fist with one noisy finger starts a pan',
    pans(step(600, .4, 'looseFist', hiddenPinky)));
  const held = Array.from({length: 24}, (_,i) => step(630 + 30*i, .42 + i*.012, 'relaxedFist'));
  ok('a softer fist sustains pan without switching to orbit', held.every(ev => pans(ev) && ev[0].gesture === 'fist'));
  ok('ambiguous fist movement pauses without drift',
    !moves(step(1350, .66, 'uncertain')) && !moves(step(1380, .61, 'uncertain')));
  ok('pan resumes nearby with no catch-up jump',
    !moves(step(1410, .54, 'fist')) && pans(step(1440, .48, 'fist')));
  drag.push([],1470);
  ok('brief fist tracking loss also keeps the hold, not the motion',
    !moves(step(1530, .44, 'fist')) && pans(step(1560, .4, 'fist')));
  const stop = step(1590, .32, 'palm', noisyPalm);
  ok('an open palm immediately stops pan and cancels recovery',
    stop[0].gesture === 'open' && !moves(stop) && !moves(step(1620, .26, 'fist')));
  const pair = (t, l, r, a = 'wide', b = 'claw') =>
    drag.push([handAt(l,.5,a), handAt(r,.5,b)], t, [], 4/3);
  const zooms = (events, dir) => events.some(e => e.type === 'zoom' && (e.factor-1)*dir > 0);
  drag.reset();
  ok('one frame of two grips cannot zoom', !moves(pair(0, .35, .65)));
  pair(30,.34,.66);
  ok('spreading during zoom confirmation counts', zooms(pair(60,.32,.68), 1));
  ok('reversing hand order and bringing grips together zooms out', zooms(pair(90,.65,.35,'claw','soft'), -1));
  ok('opening either hand stops zoom immediately', !moves(pair(120,.2,.8,'palm'))
    && !moves(pair(150,.3,.7,'claw','open')));
  pair(180,.2,.8);
  ok('returning grips at a different distance do not cause a zoom jump', !moves(pair(240,.2,.8)));
  ok('a single remaining grip cannot immediately rotate', !moves(step(270,.4,'claw')) && !moves(step(330,.55,'claw')));
  const fists = (t,l,r) => pair(t,l,r,'fist','fist');
  ok('two fists changing distance alone never zoom or pan', !moves(fists(360,.3,.7)) && !moves(fists(426,.1,.9)));
  const shift = fists(459,.95,.15);
  ok('two fists pan by their midpoint even if detection order flips',
    shift.length === 2 && shift[1].type === 'pan' && Math.abs(shift[1].dx - .05) < .001);
  ok('a mixed pair pauses and either palm releases the pan',
    !moves(pair(492,.19,.83,'fist','wide')) && pair(525,.22,.85,'open','fist')[0].released);
  pair(558,.2,.6);
  ok('zoom can switch straight to pan without a jump', zooms(pair(624,.17,.63),1)
    && !moves(fists(657,.24,.68)) && pans(fists(723,.28,.72)));
  ok('returning to zoom resets the distance reference', !moves(pair(756,.12,.87)) && !moves(pair(822,.12,.87)));
}
{
  for (const pose of ['claw','fist']) {
    const active = H.createTracker();
    const step = (ms, x) => active.push([handAt(x,.5,pose)],ms,[],4/3);
    for (let t = 0; t <= 240; t += 30) step(t, .12);
    step(270,.32);
    const sweep = step(300,.75);
    const action = pose === 'claw' ? 'orbit' : 'pan';
    ok('fast continuous ' + action + ' stays active across a large step',
      sweep[0].ready && sweep.some(e => e.type === action && e.dx > .4)
      && step(330,.82).some(e => e.type === action));
  }
  const pointer = H.createTracker();
  const loose = [44,54,30], soft = [32,40,22];
  const point = (ms, x, bend) => pointer.push([handAt(x,.5,'point',{1:bend,2:bend,3:bend})],ms,[],4/3)[0];
  ok('a relaxed point does not require three tightly folded fingers', point(0,.5,loose).gesture === 'point');
  ok('briefly relaxing the other fingers keeps the pointer visible', point(33,.5,soft).gesture === 'point');
  const shake = Array.from({length: 12}, (_,i) => point(66+i*33,.5+(i%2 ? .01 : -.01),loose));
  ok('fingertip tremor is damped while aiming', shake.every(ev => Math.abs(ev.x - .5) < .005));
  ok('a deliberate pointing sweep follows immediately', point(462,.75,loose).x > .74);
  ok('a V sign remains distinct from pointing', pointer.push([handAt(.75,.5,'vee')],495,[],4/3)[0].gesture === 'vee');
  const pressedTwo = handAt(.5, .5, 'vee');
  pressedTwo[8].x = pressedTwo[12].x - 0.01;
  ok('two pressed-together fingers do not trigger V sign', H.readHand(pressedTwo, null, 4/3).gesture !== 'vee');
  ok('tendon-coupled ring finger still triggers V sign', H.readHand(handAt(.5, .5, 'vee', { 2: [50, 62, 32] }), null, 4/3).gesture === 'vee');
  const edgePalm = handAt(.5, .5, 'palm');
  for (let i = 0; i < 21; i++) edgePalm[i].x = edgePalm[0].x;
  ok('edge-on open palm still releases without NaN depth', H.readHand(edgePalm, null, 4/3).gesture === 'open');
  const slowFeed = H.createTracker();
  const slowRes = Array.from({ length: 6 }, (_, i) => slowFeed.push([handAt(.3 + i * .05, .5, 'claw')], i * 195, [], 4/3));
  ok('5 fps camera sustains orbit without resetting every frame', slowRes.some(ev => ev.some(e => e.type === 'orbit')));
  const bystander = H.createTracker();
  const sameSide = bystander.push([handAt(.5, .5, 'claw'), handAt(.2, .5, 'claw')], 100, [], 4/3, ['Right', 'Right']);
  ok('same-handedness second hand is ignored as a bystander', !sameSide[0].pair && sameSide[0].gesture === 'claw');
  ok('a wide grip with one straighter finger is not a point',
    H.readHand(handAt(.5,.5,'claw',{0:[22,27,14]}),null,4/3).gesture === 'claw');
}
// Noisy holds, nearby corrections and sweeps need different responses.
// Measure cursor motion in a fixed 1440 × 900 reference view at each rate.
for (const fps of [24, 30, 60]) {
  const tracker = H.createTracker();
  let time = 0, seed = 17;
  const jitter = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296 - .5);
  const point = (x, y = .5) => tracker.push([handAt(x, y)], time += 1000/fps, [], 4/3)[0];
  let dx = 0, dy = 0, motion = 0, previous = point(.5);
  for (let i = 0; i < fps*4; i++) {
    dx = dx*.6 + jitter()*.01;
    dy = dy*.6 + jitter()*.01;
    const p = point(.5 + dx + jitter()*.016, .5 + dy + jitter()*.016);
    motion += ((p.x-previous.x)*1440)**2 + ((p.y-previous.y)*900)**2;
    previous = p;
  }
  const rms = Math.sqrt(motion / (fps*4));
  ok('steady point at ' + fps + ' fps', rms < 1.8, rms.toFixed(2) + ' px RMS per frame');
  tracker.reset();
  for (let i = 0; i < fps; i++) point(.5);
  let p;
  for (let i = 0; i < Math.ceil(.18*fps); i++) p = point(.51);
  ok('fine adjustment at ' + fps + ' fps escapes the hold', p.x > .508 && p.x <= .51);
  const positions = Array.from({length: fps/2}, (_, i) => point(.51 + .4*(i+1)/fps).x);
  ok('sweep at ' + fps + ' fps follows without predicting past the fingertip',
    positions.every((x,i) => x <= .51 + .4*(i+1)/fps + 1e-6) && positions.at(-1) > .69);
  const stop = Array.from({length: fps/2}, () => point(.71).x);
  ok('stopping after a sweep does not coast at ' + fps + ' fps',
    stop.every(x => x <= .71001 && x >= .69));
  tracker.push([handAt(.71, .5, 'open')], time += 1000/fps, [], 4/3);
  ok('release clears pointing history at ' + fps + ' fps', Math.abs(point(.2).x-.2) < 1e-6);
}

// Curl only the pointing finger so the fist detector sees the folded
// fingers while the thumb is still approaching the index.
function closingHand(x, y, gap, bend = [42,50,24]) {
  const h = handAt(x, y, 'point', {0:bend});
  h[4] = {...h[8], x: h[8].x + gap * .122};
  return h;
}
{
  const tr = H.createTracker();
  let t = 0;
  const step = h => tr.push(h ? [h] : [], t += 33, [], 4/3);
  const point = handAt(.5,.5);
  const close = closingHand(.5,.5,.18);
  const clicks = events => events.filter(e => e.type === 'pinch').length;
  for (let i=0; i<6; i++) step(point);
  const spike = handAt(.5,.5);
  spike[8].x += .025;
  const still = tr.push([spike],t+=33,[point.map(p => ({...p,y:p.y*.75}))],4/3)[0];
  ok('isolated fingertip errors leave the ring at the steady joint', Math.abs(still.x-.5) < .001);
  const slow = [.70,.64,.59,.56,.52,.49,.43,.39,.29,.26].map(g => step(closingHand(.5,.5,g)));
  ok('a slow bent pinch never becomes a pan or drops the cursor', slow.every(es =>
    es[0].locked && ['point','pinch'].includes(es[0].gesture) && Math.hypot(es[0].x-.5,es[0].y-.5) < .001));
  const held = Array.from({length: 24}, () => step(close)).flat();
  ok('holding a pinch clicks once and keeps the original position', clicks(slow.flat()) === 1 &&
    !clicks(held) && held.every(e => e.gesture === 'pinch' && Math.abs(e.y-.5) < .001));
  ok('a full palm releases a locked pinch', step(handAt(.5,.5,'open'))[0].gesture === 'open');
  ok('pinching without pointing does not click', !clicks([...step(close),...step(close)]));
  step(point);
  step(close);
  ok('a dropped frame cannot complete a click', !clicks([...step(null),...step(close)]));
  ok('contact can recover after a short gap', clicks(step(close)) === 1);
  step(point);
  const tucked = closingHand(.5,.5,.10,[85,100,55]);
  const fist = Array.from({length:14}, () => step(tucked)).flat();
  ok('thumb against a closed fist pans without clicking', !clicks(fist) && fist.at(-1).gesture === 'fist' && fist.at(-1).ready);
  for (let i=0; i<4; i++) step(point);
  const overlapping = handAt(.5,.5,'pinch');
  overlapping[4].z += .05;
  ok('nearby visible tips tolerate modest depth error', clicks([...step(overlapping),...step(overlapping)]) === 1);
  step(point);
  overlapping[4].z += .05;
  ok('projected overlap alone does not click', !clicks([...step(overlapping),...step(overlapping)]));
}

// The canvas must end at the bottom of the video even when the status wraps.
const video = $('handVideo'), overlay = $('handSkeleton'), status = $('handStatus');
const previousStatus = status.textContent;
for (const label of ['Fist — drag to pan', 'Calibrating: point at the bottom right ring and pinch']) {
  status.textContent = label;
  const v = R(video), c = R(overlay);
  ok('landmarks cover only the video: ' + label, v.height > 0 && inside(c, v, 0.1) && inside(v, c, 0.1),
    'video ' + v.height + ', overlay ' + c.height);
}
status.textContent = previousStatus;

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

const [px, py] = pumpPoint;
poseAt('point', px, py, 4);
ok('pointing names the pump', $('handLabel').textContent.includes('pump'), $('handLabel').textContent);
poseAt('point', px, py, 10);
ok('a brief point does not select', !A.state.select);
poseAt('open');
poseAt('point', px, py, 5);
ok('releasing cancels the previous hold', !A.state.select);
const looseFingers = Array(4).fill([44,54,30]);
looseFingers[0] = [0,0,0];
feed([handAt(px, py, 'point', looseFingers)], 14);
ok('500 ms hold selects the pump', A.state.select === 'pump' && !A.iso.part);
poseAt('pinch', px, py);
poseAt('point', px, py);
ok('one-frame pinch does not inspect', !A.iso.part);
const aimed = R($('handCursor'));
const transition = [.63,.50,.40,.22,.21,.18].map(gap => {
  feed([closingHand(px,py,gap)]);
  const r = R($('handCursor'));
  return !$('handCursor').hidden && Math.abs(r.x+r.width/2-aimed.x-aimed.width/2) < 1
    && Math.abs(r.y+r.height/2-aimed.y-aimed.height/2) < 1;
});
ok('the rendered circle stays centred on the pump through pinch and hold', transition.every(Boolean));
await settled();
ok('pinch inspects the selected part', A.iso.part === 'pump');

const azBefore = A.goal.az;
poseAt('claw', 0.4, 0.5, 4);
poseAt('claw', 0.45, 0.5, 2);
ok('a grip under 200 ms cannot rotate', A.goal.az === azBefore);
poseAt('claw', 0.45, 0.5, 6);
ok('arming uses the current position', A.goal.az === azBefore);
poseAt('claw', 0.453, 0.5);
ok('tiny tremors do not turn the model', A.goal.az === azBefore);
poseAt('claw', 0.54, 0.5);
ok('apple grip dragging right turns the front right', A.goal.az < azBefore - 2);
poseAt('wide', .55);
feed([], 2);
poseAt('wide', .57);
ok('a brief tracking glitch keeps the active apple grip status', status.textContent === 'Apple grip — turn', status.textContent);
await settled();
poseAt('open', 0.6);
const released = A.goal.az;
poseAt('open', 0.25, 0.5, 40);
ok('open palm releases without turning, swiping or leaving inspection', A.goal.az === released && A.iso.part === 'pump');
poseAt('claw', 0.5, 0.5, 9);
poseAt('uncertain', 0.53, 0.5, 10);
poseAt('claw', 0.6, 0.5, 3);
ok('uncertain pose pauses, returning grip must rearm', A.goal.az === released);
const startTarget = A.goal.target.clone();
poseAt('fist', 0.4, 0.5, 5);
ok('a brief fist cannot pan', A.goal.target.equals(startTarget));
poseAt('fist', 0.4, 0.5, 6);
poseAt('fist', 0.48);
ok('closed fist pans without turning', !A.goal.target.equals(startTarget) && A.goal.az === released);
poseAt('open');
const stageNow = R($('stage'));
const hitButton = id => {
  const b = R($('handTargets').querySelector('[data-hand-target="' + id + '"]'));
  pinchAt((b.left + b.width / 2 - stageNow.left) / stageNow.width,
          (b.top + b.height / 2 - stageNow.top) / stageNow.height);
};
hitButton('done');
await settled();
ok('pinching Done ends inspection', !A.iso.part);
poseAt('open');
hitButton('explode');
ok('pinching Explode still works', A.state.explode);

const zoomBefore = A.goal.zoom;
const two = (left, right, n, pose = 'claw') => feed([handAt(left, 0.5, pose), handAt(right, 0.5, pose)], n);
two(0.35, 0.65, 10, 'pinch');
two(0.30, 0.70, 2, 'pinch');
ok('two pinches no longer zoom', A.goal.zoom === zoomBefore);
two(0.35, 0.65, 10, 'open');
two(0.30, 0.70, 2, 'open');
ok('two open palms release instead of zooming', A.goal.zoom === zoomBefore && status.textContent.startsWith('Released'));
two(0.35, 0.65, 10);
two(0.30, 0.70, 2);
ok('spreading two apple grips zooms in', A.goal.zoom > zoomBefore && status.textContent === 'Two grips — zoom');
const zoomed = A.goal.zoom;
two(0.35, 0.65, 2);
ok('bringing grips together zooms out', A.goal.zoom < zoomed);
two(.35,.65,4,'fist');
const afterZoom = A.goal.zoom, beforePan = A.goal.target.clone(), beforeTurn = A.goal.az;
two(.42,.72,3,'fist');
ok('closing both grips after zoom pans without turning or changing scale',
  status.textContent === 'Two fists — pan' && !beforePan.equals(A.goal.target)
  && A.goal.zoom === afterZoom && A.goal.az === beforeTurn);
two(.42,.72,1,'open');
ok('opening palms stops both fists immediately', A.hand.motion === null && status.textContent === 'Released');
poseAt('open');
const one = A.goal.zoom;
two(0.18, 0.82, 12);
ok('losing a hand resets zoom distance', one === A.goal.zoom);
feed([]);

// Capture reach and the three steady poses, then cancel a second attempt.
$('bHandCalibrate').click();
ok('calibration moves preview clear of bottom-right corner', document.body.classList.contains('hand-calibrating') && R($('handPreview')).bottom < R($('handCal')).top + 500);
for (const xy of [[.06,.08],[.94,.08],[.94,.92],[.06,.92]]) pinchAt(...xy);
ok('four corner pinches start pose training', A.hand.calibrating?.points.length === 4);
const calBounds1 = A.hand.calibrating?.bounds;
ok('inset corner markers invert back to full bounds without shrinkage',
  calBounds1 && Math.abs(calBounds1.x0 - 0.12) < 0.01 && Math.abs(calBounds1.x1 - 0.88) < 0.01
  && Math.abs(calBounds1.y0 - 0.09) < 0.01 && Math.abs(calBounds1.y1 - 0.91) < 0.01);
poseAt('open', .5, .5, 10);
feed([]);
poseAt('open', .5, .5, 15);
ok('pose training rejects interrupted holds', A.hand.calibrating?.sampler.poses.length === 0);
for (const pose of ['open', 'claw', 'fist']) poseAt(pose, .5, .5, 24);
const saved = localStorage.getItem('spm1-hand-cal');
const learned = JSON.parse(saved)?.poses;
ok('three personal poses saved', !A.hand.calibrating && learned?.length === 3 && learned[0] < learned[1] && learned[1] < learned[2]);
const shallow = handAt(.5,.5,'soft');
const personal = H.poseSampler();
for (const pose of ['open', 'soft', 'fist']) {
  const sample = H.readHand(handAt(.5, .5, pose), null, 4/3);
  for (let i = 0; i < 22; i++) personal.push(sample, i*33);
}
ok('calibration accepts a very wide grip', personal.poses.length === 3 && personal.poses[1] < .17);
const adapted = H.createTracker({ poses: personal.poses });
ok('personal examples can recognise a shallower claw', H.readHand(shallow, null, 4/3).gesture === 'hand'
  && adapted.push([shallow], 0, [], 4/3)[0].gesture === 'claw');
$('bHandCalibrate').click();
$('bHandCalibrate').click();
ok('cancelling preserves calibration', !A.hand.calibrating && localStorage.getItem('spm1-hand-cal') === saved);

// A held V sign toggles voice control without the keyboard, and voice commands sync hand UI.
feed([handAt(0.5, 0.5, 'vee')], 30);
ok('V sign opens voice control', !$('voiceBar').hidden);
A.voiceCommand('inspect the vacuum pump');
await settled();
ok('voice command in hand mode syncs edge targets and part card',
  A.iso.part === 'pump' && !!$('handTargets').querySelector('[data-hand-target="done"]')
  && $('handCardName').textContent.includes('pump'));
A.voiceCommand('done');
await settled();
// Pinching the close button on the voice bar works directly by hand.
const vbClose = R($('bVoiceClose'));
const stRect = R($('stage'));
pinchAt((vbClose.left + vbClose.width / 2 - stRect.left) / stRect.width,
        (vbClose.top + vbClose.height / 2 - stRect.top) / stRect.height);
ok('hand pinch can close the voice bar directly', $('voiceBar').hidden);

// Pinching over empty space does not inspect a previously selected part.
A.select('pump');
poseAt('open');
let emptyPoint = null;
for (let fy = 0.05; fy < 0.2 && !emptyPoint; fy += 0.03) {
  for (let fx = 0.78; fx < 0.92; fx += 0.03) {
    const cx = stRect.left + fx * stRect.width, cy = stRect.top + fy * stRect.height;
    if (!A.pickAt(cx, cy) && !document.elementFromPoint(cx, cy)?.closest('button, .hand-card, .hand-preview')) {
      emptyPoint = [fx, fy]; break;
    }
  }
}
if (emptyPoint) {
  pinchAt(emptyPoint[0], emptyPoint[1]);
  ok('pinching empty space does not inspect stale selection', !A.iso.part);
  poseAt('open');
}
A.select(null);

// Losing the hand hides the cursor and clicks nothing.
feed([], 2);
ok('lost hand hides the cursor', $('handCursor').hidden);
ok('session counters distinguish pointer, paired hands, ambiguous poses and loss',
  A.hand.stats.pointFrames > 0 && A.hand.stats.twoHandFrames > 0
  && A.hand.stats.unclearFrames > 0 && A.hand.stats.trackingLosses > 0);

// An off-centre fingertip at (1/4, 3/8) on the camera sensor. Check the
// actual dot after horizontal mirroring and the preview's centred crop.
const ctx = overlay.getContext('2d');
const sample = handAt(0.5, 0.5);
sample[8] = { x: 0.25, y: 0.375 };
try {
  for (const [w, h, x, y] of [[640, 480, 144, 54], [1280, 720, 160, 54], [480, 640, 144, 40]]) {
    Object.defineProperties(video, {
      videoWidth: { configurable: true, value: w },
      videoHeight: { configurable: true, value: h },
    });
    feed([sample]);
    const pixel = ctx.getImageData(x, y, 1, 1).data;
    ok('mirrored fingertip matches ' + w + '×' + h + ' preview', pixel.every(channel => channel > 245));
  }
  feed([]);
  ok('lost hand clears the preview dots', ctx.getImageData(144, 40, 1, 1).data[3] === 0);
} finally {
  delete video.videoWidth;
  delete video.videoHeight;
}

A.handStop();
await settled();
ok('exit restores the study UI', $('handLayer').hidden && !document.body.classList.contains('hand-mode'));

return finish();
