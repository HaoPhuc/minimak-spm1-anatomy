# Voice checks

Scenarios for [`../shot.mjs`](../shot.mjs), run in headless Chrome; each prints a line per thing
checked, `PASS` or `FAIL`. From the repository's root:

```bash
node review-panel/shot.mjs . review-panel/voice-check/checks.json review-panel/voice-check/out
```

Speech recognition itself needs a microphone and a browser speech service, so the checks feed
transcripts through `__spm1.voiceCommand`, the same entry point recognition uses, and assert what
the page does: go to, inspect, take apart, a grounded question with sources, a count, a spec row, a question that must not be forced onto the
selected part, an uncovered question, a pronoun command, a negated command, exploding a named part,
reassembling, explode, reset, a view from below, an unheard command, and the typed fallback in the voice bar, and that Esc there closes only the bar, plus 2-letter acronyms, context-pronoun guards, inspection-preserving Q&A, glossary/sub-part/join/run/upgrade retrieval, ASR phonetic confusions, speech formatting, and offline-mocked LLM provider integration (Gemini, OpenAI, Anthropic Claude, OpenRouter, custom/local endpoints, custom user guidance, hybrid routing, multi-step scene actions, guided tours, and HTTP error fallback). Desktop
and phone, 59 checks each including the no-console-errors line. `out/` is not committed.
