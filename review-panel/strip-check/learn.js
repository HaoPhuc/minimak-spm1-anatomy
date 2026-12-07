$('tHelp').click();
ok('Controls opens the keyboard reference', A.tab() === 'help' && shown($('inspPanel')) && shown(document.querySelector('#inspBody table.keys')));
ok('PDF links to downloadable guide', $('aManual').getAttribute('href') === 'docs/user-guide.pdf' && $('aManual').hasAttribute('download'));
const size = document.querySelector('[data-fk="scale:1.5"]');
size.focus(); size.click();
ok('changing text size updates the radio and keeps keyboard focus', document.activeElement.dataset.fk === 'scale:1.5' && document.activeElement.getAttribute('aria-checked') === 'true');
$('tSources').click();
ok('Sources opens the cited references', A.tab() === 'sources' && shown($('src-S9')));
return finish();
