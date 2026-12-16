// Nothing is named on the model at rest, and there is no Labels button: the parts list names every part.
ok('no labels button, and no part named at rest', !$('bLabels') && !A.state.select && !document.querySelector('.callouts .callout'));
const startAngle = A.goal.az;
$('bRotate').click();
ok('Play rotates the model', await until(() => Math.abs(A.goal.az - startAngle) > 1));
$('bRotate').click();
ok('Pause stops automatic rotation', $('bRotate').getAttribute('aria-pressed') === 'false');
const filter = $('compFilter');
filter.value = 'magnets';
filter.dispatchEvent(new Event('change'));
ok('Group selection shows only magnets', [...document.querySelectorAll('.tg[data-group]')].filter(shown).map(e => e.dataset.group).join() === 'magnets');
filter.value = '';
filter.dispatchEvent(new Event('change'));
ok('All groups restores the full list', [...document.querySelectorAll('.ti[data-part]')].filter(shown).length === +$('partTotal').textContent);
$('bExplode').click(); await sleep(200);
ok('Explode reveals Spread', A.state.explode && shown($('spreadWrap')) && $('bExplode').getAttribute('aria-pressed') === 'true');
set('sSpread', 1.8); ok('Spread sets separation and readout', Math.abs(A.state.spread - 1.8) < .001 && $('oSpread').textContent.includes('1.8'));
$('bExplode').click(); ok('assembled, Spread stays dimmed and takes no input', !A.state.explode && $('spreadWrap').hidden && $('sSpread').disabled);
$('bCut').click(); ok('Cutaway turns on', A.state.cut && $('bCut').getAttribute('aria-pressed') === 'true');
$('bCut').click(); ok('Cutaway turns off', !A.state.cut);
$('bLinkHere').click(); await until(() => /link/i.test($('status').textContent));
ok('Copy link writes address and announces result', location.hash.includes('view=') && /link.*(copied|address bar)/i.test($('status').textContent), $('status').textContent);
$('bFind').click(); ok('Find button opens and focuses search', A.panels.tree && document.activeElement === $('search'));
set('search', 'M8'); await sleep(250);
ok('search returns matching hardware', [...$('tree').querySelectorAll('.ti-hit')].some(e => shown(e) && /bolts|nuts/i.test(e.textContent)));
set('search', 'zzzz-no-such-part'); await sleep(250);
ok('search removes nonmatching rows', ![...$('tree').querySelectorAll('.ti[data-part]')].some(shown) && /Nothing matches/.test($('searchNote').textContent));
set('search', ''); $('stage').focus(); A.setPanel('tree', false); key('/');
ok('/ opens and focuses search', A.panels.tree && document.activeElement === $('search'));
$('bPanels').click(); await sleep(300);
ok('Panels folds the side panel', !A.panels.insp && !shown($('inspPanel')));
$('bPanels').click(); await sleep(300);
ok('Panels unfolds the side panel', A.panels.insp && shown($('inspPanel')));
$('bHelp').click(); ok('Help opens Controls', A.tab() === 'help' && shown($('inspPanel')));
return finish();


