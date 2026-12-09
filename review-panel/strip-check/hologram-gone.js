// The Hologram is gone (last in commit bc66486): a saved 'dark' theme, a system set to dark and an old #theme=dark link
// all open in Colour, and nothing of the hologram's HUD, aurora or plasma textures is left on the page.
const root = document.documentElement, mode = window.__holoMode;
ok(mode + ': the system is set to dark', matchMedia('(prefers-color-scheme: dark)').matches);
ok(mode + ': the page opens in Colour', root.dataset.theme === 'light' || (!root.dataset.theme && $('lookName').textContent === 'Colour'), (root.dataset.theme || '-') + ' ' + $('lookName').textContent);
ok(mode + ': no theme class from before first paint', !root.classList.contains('holo') && !root.classList.contains('greyscale') && !root.classList.contains('blueprint'), root.className);
if (mode === 'saved') ok('a saved Hologram is saved again as Colour', localStorage.getItem('spm1-theme') === 'light', localStorage.getItem('spm1-theme'));
ok(mode + ': the menu offers Colour, Greyscale and Blueprint only', [...$('looks').querySelectorAll('[data-look]')].map(b => b.dataset.look).join() === 'light,greyscale,blueprint');
ok(mode + ': nothing animates the page root', getComputedStyle(root).animationName === 'none' && root.getAnimations().length === 0);
await sleep(1800);
ok(mode + ': no plasma textures are baked', !(root.getAttribute('style') || '').includes('blob:'));
const top = document.querySelector('.top');
ok(mode + ': the toolstrip has no aurora field', !/radial-gradient|url\(/.test(getComputedStyle(top, '::after').backgroundImage + getComputedStyle(top, '::before').backgroundImage));
A.applyLink('#theme=greyscale'); await settled();
ok('a link can still pick Greyscale', root.dataset.theme === 'greyscale' && $('lookName').textContent === 'Greyscale');
A.applyLink('#theme=dark'); await settled();
ok('an old #theme=dark link opens Colour', root.dataset.theme === 'light' && $('lookName').textContent === 'Colour' && !root.classList.contains('holo'));
A.applyLink('#theme=night'); await settled();
ok('an old #theme=night link still opens Blueprint', root.dataset.theme === 'blueprint');
A.applyLink('#part=viewport&piece=left&theme=dark'); await settled();
ok('a part link with theme=dark opens the part in Colour', A.iso.part === 'viewport' && root.dataset.theme === 'light', A.iso.part + ' ' + root.dataset.theme);
return finish();
