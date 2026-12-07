// Standalone inspection controls on the piece reached from the worked example.
const piece = A.iso.focus;
$('bNext').click(); await until(() => A.iso.focus !== piece);
ok('Next moves to a different viewport', !!A.iso.focus && A.iso.focus !== piece);
$('bApart').click();
$('bStepNext').click();
ok('Take apart and Next show the step caption', A.iso.apart && A.iso.step === 1 && shown($('stepCap')));
ok('the shared link records the selected piece and diagram step', await until(() => location.hash.includes('piece=') && location.hash.includes('step=1')));
$('bDone').click();
ok('Done returns to the selected viewport record', !A.iso.part && A.state.select === 'viewport' && A.tab() === 'part');
return finish();
