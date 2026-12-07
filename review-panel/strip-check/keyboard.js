ok('keyboard tree selects a named row in place', document.activeElement?.matches('.ti') && A.state.select === document.activeElement.dataset.part && !A.iso.part);
key('i'); await settled();
ok('I opens the selected part', A.iso.part === A.state.select && A.tab() === 'part');
$('bDone').focus(); $('bDone').click(); await settled();
ok('Done restores focus to Inspect', !A.iso.part && document.activeElement === $('bInspectSelected'));
$('bClearSelected').click();
ok('clear returns focus to Study', !A.state.select && document.activeElement === $('tsExplore'));
return finish();
