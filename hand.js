// Hand gestures for the SPM1 anatomy page.
//
// Deliberately free of DOM and three.js code, like voice.js: MediaPipe
// landmarks go in, semantic events come out, and index.html performs each
// action with the same functions its buttons and keys use. That makes the
// gesture state machine testable with recorded landmark fixtures, no camera
// needed. Loaded as a classic script, like parts.js and voice.js, so the
// page still opens straight from file:// (hand mode itself needs a camera,
// so HTTPS or localhost, and loads MediaPipe lazily from a CDN).
(function (root) {
  'use strict';

  // MediaPipe's 21 landmarks. Only the ones the gestures need are named.
  const WRIST = 0, THUMB = 4, INDEX = 8, MIDDLE = 12, RING = 16, PINKY = 20;
  const MCP = { index: 5, middle: 9, ring: 13, pinky: 17 };
  const TIPS = { index: INDEX, middle: MIDDLE, ring: RING, pinky: PINKY };

  // A comfortable rectangle in front of the camera maps to the whole view,
  // so reaching a screen edge never means reaching overhead. Bounds are in
  // mirrored image coordinates (x already flipped, as in a mirror).
  const PROFILES = {
    laptop: { label: 'Laptop webcam', bounds: { x0: 0.18, y0: 0.14, x1: 0.82, y1: 0.86 }, scale: 1 },
    monitor: { label: 'External monitor', bounds: { x0: 0.12, y0: 0.09, x1: 0.88, y1: 0.91 }, scale: 1.15 },
    big: { label: 'Big screen / projector', bounds: { x0: 0.06, y0: 0.05, x1: 0.94, y1: 0.95 }, scale: 1.5 },
  };

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  // What one hand is doing, from its landmarks alone. Pinch is a ratio, not
  // a distance, so it means the same near the camera and far from it.
  function readHand(landmarks) {
    if (!landmarks || landmarks.length < 21) return null;
    const wrist = landmarks[WRIST];
    const size = Math.max(dist(wrist, landmarks[MCP.middle]), 1e-4);
    const extended = {};
    for (const finger of Object.keys(TIPS)) {
      extended[finger] = dist(landmarks[TIPS[finger]], wrist)
        > dist(landmarks[MCP[finger]], wrist) * 1.35;
    }
    const pinchRatio = dist(landmarks[THUMB], landmarks[INDEX]) / size;
    let gesture = 'hand';
    if (extended.index && extended.middle && extended.ring && extended.pinky) gesture = 'open';
    else if (!extended.index && !extended.middle && !extended.ring && !extended.pinky) gesture = 'fist';
    else if (extended.index && extended.middle && !extended.ring && !extended.pinky) gesture = 'vee';
    else if (extended.index && !extended.middle && !extended.ring) gesture = 'point';
    const anchor = pinchRatio < 0.48
      ? { x: (landmarks[THUMB].x + landmarks[INDEX].x) / 2, y: (landmarks[THUMB].y + landmarks[INDEX].y) / 2 }
      : gesture === 'fist' ? landmarks[MCP.middle] : landmarks[INDEX];
    return {
      // Mirrored: raising your right hand moves the cursor right.
      raw: { x: 1 - anchor.x, y: anchor.y },
      mid: { x: 1 - (landmarks[THUMB].x + landmarks[INDEX].x) / 2, y: (landmarks[THUMB].y + landmarks[INDEX].y) / 2 },
      size, pinchRatio, gesture, extended,
    };
  }

  // The tracker: feed it every camera frame's hands (arrays of 21 landmarks)
  // with a millisecond timestamp; it returns the events that frame caused.
  // Coordinates are fractions of the view (0..1), y down.
  function createTracker(options = {}) {
    const bounds = options.bounds || PROFILES.monitor.bounds;
    const pinchOn = options.pinchOn ?? 0.34;
    const pinchOff = options.pinchOff ?? 0.48;
    let cursor = null;          // smoothed, mapped
    let lastRaw = null;
    let lastT = null;
    let pinching = false;
    let pinchFrames = 0;
    let pinchStart = null;
    let pinchMoved = 0;
    let zoomDist = null;
    let palmSince = null;
    let palmArmed = true;
    let lastBack = -1e9;
    let lastSwipe = -1e9;
    let veeSince = null;
    let zoomEndedAt = -1e9;
    let fistOffset = null;
    let veeArmed = true;
    let lost = true;

    const map = (raw) => ({
      x: clamp((raw.x - bounds.x0) / (bounds.x1 - bounds.x0), 0, 1),
      y: clamp((raw.y - bounds.y0) / (bounds.y1 - bounds.y0), 0, 1),
    });

    function push(hands, t) {
      const events = [];
      const read = (hands || []).map(readHand).filter(Boolean);
      if (!read.length) {
        if (!lost) {
          if (pinching) events.push({ type: 'pinchEnd', ...cursor, moved: pinchMoved, cancelled: true });
          events.push({ type: 'lost' });
        }
        lost = true; pinching = false; pinchFrames = 0; zoomDist = null; palmSince = null; veeSince = null;
        // Lowering the hand ends the raise: the next open palm or V sign counts again.
        palmArmed = true; veeArmed = true;
        cursor = null; lastRaw = null; lastT = t;
        return events;
      }
      lost = false;
      const dt = lastT == null ? 33 : clamp(t - lastT, 1, 250);
      lastT = t;

      // Two pinching hands zoom. While they do, no click or orbit can fire.
      const pinchers = read.filter((h) => h.pinchRatio < pinchOff);
      if (read.length >= 2 && pinchers.length >= 2) {
        const d = dist(pinchers[0].mid, pinchers[1].mid);
        const centre = map({ x: (pinchers[0].mid.x + pinchers[1].mid.x) / 2, y: (pinchers[0].mid.y + pinchers[1].mid.y) / 2 });
        if (zoomDist && d > 0) {
          const factor = clamp(d / zoomDist, 0.8, 1.25);
          if (Math.abs(factor - 1) > 0.004) events.push({ type: 'zoom', factor, ...centre });
        }
        zoomDist = d;
        zoomEndedAt = t;
        pinching = false; pinchFrames = 0; palmSince = null;
        cursor = centre;
        events.push({ type: 'hover', ...centre, gesture: 'zoom', pinchRatio: 0 });
        return events;
      }
      zoomDist = null;

      // The primary hand is the one nearest where the cursor already is, so
      // a second hand entering the frame does not steal control.
      let hand = read[0];
      if (read.length > 1 && lastRaw) {
        hand = read.reduce((a, b) => (dist(a.raw, lastRaw) <= dist(b.raw, lastRaw) ? a : b));
      }
      let target = map(hand.raw);
      // A fist's anchor sits far from the pointing fingertip; offset it so
      // closing the hand to pan does not jump the cursor first.
      if (hand.gesture === 'fist' && cursor) {
        if (!fistOffset) fistOffset = { x: cursor.x - target.x, y: cursor.y - target.y };
        target = { x: clamp(target.x + fistOffset.x, 0, 1), y: clamp(target.y + fistOffset.y, 0, 1) };
      } else fistOffset = null;
      const speed = cursor ? Math.hypot(target.x - cursor.x, target.y - cursor.y) / (dt / 1000) : 0;
      // One Euro in spirit: steady when slow, responsive when fast.
      const alpha = cursor ? clamp(0.22 + speed * 0.55, 0.22, 0.85) : 1;
      const prev = cursor;
      cursor = cursor
        ? { x: cursor.x + (target.x - cursor.x) * alpha, y: cursor.y + (target.y - cursor.y) * alpha }
        : target;
      const dx = prev ? cursor.x - prev.x : 0;
      const dy = prev ? cursor.y - prev.y : 0;
      lastRaw = hand.raw;
      const gesture = pinching ? 'pinch' : hand.gesture;
      events.push({ type: 'hover', ...cursor, raw: hand.raw, gesture, pinchRatio: hand.pinchRatio });

      // Pinch, with hysteresis and a two-frame confirm so a held pinch does
      // not flicker and a passing thumb does not click.
      if (!pinching) {
        pinchFrames = hand.pinchRatio < pinchOn && t - zoomEndedAt > 500 ? pinchFrames + 1 : 0;
        if (pinchFrames >= 2) {
          pinching = true; pinchStart = { ...cursor }; pinchMoved = 0;
          events.push({ type: 'pinchStart', ...cursor });
        }
      } else if (hand.pinchRatio > pinchOff) {
        pinching = false; pinchFrames = 0;
        events.push({ type: 'pinchEnd', ...cursor, moved: pinchMoved });
      } else if (dx || dy) {
        pinchMoved = Math.max(pinchMoved, Math.hypot(cursor.x - pinchStart.x, cursor.y - pinchStart.y));
        events.push({ type: 'pinchMove', ...cursor, dx, dy, moved: pinchMoved });
      }

      if (!pinching && hand.gesture === 'fist' && (dx || dy)) {
        events.push({ type: 'pan', ...cursor, dx, dy });
      }

      // V sign held still: voice control, for when the keyboard is out of
      // reach. Fires once per raise, like the open palm.
      if (!pinching && hand.gesture === 'vee' && speed < 0.3) {
        if (veeSince == null) veeSince = t;
        if (veeArmed && t - veeSince > 550) {
          veeArmed = false;
          events.push({ type: 'voice', ...cursor });
        }
      } else {
        veeSince = null;
        if (hand.gesture !== 'vee') veeArmed = true;
      }

      // Open palm: held still, it steps back; swept sideways, it swipes.
      if (!pinching && hand.gesture === 'open') {
        const vx = dx / (dt / 1000);
        if (Math.abs(vx) > 1.1 && t - lastSwipe > 700) {
          lastSwipe = t; palmSince = null;
          events.push({ type: 'swipe', dir: vx > 0 ? 1 : -1, ...cursor });
        } else if (speed < 0.25) {
          if (palmSince == null) palmSince = t;
          if (palmArmed && t - palmSince > 650 && t - lastBack > 1200) {
            palmArmed = false; lastBack = t;
            events.push({ type: 'back', ...cursor });
          }
        } else palmSince = null;
      } else {
        palmSince = null;
        if (hand.gesture !== 'open') palmArmed = true;
      }
      return events;
    }

    return { push, get pinching() { return pinching; }, get cursor() { return cursor; } };
  }

  root.SPM1_HAND = { PROFILES, readHand, createTracker };
})(typeof window !== 'undefined' ? window : globalThis);
