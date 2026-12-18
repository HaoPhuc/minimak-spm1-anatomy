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
$('voiceBar').hidden = false;

// --- LLM Voice Assistant, Guidance & Advanced Commands (mocked fetch, zero network) ---
const L = window.SPM1_LLM;
ok('SPM1_LLM exposes top AI providers and presets',
  !!L && ['builtin', 'gemini', 'openai', 'anthropic', 'openrouter', 'custom'].every((k) => !!L.PROVIDERS[k])
  && Object.keys(L.GUIDANCE_PRESETS).length >= 4);

const sysPrompt = L.buildSystemPrompt({
  docs: window.SPM1_DOCS,
  joints: window.SPM1_JOINTS,
  scene: { selectedPart: 'tf', theme: 'lab' },
  presetId: 'technician',
  customGuidance: 'Always mention torque data status.',
});
ok('system prompt grounds specs, joints, scene snapshot, and user guidance',
  sysPrompt.includes('40 A') && sysPrompt.includes('AS568-326') && sysPrompt.includes('Awaiting owner data')
  && sysPrompt.includes('Always mention torque data status.') && sysPrompt.includes('"selectedPart":"tf"'));

const validated = L.validatePlan(
  '```json\n{"say":"Done.","sources":["S1","S1"],"actions":[{"action":"inspect","partId":"pump"},{"action":"bogus","partId":"nope"},{"action":"setSpread","value":99},{"action":"theme","theme":"hologram"}],"focusPartId":"notAPart"}\n```',
  window.SPM1_DOCS, [], window.SPM1_JOINTS,
);
ok('plan validator parses fenced JSON, drops invalid actions, and clamps values',
  validated.say === 'Done.' && validated.sources.length === 1
  && validated.actions.length === 3 && validated.actions[1].value === 2.5
  && validated.actions[2].theme === 'dark' && validated.focusPartId === null);

// Open AI drawer via UI button, configure provider & custom guidance, and verify layout & key hygiene.
$('bVoiceAI').click();
await settled();
ok('AI button opens the setup & guidance panel', !$('voiceAIPanel').hidden && R($('voiceBar')).width <= innerWidth && R($('voiceBar')).right <= innerWidth + 1);

$('aiProvider').value = 'gemini';
$('aiProvider').dispatchEvent(new Event('change'));
$('aiApiKey').value = 'test-key-session-only';
$('aiApiKey').dispatchEvent(new Event('input'));
$('aiGuidance').value = 'Answer like a fusion lab coach in 2 sentences.';
$('aiGuidance').dispatchEvent(new Event('input'));
ok('API key stays in sessionStorage unless Remember key is checked',
  sessionStorage.getItem('spm1-voice-ai-key') === 'test-key-session-only'
  && !localStorage.getItem('spm1-voice-ai-key'));
ok('header AI badge reflects active provider', $('bVoiceAI').dataset.connected === 'true' && $('bVoiceAI').textContent.includes('Gemini'));

// Esc closes AI panel first while keeping voice bar open.
$('aiGuidance').focus();
$('aiGuidance').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
ok('Esc closes AI panel before closing voice bar', $('voiceAIPanel').hidden && !$('voiceBar').hidden);

