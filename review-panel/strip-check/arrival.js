if (location.hash.includes('part=tf')) {
  ok('a shared part opens its record and inspection tools', A.iso.part === 'tf' && A.tab() === 'part' && [...$('rowPart').children].some(shown));
} else {
  ok('Study opens the index and overview together', A.panels.tree && A.panels.insp && shown($('search')) && shown($('tree')) && A.tab() === 'machine');
  ok('the overview links to a worked viewport example', !!document.querySelector('#viewportExample a[href*="piece=left"]'));
  ok('the overview retains the plan locator', shown(document.querySelector('.machine-plan')) && document.querySelector('.plan-caption').textContent.includes('table front'));
}
return finish();
