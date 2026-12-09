// The Install workspace on screen: opening, the index, a sheet, the kit, the CSV, links and leaving. Runs after
// ../strip-check/common.js.
const J = window.SPM1_JOINTS;
$('tsInstall').click();
await until(() => location.hash.startsWith('#install=kit'));
ok('Install opens on the kit for all joints', A.install.open && $('instDoc').querySelector('h3')?.textContent === 'Kit for all 21 joints');
ok('the tree, the view and the inspector step aside', ['treePanel', 'card', 'inspPanel'].every((id) => !shown($(id))) && shown($('install')));
ok('focus goes to the Install heading', document.activeElement === $('instTitle'));
ok('the tabs say which workspace is open', $('tsInstall').getAttribute('aria-current') === 'page' && !$('tsExplore').hasAttribute('aria-current'));
ok('Reference only shows in the header and on the sheet', $('instStatus').textContent === 'Reference only' && $('instDoc').querySelector('.is-status')?.textContent === 'Reference only');
const groups = [...$('instList').querySelectorAll('fieldset')];
ok('the index groups 21 joints under 5 headings, each with its ID', groups.length === 5 && $('instList').querySelectorAll('.inst-j').length === 21 && [...$('instList').querySelectorAll('.inst-j .id')].every((e) => /^[a-z0-9-]+ · /.test(e.textContent)));
ok('every joint has a labelled checkbox, all ticked', [...$('instList').querySelectorAll('input[type=checkbox]')].every((c) => c.checked && /^Add .+ to the kit$/.test(c.getAttribute('aria-label'))));
const kitText = $('instDoc').textContent;
ok('the kit keeps fitted hardware, single-use consumables, options and spares apart', ['Fitted hardware', 'Single-use consumables', 'Options', 'Spares'].every((h) => [...$('instDoc').querySelectorAll('h4')].some((e) => e.textContent === h)));
const row = (doc) => [...$('instDoc').querySelectorAll('tbody tr')].find((tr) => tr.querySelector('th').textContent.startsWith(doc));
ok('the kit totals 4 DN160CF gaskets across the vessel joints', row('DN160CF copper gasket')?.children[3].textContent === '4');
ok('confirmed stock is Awaiting owner data on every kit line', [...$('instDoc').querySelectorAll('tbody tr')].every((tr) => tr.lastElementChild.textContent === 'Awaiting owner data'));
ok('spares are Awaiting owner data', /No spares are published[\s\S]*Awaiting owner data/.test(kitText));

// Only the right–back joint selected: its kit rolls up once.
$('instNone').click();
ok('Clear empties the selection', A.install.pick.size === 0 && /No joints selected/.test($('instDoc').textContent) && $('instCount').textContent === '0 of 21 selected');
$('instList').querySelector('input[data-joint="vessel-rb"]').click();
await until(() => location.hash.includes('pick=vessel-rb'));
ok('ticking one joint selects it, in the link too', A.install.pick.size === 1 && location.hash.includes('pick=vessel-rb'));
ok('its kit is 1 gasket, 20 bolts and 20 nuts', row('DN160CF copper gasket')?.children[3].textContent === '1' && row('DN160CF flange bolts')?.children[3].textContent === '20' && row('DN160CF nuts')?.children[3].textContent === '20' && $('instDoc').querySelectorAll('tbody tr').length === 3);

// The right–back joint's sheet.
$('instList').querySelector('.inst-j[data-joint="vessel-rb"]').click();
await until(() => location.hash.startsWith('#install=vessel-rb'));
const sheet = $('instDoc').querySelector('.is-sheet');
ok('a joint opens its sheet, marked current in the index, with focus on its title', sheet?.dataset.joint === 'vessel-rb' && $('instList').querySelector('[aria-current="true"]')?.dataset.joint === 'vessel-rb' && document.activeElement === sheet.querySelector('h3'));
ok("the sheet names both ends", /End ARight quarter’s DN160CF flangeEnd BBack quarter’s DN160CF flange/.test(sheet.textContent));
const tables = [...sheet.querySelectorAll('table')];
ok('its kit lists the gasket once and the bolts and nuts at 20', tables[0].querySelectorAll('tbody tr').length === 3 && [...tables[0].querySelectorAll('tbody tr')].map((tr) => tr.children[2].textContent).join() === '1,20,20');
const ev = [...sheet.querySelectorAll('.ev')].map((e) => e.textContent);
const LABELS = /^(Published · S\d+|Standard reference · S9|Photo estimate|Photo measurement|Derived|Assumed)$/;
ok('evidence is spelled out on every size', ev.length >= 8 && ev.every((t) => LABELS.test(t)), [...new Set(ev)].join(', '));
ok('the bolt sizes show Ø8.4 mm (Published · S9) and M8 × 55 mm (Derived)', [...tables[1].querySelectorAll('tbody tr')].some((tr) => /Ø8\.4 mm/.test(tr.textContent) && /Published · S9/.test(tr.textContent)) && [...tables[1].querySelectorAll('tbody tr')].some((tr) => /M8 × 55 mm/.test(tr.textContent) && /Derived$/.test(tr.textContent)));
const gaps = [...tables[2].querySelectorAll('tbody tr')];
ok('as fitted, tightening, seal and leak acceptance are Awaiting owner data', gaps.length === 4 && gaps.every((tr) => tr.lastElementChild.textContent === 'Awaiting owner data') && /Tightening/.test(tables[2].textContent) && /Leak acceptance/.test(tables[2].textContent));
ok('the sheet cites its sources in full and says Reference only', /S9: /.test(sheet.querySelector('.is-foot').textContent) && /^Reference only\./.test(sheet.querySelector('.is-foot b').textContent));

