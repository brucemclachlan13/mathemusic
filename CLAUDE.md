Guidance for Claude Code when working in this repository.

---

## Agent workflow

For non-trivial work (a new feature, a UI page, a bug with an unclear root cause), use the agents in `.claude/agents/` in this order: `architect` → `fullstack-developer` → `tester-reviewer` → `scribe`. Go back to `fullstack-developer` if `tester-reviewer` finds blocking issues. For a one-line fix or a question, skip the pipeline.

1. **`architect`** (read-only): plans which components/modules change, any new state shape, and how it fits the existing Tone.js sequencer/grid architecture. No backend or schema changes at this stage — this is a frontend-only PWA.
2. **`fullstack-developer`**: implements in React + TypeScript, following the docs below. Despite the name (kept for consistency with other projects), there's no backend yet — this agent owns the full frontend: components, Tone.js audio logic, and PWA config. New or changed logic (reducers, `src/lib/*`, non-trivial components) must come with Vitest/RTL tests in the same change — tests are not optional follow-up.
3. **`tester-reviewer`** (read-only): runs `npm run build`, `npm run lint`, and `npm test`, and reviews for correctness, audio-timing conventions (Tone.Transport/Tone.Sequence only — no `setInterval`/`setTimeout` for scheduling), and general code quality. A feature without meaningful test coverage is a blocking finding, same as a failing build.
4. **`scribe`**: updates docs. The app has hand-rolled i18n (no library): key shape lives in `src/i18n/types.ts`, content in `src/i18n/locales/*.ts`. `en.ts` is the canonical source of truth — every other locale is type-checked against its shape, and `src/i18n/localeShape.test.ts` is the safety net that catches a missing/mistyped key even before `tsc` would. Adding a language is one new locale file plus one new entry in `src/i18n/languages.ts`'s `AVAILABLE_LANGUAGES` registry — nothing else needs to change. Any new component with user-facing text should consume `useTranslation()` rather than hardcoding English; keep this note current as more languages are added instead of reintroducing a stale "not applicable" note.

---

## Testing

Vitest + React Testing Library, configured in `vite.config.ts` (`test` block) with jsdom and `src/test/setup.ts` (jest-dom matchers, manual `afterEach(cleanup)` since `test.globals` is left `false`). Run with `npm test` (single run) or `npm run test:watch`.

Test files sit next to the code they cover (`Foo.ts` → `Foo.test.ts`). Prioritize pure logic (`src/lib/*`, `src/state/patternReducer.ts`) and component behavior/accessibility (rendered output, `aria-*`, click/keyboard interactions) over implementation details. This is treated as essential going forward, the same way it is in the DataDam project — every new feature ships with tests, not as a follow-up.

---