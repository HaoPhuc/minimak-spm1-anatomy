// Voice commands and grounded answers for the SPM1 anatomy page.
//
// This file is deliberately free of DOM and three.js code: it turns a spoken
// transcript into one validated action, or answers a question from the part
// documentation already loaded by parts.js. index.html performs the action
// with the same functions its buttons and keys use. Loaded as a classic
// script, like parts.js, so the page still opens straight from file://.
(function (root) {
  'use strict';

  // What people actually say, including the names speech recognisers tend to
  // produce. Longest match wins, so "pump port" beats "pump" and
  // "toroidal field coils" beats "coils".
  const ALIASES = {
    vessel: ['vessel quarters', 'vacuum vessel', 'vacuum chamber', 'torus chamber', 'chamber', 'vessel', 'quarters', 'elbows', 'elbow'],
    joints: ['joint flanges', 'conflat flanges', 'cf flanges', 'flanges', 'flange'],
    gaskets: ['copper gaskets', 'copper gasket', 'gaskets', 'gasket', 'seals', 'seal'],
    lateral: ['lateral ports', 'side ports', 'lateral port', 'side port'],
    viewport: ['viewing ports', 'viewports', 'viewport', 'view ports', 'view port', 'windows', 'window'],
    diagPorts: ['top and bottom ports', 'diagnostic ports', 'diag ports', 'top ports', 'bottom ports'],
    tf: ['toroidal field coils', 'toroidal field coil', 'toroidal coils', 'tf coils', 'tf coil', 'tf magnets', 'ring magnets', 't f coils', 'tee eff coils'],
    pfInner: ['inner pf coils', 'inner poloidal field coils', 'pf1', 'pf2', 'pf 1', 'pf 2', 'p f 1', 'p f 2', 'pf one', 'pf two'],
    satellite: ['satellite pf coils', 'satellite coils', 'satellite coil', 'outer pf coils'],
    solenoid: ['central solenoid', 'solenoid'],
    former: ['central former', 'centre former', 'center former', 'former'],
    plasma: ['glow discharge plasma', 'glow discharge', 'plasma', 'glow'],
    electrode: ['discharge electrodes', 'electrodes', 'electrode', 'anode', 'anodes'],
    hv: ['hv supply and leads', 'high voltage supply', 'hv supply', 'h v supply', 'high voltage leads'],
    pumpPort: ['pump port', 'vacuum port'],
    hose: ['bellows pump line', 'pump line', 'bellows line', 'bellows', 'hose'],
    pump: ['rotary vane pump', 'vacuum pump', 'pump'],
    stack: ['gauge and gas stack', 'gas stack', 'gauge stack', 'stack'],
    gauge: ['vacuum gauge', 'pressure gauge', 'pirani gauge', 'convectron', 'gauge'],
    needle: ['gas inlet valve and line', 'gas inlet valve', 'needle valve', 'gas valve', 'inlet valve'],
    laser: ['laser diagnostics window', 'laser window', 'laser port', 'laser'],
    probe: ['langmuir probe', 'probe'],
    camera: ['webcam', 'camera'],
    spectro: ['spectrometer and fibre', 'spectrometer and fiber', 'spectrometer', 'spectroscope', 'fibre', 'fiber'],
    table: ['optical table', 'breadboard', 'table'],
    posts: ['corner posts and clamps', 'corner posts', 'posts', 'clamps', 'post'],
    psu: ['coil power supplies', 'power supplies', 'power supply', 'supplies', 'psu'],
    drawer: ['control drawer', 'controls drawer', 'drawer'],
    estop: ['emergency stop', 'e stop', 'estop'],
  };

  const STOP = new Set([
    'the', 'a', 'an', 'is', 'are', 'was', 'were', 'does', 'do', 'did', 'of', 'to', 'in', 'on', 'for',
    'and', 'or', 'me', 'please', 'this', 'that', 'it', 'its', 'what', 'why', 'how', 'when', 'where',
    'which', 'who', 'can', 'you', 'tell', 'about', 'with', 'from', 'into', 'there', 'more', 'used', 'use', 'work', 'works',
  ]);

  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[’']/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function singular(word) {
    if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
    if (word.length > 3 && word.endsWith('ses')) return word.slice(0, -2);
    if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
    return word;
  }

  function tokens(text) {
    return normalize(text).split(' ').filter(Boolean).map(singular)
      .filter((word) => word.length > 2 && !STOP.has(word));
  }

  function namesFor(part) {
    const names = [part.name, ...(ALIASES[part.id] || [])];
    // "Inner PF coils (PF1, PF2)" should also answer to the name without the
    // parenthesis, and "Langmuir probe (option)" to "langmuir probe".
    names.push(part.name.replace(/\([^)]*\)/g, ' '));
    return [...new Set(names.map(normalize).filter(Boolean))];
  }

  // Score one candidate name against the transcript. An exact phrase is
  // decisive; otherwise most of its distinctive words must be present, so a
  // half-heard command does not fly the camera to the wrong part.
  function nameScore(transcript, name) {
    if (!name) return 0;
    if (` ${transcript} `.includes(` ${name} `)) return 100 + name.length;
    const wanted = tokens(name);
    if (!wanted.length) return 0;
    const spoken = new Set(tokens(transcript));
    const overlap = wanted.filter((word) => spoken.has(word)).length;
    return overlap ? (overlap / wanted.length) * 80 : 0;
  }

  function matchPart(transcript, parts) {
    const clean = normalize(transcript);
    let best = null;
    for (const part of parts || []) {
      const score = Math.max(...namesFor(part).map((name) => nameScore(clean, name)), 0);
      if (!best || score > best.score) best = { part, score };
    }
    return best && best.score >= 50 ? best.part : null;
  }

  // Pieces are named by where they sit ("Left viewport (webcam)"), so the
  // label with and without its parenthesis are both spoken forms.
  function matchPiece(transcript, pieces) {
    const clean = normalize(transcript);
    let best = null;
    for (const piece of pieces || []) {
      const forms = [piece.label, piece.label.replace(/\([^)]*\)/g, ' ')];
      const score = Math.max(...forms.map((form) => nameScore(clean, normalize(form))), 0);
      if (!best || score > best.score) best = { piece, score };
    }
    // A piece must beat a plain part match ("left viewport" over "viewport"),
    // which the length bonus in nameScore already gives it.
    return best && best.score >= 100 ? best.piece : null;
  }

  const QUESTION = /^(what|why|how|when|where|who|which|explain|describe|tell me|can you explain|is there|are there)\b/;

  function parseCommand(rawTranscript, parts, pieces, contextId) {
    const transcript = normalize(rawTranscript);
    if (!transcript) return { action: 'none', transcript };
    const has = (pattern) => pattern.test(transcript);
    let part = matchPart(transcript, parts);
    const piece = matchPiece(transcript, pieces);
    // "Inspect it", "take it apart", "what does this do": the part already
    // selected or being inspected is the obvious target.
    if (!part && !piece && contextId
        && /\b(it|this|that|them|those|inspect|hide|unhide|detach|remove|apart|attach|open|show|focus)\b/.test(transcript)) {
      part = (parts || []).find((candidate) => candidate.id === contextId) || null;
    }
    const target = {
      partId: piece ? piece.part : part ? part.id : null,
      pieceLabel: piece ? piece.label : null,
    };

    if (has(/\b(stop listening|close voice|voice off|never mind|nevermind)\b/) || transcript === 'stop' || transcript === 'close') {
      return { action: 'close', transcript };
    }
    if (has(/\b(help|what can i say|voice commands|commands)\b/) && !part) {
      return { action: 'help', transcript };
    }
    // Questions first: "what does the pump do" must not select-and-stop, and
    // "how many TF coils are there" is answered from the sheets.
    if (QUESTION.test(transcript)) {
      return { action: 'question', question: rawTranscript, ...target, transcript };
    }
    // "Don't explode it" must never explode it.
    if (has(/\b(do not|dont|never)\b/) && !has(/\b(do not|dont|never) (worry|mind)\b/)) {
      return { action: 'cancelled', transcript };
    }
    if (has(/\b(stop exploding|unexplode)\b/)) {
      return { action: 'explode', on: false, transcript };
    }
    if (has(/\b(put it back together|put everything back|reassemble everything)\b/)) {
      return { action: 'reassemble', transcript };
    }
    if (has(/\b(explode|exploded view|take the machine apart|take it all apart)\b/)) {
      // "Explode the TF coils" means that part apart, not the whole machine.
      if (part && !has(/\b(machine|device|everything|all)\b/)) {
        return { action: 'apart', ...target, transcript };
      }
      return { action: 'explode', on: true, transcript };
    }
    if (has(/\b(assemble the machine|put the machine back together|machine back together|unexplode)\b/)) {
      return { action: 'explode', on: false, transcript };
    }
    if (has(/\bcutaway\b/)) {
      return { action: 'cutaway', on: !has(/\b(off|remove|close|hide)\b/), transcript };
    }
    if (has(/\b(next piece|next one)\b/)) return { action: 'stepPiece', step: 1, transcript };
    if (has(/\b(previous piece|prev piece|last piece)\b/)) return { action: 'stepPiece', step: -1, transcript };
    if (has(/\b(all pieces|every piece|show all)\b/)) return { action: 'allPieces', transcript };
    if (has(/\b(open this joint|open the joint)\b/)) return { action: 'joint', on: true, ...target, transcript };
    if (has(/\b(close the joint)\b/)) return { action: 'joint', on: false, transcript };
    if (has(/\b(zoom in|closer)\b/) && !part) return { action: 'zoom', factor: 1.35, transcript };
    if (has(/\b(zoom out|further away|farther away)\b/) && !part) return { action: 'zoom', factor: 1 / 1.35, transcript };
    const view = transcript.match(/\b(?:look from|view from|show me the|go to the)?\s*(front|back|left|right|top|above|below|bottom|underneath|three quarter|isometric)\s*(?:view|side)?\b/);
    if (view && (has(/\b(look|view|side|from)\b/) || /^go to( the)? (front|back|left|right|top|above|below|bottom)$/.test(transcript)) && !piece) {
      // The page's views are named iso, front, right, back, left, top and bottom.
      const name = { above: 'top', below: 'bottom', underneath: 'bottom', 'three quarter': 'iso', isometric: 'iso' }[view[1]] || view[1];
      return { action: 'view', view: name, transcript };
    }
    if (has(/\b(rotate|turn|spin)\b/)) {
      const left = has(/\b(left|anticlockwise|counterclockwise)\b/);
      const up = has(/\bup\b/);
      const down = has(/\bdown\b/);
      return {
        action: 'rotate',
        dx: up || down ? 0 : left ? -48 : 48,
        dy: up ? -32 : down ? 32 : 0,
        transcript,
      };
    }
    if (has(/\b(done|back to the assembly|leave inspection|stop inspecting)\b/)) {
      return { action: 'done', transcript };
    }
    if (has(/\b(home|reset|overview|whole machine|whole device|start over)\b/) && !part) {
      return { action: 'home', transcript };
    }
    if (part || piece) {
      if (has(/\b(take apart|apart|disassemble|break down|separate into)\b/)) {
        return { action: 'apart', ...target, transcript };
      }
      if (has(/\b(put back|attach|reassemble|put together|back together)\b/)) {
        return { action: 'attach', ...target, transcript };
      }
      if (has(/\b(unhide|show again|bring back)\b/)) return { action: 'unhide', ...target, transcript };
      if (has(/\bhide\b/)) return { action: 'hide', ...target, transcript };
      if (has(/\b(inspect|analyse|analyze|examine|detach|remove|isolate|look closely|open)\b/)) {
        return { action: 'inspect', ...target, transcript };
      }
      if (has(/\b(go to|focus|zoom to|zoom in on|centre on|center on)\b/)) {
        return { action: 'focus', ...target, transcript };
      }
      // "Show the pump", "find the gasket", or just "the pump".
      return { action: 'select', ...target, transcript };
    }
    if (has(/\b(back)\b/)) return { action: 'back', transcript };
    return { action: 'unknown', transcript };
  }

  // The answerable material: each part's purpose, practical notes, spec rows,
  // piece rows and connections, exactly as the Part record already shows them.
  function chunksFor(parts) {
    const byId = new Map((parts || []).map((part) => [part.id, part]));
    const chunks = [];
    for (const part of parts || []) {
      if (part.count != null) {
        chunks.push({
          partId: part.id, title: `${part.name} — count`,
          text: `There ${part.count === 1 ? 'is' : 'are'} ${part.count} × ${part.name} on the machine.`,
          sources: part.sources || [], kind: 'count',
        });
      }
      if (part.what) {
        chunks.push({
          partId: part.id, title: part.name, text: part.what,
          sources: part.sources || [], kind: 'what',
        });
      }
      if (part.know) {
        chunks.push({
          partId: part.id, title: `${part.name} — practical notes`, text: part.know,
          sources: part.sources || [], kind: 'know',
        });
      }
      for (const [label, value, source] of part.specs || []) {
        chunks.push({
          partId: part.id, title: `${part.name} — ${label}`,
          text: `${label}: ${value}.`,
          sources: /^S\d+$/.test(source || '') ? [source] : [],
          kind: 'spec',
        });
      }
      for (const [pieceName, rows] of Object.entries(part.pieces || {})) {
        for (const [label, value, source] of rows || []) {
          chunks.push({
            partId: part.id, title: `${pieceName} — ${label}`,
            text: `${pieceName}, ${label}: ${value}.`,
            sources: /^S\d+$/.test(source || '') ? [source] : [],
            kind: 'piece',
          });
        }
      }
      const connected = (part.connects || []).map((id) => byId.get(id)?.name).filter(Boolean);
      if (connected.length) {
        chunks.push({
          partId: part.id, title: `${part.name} — connections`,
          text: `${part.name}: connected to ${connected.join(', ')}.`,
          sources: part.sources || [], kind: 'connects',
        });
      }
    }
    return chunks;
  }

  function answerQuestion(rawQuestion, parts, selectedId) {
    const question = normalize(rawQuestion);
    const mentioned = matchPart(question, parts);
    const wanted = new Set(tokens(question));
    // The selected part is the subject only when the question points at it
    // ("what does this do?") or asks for more. "What gas is used?" asked
    // while the TF coils are selected is not a question about the coils.
    const pointsAtSelection = /\b(it|this|that|they|them|those|more)\b/.test(question);
    const focusId = mentioned ? mentioned.id : pointsAtSelection ? selectedId || null : null;
    // Everyday words for the sheet labels: "how strong" asks for a field
    // rating, "how hot" for a temperature, "how big" for a size.
    const SYNONYMS = {
      strong: ['field', 'rating'], strength: ['field', 'rating'],
      hot: ['temperature'], heat: ['temperature'],
      big: ['size', 'radius', 'ring', 'tube'], large: ['size', 'radius'],
      made: ['material', 'former'], material: ['former'],
      where: ['location', 'position', 'placement'],
      pressure: ['vacuum', 'mbar'], voltage: ['drive', 'supply'],
      turns: ['winding'], weight: ['mass'], colour: ['glow'], color: ['glow'],
      safe: ['check'], safety: ['check'], careful: ['check'],
    };
    const rawWords = new Set(question.split(' '));
    for (const word of [...wanted, ...rawWords]) for (const extra of SYNONYMS[word] || []) wanted.add(extra);
    if (rawWords.has('connect') || rawWords.has('connected')) { wanted.add('connected'); wanted.add('connection'); }
    const asksPurpose = /\b(what does|what is .* for|purpose|why)\b/.test(question)
      || /\bdo(es)?\b.*\bdo\b/.test(question);
    const asksConnection = /\b(connect|attach|joined|fits|mounted)\b/.test(question);
    const asksCount = /\bhow many\b/.test(question);
    const asksPractical = /\b(safe|safety|check|careful|before|practical|notes?)\b/.test(question);

    const ranked = chunksFor(parts)
      .map((chunk) => {
        const titleTokens = tokens(chunk.title);
        const textTokens = tokens(chunk.text);
        let score = 0;
        for (const word of wanted) {
          if (titleTokens.includes(word)) score += 4;
          if (textTokens.includes(word)) score += 1;
        }
        if (focusId && chunk.partId === focusId) score += 12;
        if (asksPurpose && chunk.kind === 'what' && chunk.partId === focusId) score += 10;
        if (asksConnection && chunk.kind === 'connects' && chunk.partId === focusId) score += 16;
        if (asksPractical && chunk.kind === 'know' && chunk.partId === focusId) score += 8;
        // A count answers "how many" and nothing else; without this it wins
        // every question that merely names the part.
        if (chunk.kind === 'count') score += asksCount && chunk.partId === focusId ? 14 : -18;
        if (chunk.kind === 'connects' && !asksConnection) score -= 8;
        return { chunk, score };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score);

    if (!ranked.length || ranked[0].score < 5 || (focusId && ranked[0].chunk.partId !== focusId && ranked[0].score < 12)) {
      return {
        answer: 'The material on this page does not cover that yet. Try naming a part, such as “what does the vacuum pump do?”',
        partId: focusId, sources: [], title: null,
      };
    }
    const best = ranked[0].chunk;
    return {
      answer: best.text,
      partId: best.partId,
      sources: [...new Set(best.sources)],
      title: best.title,
    };
  }

  root.SPM1_VOICE = { ALIASES, normalize, matchPart, matchPiece, parseCommand, answerQuestion };
})(typeof window !== 'undefined' ? window : globalThis);
