const run = $('runOverview');
ok('the phone returns to the run heading', A.tab() === 'machine' && document.activeElement === run);
const part = run.nextElementSibling.querySelector('button.part-picture');
part.scrollIntoView({ block: 'center' });
const rect = R(part);
ok('a run picture is a reachable touch target', rect.height >= 44 && rect.width >= 44 && part.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)));
ok('run cards fit the phone width', document.documentElement.scrollWidth <= innerWidth);
return finish();
