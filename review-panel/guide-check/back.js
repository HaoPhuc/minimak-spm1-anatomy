// Loading a part while the record is folded must preserve the reader's panel preference.
$('tsExplore').click();
await until(() => !location.hash.includes('part='));
A.setPanel('insp', false);
const panelsBefore = localStorage.getItem('spm1-panels');
A.inspect('pump');
await until(() => location.hash.includes('part=pump'));
ok('inspection temporarily opens the folded record', A.panels.insp && shown($('inspPanel')));
ok('inspection preserves the saved panel preference', localStorage.getItem('spm1-panels') === panelsBefore);
history.back();
ok('Back restores the assembly and folded record', await until(() => !A.iso.part && !A.state.select && !A.panels.insp));
return finish();
