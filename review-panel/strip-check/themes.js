// Four themes: Colour is the lab workspace. The white Colour, Industrial studio and Observatory have gone.
const names = { lab: 'Colour', greyscale: 'Greyscale', blueprint: 'Blueprint', dark: 'Hologram' };
ok('the menu offers the four themes only', [...$('looks').querySelectorAll('[data-look]')].map((b) => b.dataset.look).join() === Object.keys(names).join());
const windingAngles = {};
for (const [theme, name] of Object.entries(names)) {
  $('bLook').click();
  ok(name + ': menu opens', shown($('looks')) && $('bLook').getAttribute('aria-expanded') === 'true');
  const b = $('looks').querySelector('[data-look="' + theme + '"]');
  b.focus(); b.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 })); await sleep(300);
  ok(name + ': pick applies and names the theme', document.documentElement.dataset.theme === theme && $('lookName').textContent === name && b.getAttribute('aria-checked') === 'true');
  ok(name + ': pick closes and returns focus', $('looks').hidden && document.activeElement === $('bLook'));
  const winding = document.querySelector('.winding');
  // Every theme but Hologram shows the winding plate.
  ok(name + ': winding diagram visibility', shown(winding) === ['lab', 'greyscale', 'blueprint'].includes(theme));
  if (shown(winding)) windingAngles[theme] = new DOMMatrix(getComputedStyle(winding).transform).b;
}
ok('Colour, Greyscale and Blueprint share the clockwise torus tilt', windingAngles.lab > 0 && windingAngles.lab === windingAngles.greyscale && windingAngles.lab === windingAngles.blueprint);
// A mouse click leaves focus on the launcher: Esc must work there too.
$('bLook').focus(); $('bLook').dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 })); key('Escape');
ok('Esc from launcher closes menu', $('looks').hidden && document.activeElement === $('bLook'));
if (!$('looks').hidden) $('bLook').click();
$('bLook').click(); key('Escape');
ok('Esc from a theme closes and returns focus', $('looks').hidden && document.activeElement === $('bLook'));
$('bLook').click(); $('strip').querySelector('.brand').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
ok('outside press closes and returns focus from menu', $('looks').hidden && document.activeElement === $('bLook'));
$('bHelp').click();
ok('Controls explains the tool bar and Blueprint fold, with no 360° button', $('inspBody').textContent.includes('The tool bar over the view') && !$('inspBody').textContent.includes('360°') && $('inspBody').textContent.includes('Blueprint title-block chevron: click, Enter or Space'));
return finish();

