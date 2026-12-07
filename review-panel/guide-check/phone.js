// The example uses the standard phone inspection menu and sheet drawer.
$('toDiagram').click();
$('bMore').click();
ok('More exposes Take apart on the phone', $('bMore').getAttribute('aria-expanded') === 'true' && shown($('bApart')));
$('bApart').click();
ok('Take apart operates on the example piece', A.iso.apart && A.iso.focus?.userData.label.startsWith('Left viewport'));
if ($('bSheetUp').getAttribute('aria-expanded') !== 'true') $('bSheetUp').click();
ok('the expanded drawer contains the exact flange sheet', $('bSheetUp').getAttribute('aria-expanded') === 'true' && shown(document.querySelector('#sheetList .screen')) && $('sheetList').textContent.includes('Viewport flange'));
return finish();
