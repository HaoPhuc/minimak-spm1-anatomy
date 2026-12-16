// Shared geometry checks for the desktop tool bar over the view and the Blueprint title block.
const checkView = async (state, menu = true) => {
  await settled();
  if (innerWidth <= 960) return;
  const split = shown($('rowExplore'));
  const tools = split ? $('rowExplore') : $('toolbar');
  const card = R($('card')), bar = R(tools), camera = R($('viewbar'));
  const blue = document.documentElement.classList.contains('blueprint');
  const gap = split ? parseFloat(getComputedStyle(tools).getPropertyValue('--inset')) : blue ? 30 : 15;
  const inset = gap * (parseFloat(getComputedStyle(tools).zoom) || 1), near = (a, b) => Math.abs(a - b) <= 3;
  // stepCap is content inside the scrolling isobar; only its clipped viewport is painted.
  const caption = () => {
    const r = R($('stepCap')), p = R($('isobar'));
    const left = Math.max(r.left, p.left), top = Math.max(r.top, p.top);
    return new DOMRect(left, top, Math.max(0, Math.min(r.right, p.right) - left), Math.max(0, Math.min(r.bottom, p.bottom) - top));
  };
  ok(state + ': top tools fit inside view', inside(bar, card) && near(bar.left - card.left, inset) && (split || near(card.right - bar.right, inset)) && near(bar.top - card.top, inset));
  if (split) ok(state + ': camera dock clears assembly tools and readout', inside(camera, card) && clear(camera, bar) && (!shown($('readout')) || clear(camera, R($('readout')))));
  if (blue) ok(state + ': tool bar clears Blueprint inner frame by at least 4px', bar.left >= card.left + 26 && bar.top >= card.top + 26 && bar.right <= card.right - 26);
  ok(state + ': desktop has no turntable control', !shown($('turnTable')) && !document.querySelector('.spin-toggle'));
  for (const id of ['triad', 'stepCap', 'readout']) {
    const e = $(id);
    ok(state + ': tool bar clears ' + id, !shown(e) || clear(bar, id === 'stepCap' ? caption() : R(e)));
  }
  if (blue) {
    ok(state + ': title block stays inside view', !shown($('readout')) || inside(R($('readout')), card));
    ok(state + ': status readout follows title fold', shown($('roLine')) === $('readout').classList.contains('folded'));
  }
  if (menu) {
    $('bViews').click(); await settled();
    const m = R($('viewMenu'));
    ok(state + ': Views opens towards the canvas inside the view', shown($('viewMenu')) && (split ? m.bottom <= camera.top : m.top >= camera.bottom) && inside(m, card));
    const blocked = [];
    for (const b of $('viewMenu').querySelectorAll('button')) {
      b.scrollIntoView({ block: 'nearest' });
      const r = R(b), hit = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2);
      if (!inside(r, m) || !b.contains(hit)) blocked.push(b.textContent.trim());
    }
    ok(state + ': every Views choice fits and receives pointer input', !blocked.length, blocked.join(', '));
    $('bViews').click();
  }
};
