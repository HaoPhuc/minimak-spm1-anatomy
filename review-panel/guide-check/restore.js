// Follow a documented connection, then return to the piece and its sheet.
const flange = document.querySelector('#viewportExample a[href*="viewport-flange"]');
flange.click();
await until(() => A.iso.focus && A.state.pins.some(p => p.sub === 'Viewport flange'));
const left = A.iso.focus;
const mate = id => document.querySelector('#inspBody .joins [data-fk="link:' + id + '"]');
ok('the example locates the left DN100CF flange and lateral port', left?.userData.label.startsWith('Left viewport') && mate('lateral')?.parentElement.textContent.includes('DN100CF'));
const sheet = document.querySelector('#sheetList .screen');
const holes = [...sheet.querySelectorAll('tr')].find(row => row.textContent.includes('8.4 mm'));
ok('the flange gives a hole size and its S9 source', holes?.querySelector('button.ref')?.textContent === 'S9');
const leftAddress = location.hash;
mate('camera').click();
await until(() => location.hash.includes('part=camera'));
ok('the camera connection opens its own record', A.iso.part === 'camera' && A.tab() === 'part');
history.back();
await until(() => A.iso.focus === left);
ok('Back restores the left piece, its sheet and record', location.hash.includes('part=viewport') && leftAddress.includes('piece=left') && A.iso.focus === left && A.state.pins.some(p => p.sub === 'Viewport flange') && A.tab() === 'part');
return finish();