// A KF joint's sheet.
A.openJoint('stack-gauge');
const kfs = $('instDoc').querySelector('.is-sheet');
ok('a KF sheet lists the ring and the clamp, with KF gaps', /ISO-KF, clamped/.test(kfs.textContent) && kfs.querySelectorAll('table')[0].querySelectorAll('tbody tr').length === 2 && /O-ring/.test(kfs.querySelectorAll('table')[2].textContent) && !/Bolt heads/.test(kfs.textContent));

// The CSV.
const parse = (t) => { const rows = []; let r = [], f = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { r.push(f); f = ''; } else if (c === '\n') { r.push(f.replace(/\r$/, '')); rows.push(r); r = []; f = ''; } else f += c; } return rows; };
const csv = parse(A.csvOf(['vessel-rb', 'lateral-front-63', 'stack-gauge']));
const H = csv[0], col = (r, name) => r[H.indexOf(name)];
ok('the CSV has a header with units, stock, spec and evidence', ['joint_id', 'qty_per_joint', 'qty_total', 'unit', 'confirmed_stock', 'spec', 'evidence', 'status', 'revision'].every((h) => H.includes(h)) && csv.every((r) => r.length === H.length));
const rbLines = csv.filter((r) => col(r, 'joint_id') === 'vessel-rb');
ok('the right–back joint has 3 kit lines and 4 owner-data lines', rbLines.filter((r) => /hardware|consumable/.test(col(r, 'line'))).length === 3 && rbLines.filter((r) => col(r, 'line') === 'owner data').length === 4);
ok('Awaiting owner data is kept on every line', csv.slice(1).every((r) => col(r, 'confirmed_stock') === 'Awaiting owner data'));
ok('every line says Reference only, and kit lines keep the unit pcs', csv.slice(1).every((r) => col(r, 'status') === 'Reference only') && csv.slice(1).filter((r) => col(r, 'qty_per_joint')).every((r) => col(r, 'unit') === 'pcs'));
const bolt = rbLines.find((r) => col(r, 'sheet') === 'bolts-160');
ok('a kit line keeps its sizes and their evidence', /Holes they pass: Ø8\.4 mm/.test(col(bolt, 'spec')) && /Holes they pass: Published · S9/.test(col(bolt, 'evidence')) && /Length: Derived/.test(col(bolt, 'evidence')) && col(bolt, 'qty_per_joint') === '20');
const tot = csv.filter((r) => /^kit total/.test(col(r, 'line')));
ok('kit totals follow, one per sheet, with the joints they cover', tot.length === 7 && tot.every((r) => !col(r, 'joint_id')) && !!tot.find((r) => col(r, 'sheet') === 'gasket-160' && col(r, 'qty_total') === '1' && col(r, 'note') === 'Joints: vessel-rb'));
ok('the tapped joint has no nuts in the CSV', !csv.some((r) => col(r, 'joint_id') === 'lateral-front-63' && /nuts/.test(col(r, 'sheet'))));
let blob = null, name = '';
const make = URL.createObjectURL;
URL.createObjectURL = (b) => { blob = b; return make.call(URL, b); };
const clickA = HTMLAnchorElement.prototype.click;
HTMLAnchorElement.prototype.click = function () { name = this.download; };
$('instCsv').click();
HTMLAnchorElement.prototype.click = clickA; URL.createObjectURL = make;
const bytes = blob ? new Uint8Array(await blob.arrayBuffer()) : [];
const text = blob ? await blob.text() : '';
ok('Download CSV saves the selected joints as UTF-8 with a byte-order mark', name === 'spm1-install-reference-r1.csv' && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf && parse(text.replace(/^\ufeff/, '')).filter((r) => r[2] === 'vessel-rb').length === 7, name);

// Links, Back, the Study tab and the 3D view.
A.applyLink('#install=lateral-front-63&theme=light');
ok('a link opens a joint’s sheet with every joint selected', A.install.joint === 'lateral-front-63' && A.install.pick.size === 21 && /8 bolts into|bolts into the reducer/.test($('instDoc').textContent));
A.applyLink('#install=kit&pick=none');
ok('pick=none opens the kit with nothing selected', !A.install.joint && A.install.pick.size === 0);
A.applyLink('#install=vessel-bl');
await until(() => location.hash.startsWith('#install=vessel-bl'));
A.openJoint('vessel-lf');
await until(() => location.hash.startsWith('#install=vessel-lf'));
history.back();
ok('Back returns to the joint before', await until(() => A.install.joint === 'vessel-bl'));
key('e');
ok('the view’s letter keys do nothing in Install', !A.state.explode);
[...$('instDoc').querySelectorAll('button')].find((b) => b.textContent === 'Show in the 3D view').click();
await until(() => A.iso.part === 'gaskets');
ok('Show in the 3D view leaves Install and inspects the joint', !A.install.open && A.iso.part === 'gaskets' && A.iso.focus?.userData.label === 'Back–left joint' && shown($('card')) && !shown($('install')));
$('tsInstall').click();
ok('the Install tab comes back to the same sheet', A.install.open && A.install.joint === 'vessel-bl');
$('tsExplore').click();
ok('Study leaves Install', !A.install.open && shown($('card')) && $('tsExplore').getAttribute('aria-current') === 'page');
A.applyLink('#install=kit');
A.applyLink('#part=viewport&piece=left');
ok('a part link closes Install', !A.install.open && A.iso.part === 'viewport');
return finish();
