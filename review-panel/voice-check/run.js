// Voice commands, driven through the same entry point speech recognition uses.
// Recognition itself needs a microphone and a browser speech service, so the
// checks feed transcripts in and assert what the page does with them.
A.voice.speak = false;
ok('voice button is on the top bar', shown($('bVoice')) && !!$('bVoice').closest('.top'));
ok('voice bar starts hidden', $('voiceBar').hidden);

let cmd = A.voiceCommand('Go to the toroidal field coils');
ok('go to selects the TF coils without inspecting', cmd.action === 'focus' && A.state.select === 'tf' && !A.iso.part);

cmd = A.voiceCommand('Inspect the vacuum pump');
ok('inspect opens the pump', cmd.action === 'inspect' && A.iso.part === 'pump');

cmd = A.voiceCommand('Take apart the viewports');
ok('take apart inspects and separates a viewport', cmd.action === 'apart' && A.iso.part === 'viewport' && A.iso.apart);

cmd = A.voiceCommand('What does the rotary vane pump do?');
ok('a question is answered from the pump record', cmd.action === 'question' && cmd.answer.partId === 'pump' && cmd.answer.sources.length > 0);
ok('the answer is shown in the voice bar', !$('voiceAnswer').hidden && $('voiceAnswer').textContent.includes('rotary vane pump'));

cmd = A.voiceCommand('How many TF coils are there?');
ok('a count question uses the part count', cmd.answer.partId === 'tf' && cmd.answer.answer.includes('8'));

cmd = A.voiceCommand('What does the divertor do?');
ok('an uncovered question says so instead of inventing', cmd.answer.sources.length === 0 && cmd.answer.answer.includes('does not cover'));

cmd = A.voiceCommand('What is the TF coil current?');
ok('a spec question returns the spec row, not the purpose', cmd.answer.partId === 'tf' && cmd.answer.answer.includes('40 A'));

cmd = A.voiceCommand('What gas is used?');
ok('a question about another topic is not forced onto the selected part', cmd.answer.partId === 'plasma' && cmd.answer.answer.includes('N₂'));

cmd = A.voiceCommand('Inspect it');
ok('a pronoun command targets the selected part', cmd.action === 'inspect' && A.iso.part === 'plasma');

cmd = A.voiceCommand("Don't explode it");
ok('a negated command does nothing', cmd.action === 'cancelled' && !A.state.explode);

cmd = A.voiceCommand('Explode the TF coils');
ok('exploding a named part takes that part apart', cmd.action === 'apart' && A.iso.part === 'tf' && !A.state.explode);

cmd = A.voiceCommand('Put it back together');
ok('put it back together reassembles', cmd.action === 'reassemble' && !A.iso.apart);

cmd = A.voiceCommand('Explode the machine');
ok('explode works by voice', cmd.action === 'explode' && A.state.explode && !A.iso.part);

cmd = A.voiceCommand('Reset');
ok('reset returns to the whole machine', cmd.action === 'home' && !A.state.explode && !A.state.select);

cmd = A.voiceCommand('Look from below');
ok('look from below turns to the bottom view', cmd.action === 'view' && cmd.view === 'bottom');

cmd = A.voiceCommand('flibberty gibbet');
ok('an unheard command changes nothing', cmd.action === 'unknown' && !A.state.select && !A.iso.part);

// The typed fallback in the bar runs the same commands.
$('voiceBar').hidden = false;
$('voiceText').value = 'show the gasket';
$('voiceForm').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
ok('typing in the voice bar selects the gasket', A.state.select === 'gaskets');

// Esc on a button in the bar closes the bar and nothing else.
$('bVoiceSpeak').focus();
$('bVoiceSpeak').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
ok('Esc in the voice bar closes it and keeps the selection', $('voiceBar').hidden && A.state.select === 'gaskets');
$('voiceBar').hidden = false; // open again for the screenshot

return finish();
