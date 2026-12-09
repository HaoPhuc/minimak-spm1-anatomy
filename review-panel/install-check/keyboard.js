// After the keys steps: Tab from the Install heading, Enter on a joint, Space on its checkbox. Runs after
// ../strip-check/common.js; the earlier steps left what they saw in window.__kb.
ok('Tab from the Install heading goes to Print first', window.__kb.afterTab === 'instPrint', window.__kb.afterTab);
ok('the focused control shows a focus ring', window.__kb.ring !== 'none', window.__kb.ring);
ok('Enter on a joint in the index opens its sheet, with focus on its title', A.install.joint === 'vessel-rb' && window.__kb.afterEnter === 'H3');
ok('Space on a joint’s checkbox takes it out of the kit', !A.install.pick.has('vessel-rb') && A.install.pick.size === 20);
ok('Escape in Install leaves it open', A.install.open);
return finish();