// Mock window.fetch across Gemini, Anthropic tool_use, and HTTP 401 fallback tests.
const origFetch = window.fetch;
let mockCalls = 0;
try {
  window.fetch = async (url, init) => {
    mockCalls++;
    const body = JSON.parse(init.body || '{}');
    if (String(url).includes(':generateContent')) {
      const userTurn = body.contents[body.contents.length - 1].parts[0].text;
      if (userTurn.includes('magnets')) {
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: JSON.stringify({
            say: 'Isolated the magnet group in Blueprint view. The eight TF coils carry 40 amps continuous.',
            sources: ['S1', 'S4'],
            actions: [
              { action: 'isolateGroup', group: 'magnets' },
              { action: 'theme', theme: 'blueprint' },
              { action: 'select', partId: 'tf' },
            ],
          }) }] } }],
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (userTurn.includes('copper gasket')) {
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: JSON.stringify({
            say: 'Highlighting the viewport copper gasket and keeping its specification sheet.',
            sources: ['S9'],
            actions: [{ action: 'unhideAll' }, { action: 'showSubpart', partId: 'viewport', subLabel: 'copper gasket', keepSheet: true }],
          }) }] } }],
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response(JSON.stringify({
        candidates: [{ content: { parts: [{ text: JSON.stringify({
          say: 'Starting a 2-step vacuum tour.',
          sources: ['S1', 'S7'],
          tour: [
            { say: 'Beat 1: The rotary vane pump evacuates the chamber.', actions: [{ action: 'inspect', partId: 'pump' }], pauseMs: 4000 },
            { say: 'Beat 2: Next we open the vessel joint reference.', actions: [{ action: 'openJointById', jointId: 'vessel-rb', in3d: false }], pauseMs: 4000 },
          ],
        }) }] } }],
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (String(url).includes('/v1/messages')) {
      return new Response(JSON.stringify({
        content: [{ type: 'tool_use', name: 'spm1_assistant', input: {
          say: 'Claude switched back to Colour view.',
          sources: ['S2'],
          actions: [{ action: 'theme', theme: 'lab' }, { action: 'home' }],
        } }],
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify({ error: { message: 'Bad key' } }), { status: 401 });
  };

  // Hybrid mode keeps simple local command synchronous without calling fetch.
  const localFast = A.voiceCommand('Reset');
  ok('hybrid routing runs simple Reset synchronously without LLM latency', localFast.action === 'home' && mockCalls === 0);

  // Compound advanced command routes to mocked Gemini and applies multi-step actions.
  const compound = A.voiceCommand('Isolate the magnets, switch to blueprint, and explain the TF coils');
  ok('compound command routes asynchronously to LLM', compound.action === 'llm' && !!compound.promise);
  await compound.promise;
  await settled();
  ok('mocked LLM executes isolateGroup, theme, and grounded answer',
    A.hidden.has('pump') && !A.hidden.has('tf')
    && document.documentElement.dataset.theme === 'blueprint'
    && A.state.select === 'tf'
    && $('voiceAnswer').textContent.includes('40 amps'));

  // Sub-part focus action via LLM.
  const subRun = A.voiceCommand('Show me the copper gasket on the viewport');
  await subRun.promise;
  await settled();
  ok('LLM showSubpart frames the sub-part with Show me', !!A.iso.show && A.iso.part === 'viewport' && !A.hidden.has('pump'));

  // Guided tour via LLM + Next step + Stop tour.
  const tourRun = A.voiceCommand('Give me a tour of the pumping system');
  await tourRun.promise;
  await settled();
  ok('LLM guided tour executes beat 1 and shows tour controls', !$('voiceTour').hidden && A.iso.part === 'pump' && $('voiceTourStatus').textContent.includes('1 of 2'));
  $('bVoiceTourNext').click();
  await settled();
  ok('tour Next advances to beat 2 and opens joint reference', A.install.open && A.install.joint === 'vessel-rb' && $('voiceTourStatus').textContent.includes('2 of 2'));
  $('bVoiceTourStop').click();
  ok('Stop tour clears tour bar cleanly', $('voiceTour').hidden);

  // Switch provider to Anthropic Claude and verify tool_use structured output handling.
  $('aiProvider').value = 'anthropic';
  $('aiProvider').dispatchEvent(new Event('change'));
  const claudeRun = A.voiceCommand('Explain how to return to colour view and reset');
  await claudeRun.promise;
  await settled();
  ok('Anthropic Claude tool_use response executes scene actions cleanly',
    !A.install.open && document.documentElement.dataset.theme === 'lab' && !$('voiceAnswer').textContent.includes('Error'));

  // Error fallback: switch to OpenAI (mock returns 401) and verify seamless fallback to local parser.
  $('aiProvider').value = 'openai';
  $('aiProvider').dispatchEvent(new Event('change'));
  const errRun = A.voiceCommand('What does the rotary vane pump do?');
  const errRes = await errRun.promise;
  await settled();
  ok('HTTP 401 falls back cleanly to local voice parser without crashing',
    !!errRes.llmError && A.state.select === 'pump' && $('voiceAnswer').textContent.includes('rotary vane pump'));
} finally {
  window.fetch = origFetch;
  $('bAIKeyClear').click();
  $('aiProvider').value = 'builtin';
  $('aiProvider').dispatchEvent(new Event('change'));
  $('aiGuidance').value = '';
  $('aiGuidance').dispatchEvent(new Event('input'));
  if (!$('voiceAIPanel').hidden) $('bVoiceAI').click();
  A.voiceCommand('show all parts');
  A.voiceCommand('Reset');
  A.voiceCommand('show the gasket');
}
$('voiceBar').hidden = false; // open again for the screenshot

return finish();
