Guidance for Claude Code when working in this repository.

---

## Agent workflow

For non-trivial work (a new feature, a UI page, a bug with an unclear root cause), use the agents in `.claude/agents/` in this order: `architect` → `fullstack-developer` → `tester-reviewer` → `scribe`. Go back to `fullstack-developer` if `tester-reviewer` finds blocking issues. For a one-line fix or a question, skip the pipeline.

1. **`architect`** (read-only): plans which components/modules change, any new state shape, and how it fits the existing Tone.js sequencer/grid architecture. No backend or schema changes at this stage — this is a frontend-only PWA.
2. **`fullstack-developer`**: implements in React + TypeScript, following the docs below. Despite the name (kept for consistency with other projects), there's no backend yet — this agent owns the full frontend: components, Tone.js audio logic, and PWA config.
3. **`tester-reviewer`** (read-only): runs `npm run build` and `npm run lint` (and `npm test` once a test suite exists), and reviews for correctness, audio-timing conventions (Tone.Transport/Tone.Sequence only — no `setInterval`/`setTimeout` for scheduling), and general code quality.
4. **`scribe`**: updates docs. Translation keys are not applicable yet — this app is English-only for the POC. If/when multilingual support is added, this step should add keys to whatever i18n structure is in place at that time.

---