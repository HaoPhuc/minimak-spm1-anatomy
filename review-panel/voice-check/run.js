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
ok('asking a question while inspecting keeps inspection open', A.iso.part === 'viewport' && A.iso.apart);
ok('the answer is shown in the voice bar', !$('voiceAnswer').hidden && $('voiceAnswer').textContent.includes('rotary vane pump'));

cmd = A.voiceCommand('How many TF coils are there?');
ok('a count question uses the part count', cmd.answer.partId === 'tf' && cmd.answer.answer.includes('8'));

cmd = A.voiceCommand('How many PF coils are there?');
ok('PF count does not collide with TF coils', cmd.answer.partId === 'pfInner' && cmd.answer.answer.includes('4'));

cmd = A.voiceCommand('What does the divertor do?');
ok('an uncovered question says so instead of inventing', cmd.answer.sources.length === 0 && cmd.answer.answer.includes('does not cover'));

cmd = A.voiceCommand('What is the TF coil current?');
ok('a spec question returns the spec row, not the purpose', cmd.answer.partId === 'tf' && cmd.answer.answer.includes('40 A'));

cmd = A.voiceCommand('What is a knife edge?');
ok('glossary definitions answer terminology questions', cmd.answer.answer.toLowerCase().includes('sharp ring'));

cmd = A.voiceCommand('What does UHV mean?');
ok('two-letter/short acronyms answer glossary questions', cmd.answer.answer.includes('10⁻⁹'));

cmd = A.voiceCommand('What spanner fits the viewport bolts?');
ok('sub-part sheets answer spanner size instead of connections', cmd.answer.answer.includes('13 mm'));

cmd = A.voiceCommand('What O-ring does KF40 use?');
ok('KF40 O-ring question returns AS568-326 instead of vessel ring', cmd.answer.answer.includes('AS568-326'));

cmd = A.voiceCommand('How does the TF coil attach to the vessel?');
ok('join descriptions answer attachment questions', cmd.answer.answer.includes('copper former'));

cmd = A.voiceCommand('How does a run work?');
ok('run guide answers operating sequence questions', cmd.answer.answer.includes('Pump down') && cmd.answer.answer.includes('magnetic field'));

cmd = A.voiceCommand('Does it have a Rogowski coil?');
ok('upgrade list answers not-drawn options accurately', cmd.answer.answer.toLowerCase().includes('rogowski') && cmd.answer.answer.toLowerCase().includes('upgrade'));

cmd = A.voiceCommand('How many eV is the plasma?');
ok('unit-based how-many returns temperature rather than part count', cmd.answer.partId === 'plasma' && cmd.answer.answer.includes('1–5 eV'));

cmd = A.voiceCommand('Is there an RF option?');
ok('short acronym RF finds the RF drive option', cmd.answer.answer.includes('RF'));

cmd = A.voiceCommand('What gas is used?');
ok('a question about another topic is not forced onto the selected part', cmd.answer.partId === 'plasma' && cmd.answer.answer.includes('N₂'));

cmd = A.voiceCommand('Inspect it');
ok('a pronoun command targets the part just discussed', cmd.action === 'inspect' && A.iso.part === 'plasma');

cmd = A.voiceCommand('Inspect the PF coils');
ok('inspecting PF coils opens pfInner, not TF coils', cmd.action === 'inspect' && A.iso.part === 'pfInner');

cmd = A.voiceCommand('Open help');
ok('open help is not hijacked by active part context', cmd.action === 'help');

cmd = A.voiceCommand('Hide the ghost');
ok('hide ghost toggles ghost context instead of hiding the part', cmd.action === 'ghost' && !A.iso.context && !A.hidden.has('pfInner'));
A.voiceCommand('Show ghost');

cmd = A.voiceCommand('Show overview');
ok('show overview resets to home even with a part inspected', cmd.action === 'home' && !A.iso.part);

cmd = A.voiceCommand('Open this joint');
ok('open this joint opens a vessel joint cleanly', cmd.action === 'joint' && !!A.iso.joint);
cmd = A.voiceCommand('Next step');
ok('next step advances disassembly/joint steps', cmd.action === 'stepDisassembly' && A.iso.step === 2);
cmd = A.voiceCommand('Close the joint');
ok('closing an open joint reports closed instead of error', cmd.action === 'joint' && !A.iso.joint && $('voiceState').textContent.includes('joint closed'));

cmd = A.voiceCommand('please stop');
ok('please stop closes voice instead of selecting E-stop', cmd.action === 'close' && $('voiceBar').hidden && A.state.select !== 'estop');

cmd = A.voiceCommand('piranha gauge');
ok('ASR phonetic confusion still resolves Pirani gauge', cmd.action === 'select' && A.state.select === 'gauge');

cmd = A.voiceCommand('first TF coil');
ok('ordinal piece command resolves the first TF coil', cmd.action === 'select' && cmd.partId === 'tf' && !!cmd.pieceLabel);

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

// Verify TTS cleans scientific symbols and derivations.
const spoken = window.SPM1_VOICE.formatForSpeech('Leak tested to 10⁻⁹ mbar; N₂ or He; Ø8.4 mm (μ₀·400, derived)');
ok('speech formatter verbalises scientific notation cleanly', spoken.includes('10 to the minus 9') && spoken.includes('nitrogen') && spoken.includes('diameter 8.4 millimetres') && !spoken.includes('μ₀'));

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
