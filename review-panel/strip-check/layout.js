// Inspect the actual hit areas after scrolling the strip's own overflow, including at 2x text.
const checkLayout = async (state) => {
  scrollTo(0, 0); await settled();
  await checkView(state);
  const controls = [...$('strip').querySelectorAll('button, a[href], input')].filter(shown);
  const clipped = [], overlaps = [], blocked = [];
  for (const e of controls) {
    e.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const r = R(e), top = R($('strip'));
    if (!inside(r, top) || r.left < -.5 || r.right > innerWidth + .5 || r.top < -.5 || r.bottom > innerHeight + .5 || e.scrollWidth > e.clientWidth + 2) clipped.push(e.id || e.textContent.trim());
    const hit = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2);
    if (!hit || !(hit === e || e.contains(hit))) blocked.push(e.id || e.textContent.trim());
  }
  for (let i = 0; i < controls.length; i++) for (let j = i + 1; j < controls.length; j++) if (!clear(R(controls[i]), R(controls[j]))) overlaps.push((controls[i].id || controls[i].textContent.trim()) + '/' + (controls[j].id || controls[j].textContent.trim()));
  ok(state + ': every strip control fits and is reachable by scrolling', !clipped.length, clipped.join(', '));
  ok(state + ': strip controls do not overlap', !overlaps.length, overlaps.join(', '));
  ok(state + ': strip controls receive pointer input', !blocked.length, blocked.join(', '));
  scrollTo(0, 0);
  const strip = R($('strip')), card = R($('card')), nav = R($('navCluster'));
  ok(state + ': strip clears model viewport and view tools', clear(strip, card) && clear(strip, nav) && inside(R($('stage')), card));
  ok(state + ': view tools stay inside view', inside(nav, card) && (!shown($('turnTable')) || inside(R($('turnTable')), card)));
  ok(state + ': status bar visibility follows 520px breakpoint', shown($('statbar')) === (innerWidth > 520));
  // On the desktop the hint is a pill inside the view, clear of the tool bar and of Blueprint's scale and title block;
  // stacked, it is a line under the view.
  const hint = R($('statbar')), scale = document.querySelector('#card .corner.bl');
  if (innerWidth > 960) ok(state + ': hint sits inside the view, clear of the tools, scale and title block', !shown($('statbar')) || (inside(hint, card) && clear(hint, R($('toolbar')))
    && (!shown($('readout')) || clear(hint, R($('readout')))) && (!shown(scale) || clear(hint, R(scale)))));
  else ok(state + ': status bar clears strip and view', !shown($('statbar')) || (clear(hint, strip) && clear(hint, card)));
  ok(state + ': no horizontal page scroll', document.documentElement.scrollWidth <= innerWidth, document.documentElement.scrollWidth + '/' + innerWidth);
};
await checkLayout('Explore');
$('bExplode').click(); await settled(); await checkLayout('Spread'); $('bExplode').click();
A.inspect('viewport'); await settled();
// The nearest viewport depends on the camera glide. Keep the longest Back label in this regression.
A.setFocus([...A.piecesOf.get('viewport')].sort((a, b) => b.userData.label.length - a.userData.label.length)[0]);
$('bApart').click(); await settled(); await checkLayout('Part apart');
const longest = [...SPM1_DOCS.PARTS].sort((a, b) => b.name.length - a.name.length)[0];
A.inspect(longest.id); await checkLayout('Longest part (' + longest.name + ')');
A.endInspect(); $('bRun').click(); await checkLayout('Run overview');
return finish();

