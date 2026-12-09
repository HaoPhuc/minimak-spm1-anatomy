// The print pack under print media at the scenario's width (A4's or Letter's printable width at 96 dpi). Runs after
// ../strip-check/common.js with Install open and the print step's media already set.
const J = window.SPM1_JOINTS;
const pack = $('instPack');
ok('only the print pack prints', shown(pack) && !shown(document.querySelector('.app')) && !shown($('skip')));
const sheets = [...pack.querySelectorAll('.is-sheet')];
ok('the pack is the kit and then a sheet per selected joint', sheets.length === 1 + A.install.pick.size && sheets[0].dataset.kit && sheets.slice(1).every((s, i) => s.dataset.joint === [...J.JOINTS.filter((j) => A.install.pick.has(j.id))][i].id));
ok('each sheet starts a new page', sheets.slice(0, -1).every((s) => getComputedStyle(s).breakAfter === 'page'));
ok('every sheet says Reference only, with its revision and date', sheets.every((s) => s.querySelector('.is-status')?.textContent === 'Reference only' && s.textContent.includes(J.RELEASE.rev) && s.textContent.includes(J.RELEASE.date)));
ok('no actions print', !pack.querySelector('button'));
ok('Awaiting owner data prints for every kit line and gap', sheets.slice(1).every((s) => { const j = J.JOINTS.find((x) => x.id === s.dataset.joint); return s.querySelectorAll('.await').length === j.kit.length + j.gaps.length; }));
ok('it prints black on white', getComputedStyle(pack).color === 'rgb(0, 0, 0)' && ['rgba(0, 0, 0, 0)', 'rgb(255, 255, 255)'].includes(getComputedStyle(document.body).backgroundColor));
const W = pack.clientWidth;
const wide = [...pack.querySelectorAll('table')].filter((t) => t.scrollWidth > W + 1);
ok('no table is wider than the page', !wide.length && W > 600, `${wide.length} wider than ${W}`);
ok('table headings repeat on a new page', [...pack.querySelectorAll('thead')].every((t) => getComputedStyle(t).display === 'table-header-group'));
return finish();
