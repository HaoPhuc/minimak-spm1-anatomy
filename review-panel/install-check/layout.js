// Install at the scenario's size: nothing spills sideways, the controls are reachable and the sheet is readable.
// Runs after ../strip-check/common.js, with the sheet in the link.
await until(() => A.install.open && $('instDoc').querySelector('.is-sheet'));
await sleep(200);
const W = innerWidth, doc = document.documentElement;
ok('the page does not scroll sideways', doc.scrollWidth <= W + 1, `${doc.scrollWidth} > ${W}`);
const heads = ['instPrint', 'instCsv', 'instKit', 'instAll', 'instNone', 'tsInstall', 'tsExplore'].map($);
ok('the header and index controls lie inside the window', heads.every((b) => shown(b) && R(b).left >= -1 && R(b).right <= W + 1), heads.filter((b) => !(R(b).left >= -1 && R(b).right <= W + 1)).map((b) => b.id).join());
ok('controls are at least 24 px tall', heads.every((b) => R(b).height >= 24));
const sheet = $('instDoc').querySelector('.is-sheet');
const wraps = [...sheet.querySelectorAll('.tw')];
ok('each table fits the sheet or scrolls inside its own box', wraps.every((w) => R(w).right <= R($('instDoc')).right + 1));
const side = R($('instList')).right <= R($('instDoc')).left + 1;
ok(`the index sits ${window.__expectSide ? 'beside' : 'above'} the sheet`, window.__expectSide ? side : R($('instList')).bottom <= R($('instDoc')).top + 1);
const body = parseFloat(getComputedStyle(sheet).fontSize);
ok('sheet text is at least 12 px', body >= 12, String(body));
const first = $('instList').querySelector('.inst-j');
ok('the joint buttons are full-width targets', R(first).height >= 32 && R(first).width >= 160);
return finish();
