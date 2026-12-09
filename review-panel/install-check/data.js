// The joint data against the model and the sheets, and the kit's arithmetic. Runs after ../strip-check/common.js.
const J = window.SPM1_JOINTS, D = window.SPM1_DOCS;
const byId = new Map(J.JOINTS.map((j) => [j.id, j]));
const line = (ids, doc, sect) => A.kitOf(ids).find((L) => L.doc === doc && (!sect || L.sect === sect));
const piece = (part, label) => (A.piecesOf.get(part) || []).find((p) => p.userData.label === label);
const subsOf = (pc) => { const s = new Set(); pc?.traverse((o) => { if (o.isMesh && o.userData.sub) s.add(o.userData.sub); }); return s; };

ok('21 joints, each with a unique stable ID', J.JOINTS.length === 21 && byId.size === 21 && J.JOINTS.every((j) => /^[a-z0-9-]+$/.test(j.id)));
ok('every joint has two named ends, a group, a size and a status gap list', J.JOINTS.every((j) => j.ends.length === 2 && j.ends.every((e) => e.length > 3) && J.GROUPS.some((g) => g.id === j.group) && j.size && j.gaps.length >= 3));
ok('the release is marked Reference only', J.RELEASE.status === 'Reference only' && /Not an approved procedure/.test(J.RELEASE.statusNote));
const missing = [];
for (const j of J.JOINTS) {
  for (const [p, l] of j.pieces) if (!piece(p, l)) missing.push(`${j.id} piece ${l}`);
  if (!piece(...j.show)) missing.push(`${j.id} show`);
  for (const k of j.kit) {
    if (!D.SUBDOCS[k.doc]) missing.push(`${j.id} sheet ${k.doc}`);
    else for (const r of k.rows) if (!D.SUBDOCS[k.doc].rows.some((x) => x[0] === r)) missing.push(`${j.id} row ${k.doc}.${r}`);
    if (!subsOf(piece(k.from[0], k.from[1])).has(k.from[2])) missing.push(`${j.id} drawn ${k.from.join('|')}`);
  }
}
ok('every joint names drawn pieces, drawn sub-parts and sheet rows that exist', !missing.length, missing.slice(0, 6).join('; '));
// Where one drawn sub-part holds several joints' hardware (3 DN40 gaskets), the joints' shares add up to it.
const shares = new Map();
for (const j of J.JOINTS) for (const k of j.kit) { const key = k.from.join('|'); shares.set(key, (shares.get(key) || 0) + k.qty); }
const off = [...shares].filter(([key, n]) => (+(/^(\d+) /.exec(key.split('|')[2]) || [0, 1])[1]) !== n);
ok('each drawn sub-part is counted once: the shares add up to its drawn count', !off.length, off.map(([k, n]) => `${k}=${n}`).join('; '));

// The right–back joint: drawn as two flange pieces and a gasket, needing one gasket and 20 bolts and nuts.
const rb = byId.get('vessel-rb');
const rbMeshes = rb.pieces.map(([p, l]) => piece(p, l)).filter(Boolean);
ok('the right–back joint is drawn as three pieces (two flanges and a gasket)', rbMeshes.length === 3 && rb.pieces.filter(([p]) => p === 'joints').length === 2);
ok('the right–back joint rolls up once: 1 gasket, 20 bolts, 20 nuts', line(['vessel-rb'], 'gasket-160')?.total === 1 && line(['vessel-rb'], 'bolts-160')?.total === 20 && line(['vessel-rb'], 'nuts-160')?.total === 20 && A.kitOf(['vessel-rb']).length === 3);
const rbBolts = rb.kit.find((k) => k.doc === 'bolts-160');
const rbRows = Object.fromEntries(D.SUBDOCS['bolts-160'].rows.filter((r) => rbBolts.rows.includes(r[0])).map((r) => [r[0], r]));
ok('its bolts: Ø8.4 mm holes from S9, M8 or 5/16-24 as a standard reference, M8 × 55 mm derived',
  /Ø8\.4/.test(rbRows['Holes they pass'][1]) && rbRows['Holes they pass'][2] === 'S9' && /M8 or 5\/16-24/.test(rbRows.Thread[1]) && rbRows.Thread[2] === 'std' && /M8 × 55 mm/.test(rbRows.Length[1]) && rbRows.Length[2] === 'derived');
const vessel = J.JOINTS.filter((j) => j.group === 'vessel').map((j) => j.id);
ok('four vessel joints: 4 gaskets, 80 bolts, 80 nuts', line(vessel, 'gasket-160')?.total === 4 && line(vessel, 'bolts-160')?.total === 80 && line(vessel, 'nuts-160')?.total === 80);

// The front port's zero-length reducer against the left port's direct viewport.
const kinds = (id) => byId.get(id).kit.map((k) => `${k.doc}×${k.qty}`).join(' ');
ok('the left viewport bolts straight on: DN100CF gasket, 16 bolts, 16 nuts', kinds('lateral-left') === 'gasket-100×1 bolts-100×16 nuts-100×16');
ok('the front port to its reducer matches it', kinds('lateral-front') === kinds('lateral-left'));
ok('the reducer to the DN63CF viewport is a second joint: a DN63CF gasket and 8 bolts into tapped holes, no nuts', kinds('lateral-front-63') === 'gasket-63×1 bolts-tapped-63×8');
const front = A.kitOf(['lateral-front', 'lateral-front-63']);
ok('the front stack needs two gaskets of two sizes and no DN63CF nuts', front.length === 5 && front.filter((L) => L.kind === 'single-use').length === 2 && !front.some((L) => L.doc === 'nuts-63'));

// KF joints: a centring ring with its O-ring and a clamp, and no copper or bolts.
const kf = J.JOINTS.filter((j) => j.kind === 'KF').map((j) => j.id);
ok('three KF joints', kf.join(' ') === 'stack-gauge kf-pump-port kf-pump-inlet');
ok('a KF16 joint takes one centring ring and O-ring and one clamp', kinds('stack-gauge') === 'kf-ring-16×1 kf-clamp×1');
ok('the KF kit: 2 KF40 rings, 1 KF16 ring, 3 clamps, no gaskets', line(kf, 'kf-ring-40')?.total === 2 && line(kf, 'kf-ring-16')?.total === 1 && line(kf, 'kf-clamp')?.total === 3 && !A.kitOf(kf).some((L) => /gasket|bolts|nuts/.test(L.doc)));
ok('a KF ring is fitted hardware with its O-ring size from S6', byId.get('stack-gauge').kit[0].kind === 'fitted' && D.SUBDOCS['kf-ring-16'].rows.find((r) => r[0] === 'O-ring')[2] === 'S6');

// Options are kept apart: the probe's kit counts under Options only.
const all = J.JOINTS.map((j) => j.id);
ok('the optional probe’s kit is listed under Options, apart from fitted hardware', A.kitOf(all).filter((L) => L.sect === 'option').every((L) => L.joints.join() === 'port-probe') && line(all, 'gasket-40', 'single-use').joints.every((id) => id !== 'port-probe'));
const sumAll = A.kitOf(all).reduce((n, L) => n + L.total, 0), sumJoints = J.JOINTS.reduce((n, j) => n + j.kit.reduce((m, k) => m + k.qty, 0), 0);
ok('the kit for all joints adds up to the sum of the joints', sumAll === sumJoints, `${sumAll} vs ${sumJoints}`);
return finish();
