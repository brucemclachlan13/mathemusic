# Plan: Deepen the fraction concept (5 features)

Status: **drafted, not approved for implementation.** Produced by the `architect` agent on 2026-09-29. Revisit the open questions below before handing anything to `fullstack-developer`.

Source features (from brainstorm in `IDEAS.md` §1/§2):
1. Rests as fractions
2. Equivalent-fraction challenges
3. Adding fractions via layered instruments ("ensemble mode")
4. Compare bars of different lengths
5. Time-signature framing

---

## Top-level sequencing summary

Recommended order: **F5 → F1 → F2 → (groundwork: multi-track sequencer) → F4 → F3**

| # | Feature | Why here |
|---|---|---|
| 1st | **F5 Time-signature framing** | Zero state change, zero schema change, pure lookup + labels. Ships value in one small PR and produces the vocabulary (`3/4`, `6/8`) that F4's comparison UI and F2's challenge prompts both want to reuse. Doing it last would mean retrofitting labels into two new surfaces. |
| 2nd | **F1 Rests (tri-state cell)** | The schema spine. It touches `types/pattern.ts`, `lib/pattern.ts`, `patternReducer`, `patternSanitize`, `shareCodec`, `BeatCell`, `BarRow`, `App`, plus existing tests. Every later feature renders and mutates cells, so if F1 lands after F2/F3/F4 we rewrite their reducers, grids and tests. **Hard prerequisite for F2, F3, F4.** |
| 3rd | **F2 Equivalent-fraction challenges** | Needs a "sum the active cells as a fraction of a bar" helper that F3 also needs. Must land after F1 so the sum rule ("rests count for position, not for value") is written once, correctly, with tests. No new sequencer work. |
| — | **Groundwork: generalize `useSequencer` to N tracks** | Non-negotiable before F4 or F3. Calling `useSequencer` twice today is a live bug (each instance stops/cancels and re-zeroes the global Transport). |
| 4th | **F4 Compare bars of different lengths** | The cheap way to prove the multi-track sequencer works: two fully independent patterns, no summation across them, no shared bar, no mixing decisions. De-risks the Transport generalization before the expensive feature uses it. |
| 5th | **F3 Ensemble mode** | Heaviest lift, and the only one that consumes everything above: tri-state steps (F1), fraction-sum (F2's lib), multi-track Transport (F4's groundwork), plus its own new problems (per-layer Players, gain staging, combined-fraction display). |

**Why F4 before F3:** both need "N `Tone.Sequence`s on one shared Transport with a per-track playhead," but F4 needs nothing else, while F3 additionally needs layer state design, per-layer sample voicing and summed-fraction UI. Land the sequencer change under the simpler consumer.

---

## Shared groundwork (own steps, not smuggled into a feature)

### G1. `StepValue` tri-state (part of F1, but it is the platform)
- New in `src/types/pattern.ts`:
  - `export type StepValue = 0 | 1 | 2` with named constants `STEP_OFF = 0`, `STEP_ON = 1`, `STEP_REST = 2`.
  - `PatternState.steps: StepValue[]` (was `boolean[]`).
- **Use numbers, not a string union.** Already-deployed builds sanitize with `Boolean(candidate.steps[i])`. With numbers, an old cached PWA build reading a new saved pattern degrades gracefully (rest `2` → plays as on, off `0` → off). With strings, `Boolean('off') === true` turns every cell on. Numbers buy forward-compat for free; readability recovered via constants + a `STEP_LABEL` map.
- Helpers move into `src/lib/pattern.ts` so both `patternReducer` and the later ensemble reducer share them: `createSteps`, `resizeSteps`, and new `cycleStep(value): StepValue` (off → on → rest → off) and `isAudible(value)` / `isCounted(value)`.

### G2. Multi-track `useSequencer`
- `src/audio/useSequencer.ts` currently owns the global Transport: unmount calls `Tone.getTransport().stop()`/`.cancel()`, and the rebuild effect sets `transport.position = 0`. **Two instances on one page will fight** — unmounting grid B stops grid A, resizing grid B re-zeroes grid A mid-bar. F4/F3 must not call `useSequencer` twice.
- New signature, one hook instance per page:
  ```ts
  interface SequencerTrack { id: string; bars: number; beatsPerBar: number; steps: StepValue[]; instrument: InstrumentId; muted?: boolean; }
  useSequencer(tracks: SequencerTrack[], bpm: number): { isPlaying; isLoaded; playheads: Record<string, number | null>; play; stop }
  ```
- Build one `Tone.Sequence` per track, subdivision `` `${track.beatsPerBar}n` ``, each `seq.start(0)`. Different subdivisions on one Transport align by construction — that *is* the polyrhythm, and it's exactly what F4 wants.
- Rebuild key becomes a serialized geometry string across all tracks. **Drop `transport.position = 0` from the rebuild effect**; reset position only in `stop()` — otherwise resizing grid B yanks grid A back to beat 1.
- `playheadIndex: number | null` becomes `playheads: Record<trackId, number | null>`.
- Single-grid `App` keeps working by passing a one-element array.

### Red lines (checked per feature)
- **No feature here requires `setInterval`/`setTimeout` for scheduling.** Everything is Sequence-per-track on one Transport.
- Watch these three spots specifically:
  - F2 "check after one full loop" → `Tone.Transport.scheduleOnce`, never `setTimeout(barDurationMs)`.
  - F4 "play A, then B" alternating demo → `Tone.Transport.schedule`, not a timer.
  - F3 "add layer 2 on the next bar" → `Tone.Transport.scheduleOnce` at the next bar boundary.
- One allowed timer: a purely cosmetic "Correct!" toast auto-dismiss in F2 — visual-only, must be clearly non-audio or `tester-reviewer` will flag it.

---

## F5 — Time-signature framing

- **New:** `src/lib/timeSignature.ts` (+ test) — `timeSignatureFor(beatsPerBar): string | null`, lookup table only. `src/components/TimeSignatureBadge.tsx` (+ test).
- **Changed:** `GridSizeControls.tsx` (recommended placement, one badge next to the stepper), `src/i18n/types.ts` + `locales/en.ts` + `locales/af.ts`.
- **State/audio/PWA:** none.
- **Open question (blocking, small):** mapping is ambiguous — 6 beats/bar is `6/8` *or* `3/4`. Proposed table: `2→2/4, 3→3/4, 4→4/4, 6→6/8, 9→9/8, 12→12/8`, else unlabeled. Needs a yes/no.
- **Tests:** `timeSignature.test.ts` (each mapped value + null for 5/7/11/16); `TimeSignatureBadge.test.tsx`; `GridSizeControls.test.tsx` update.

---

## F1 — Rests as fractions

- **Changed:**
  - `src/types/pattern.ts` — `StepValue`; `PatternAction` `toggleStep` → `{ type: 'cycleStep'; index }` (ship this only in slice 1; a future `setStep` for a rest-tool mode is deferred).
  - `src/lib/pattern.ts`, `src/state/patternReducer.ts` — per G1.
  - `src/lib/patternSanitize.ts` — `toStepValue(raw)` coercion (`true→1, false→0, 1→1, 2→2, else→0`) — the migration point for storage and share links.
  - `src/lib/shareCodec.ts` — see migration section below.
  - `src/components/BeatCell.tsx` — prop `isActive: boolean` → `value: StepValue`; three visual states (on = filled; **rest** = muted fill + rest glyph, distinct from off's dashed border + red X); fraction label renders in **all three** states. **Remove `aria-pressed`** (boolean, can't express tri-state) — put state in the accessible name instead. Don't use `aria-checked="mixed"` (wrong semantic).
  - `src/components/BarRow.tsx`, `BeatGrid.tsx` — `steps: StepValue[]`, rename `onToggleStep` → `onCycleStep`.
  - `src/App.tsx` — `hasActiveBeats` must become `steps.some(s => s !== STEP_OFF)` (currently `.some(Boolean)`, which would wrongly count rests as active).
  - `useSequencer`'s Sequence callback: `if (steps[step] === STEP_ON)` — a rest advances the playhead/highlight but triggers nothing; no new scheduling.
  - Rest glyph as **inline SVG** (like the existing X), avoiding any `vite.config.ts` / `workbox.globPatterns` change.

### Migration — storage
- **Do NOT bump the `mathemusic.library.v1` envelope version or change the key.** Extend `sanitizePattern` with `toStepValue`; it already normalizes every read. Bumping to `version: 2` would make `readLibrary`'s `!== 1` check discard old libraries, and a stale cached PWA build (autoUpdate SW) reading `version: 2` and seeing nothing would overwrite the whole envelope on next save — real data loss.
- Test both directions: old `boolean[]` patterns load correctly; a new build's saved rests don't crash a stale old build (they degrade to audible, since `Boolean(2) === true`).

### Migration — share codec
- Current payload: `1.{bars}.{beatsPerBar}.{inst}.{bpm}.{hex}`, 1 bit/step. Tri-state needs 2 bits/step.
- **Add `SHARE_VERSION_2 = '2'`** with 2-bit packing; keep the v1 decoder path intact and tested. `decodeShare` dispatches on version segment.
- **Encode down-level when possible:** emit v1 if the pattern has no rests, v2 only when a rest exists — keeps old links/builds working for the common case.
- `shareCodec.test.ts` needs frozen literal v1 payload strings as regression fixtures (not just round-trips) — every v1 link in the wild must decode forever.

### Tests
`pattern.test.ts` (cycleStep ordering/wraparound, resizeSteps preserves rests), `patternReducer.test.ts` (rewritten toggle→cycle cases, clear wipes rests), `patternSanitize.test.ts` (legacy boolean upgrade, out-of-range→OFF), `shareCodec.test.ts` (v2 round-trip w/ rests, frozen v1 fixtures, no-rest patterns still encode as v1), `BeatCell.test.tsx` (three states, no `aria-pressed`, fraction visible in all three), `App.test.tsx` (update `aria-pressed` assertions to name-based, add "third tap silences"), `storage.test.ts` (legacy library loads correctly, envelope stays v1). i18n: `en.ts`/`af.ts` gain rest wording; `localeShape.test.ts` covers parity.

### Slice advice
Ship **slice 1 = tap cycles through three states** only. Defer a dedicated "rest tool" mode (single-tap painting of rests) to a follow-up.

---

## F2 — Equivalent-fraction challenges

- **New:**
  - `src/lib/fractionSum.ts` (+ test) — `sumActiveFraction(steps, bars, beatsPerBar): Fraction` (audible cells only; rests contribute position, not value). `addFractions`/`fractionsEqual` added to existing `src/lib/fractions.ts`.
  - `src/constants/challenges.ts` — frozen `CHALLENGES` array, ids only, prose in locale files (same convention as `constants/instruments.ts`).
  - `src/lib/challengeCheck.ts` (+ test) — `evaluateChallenge(challenge, pattern): { status; sum }`, pure.
  - `src/components/practice/ChallengePanel.tsx` (+ test), `PracticePage.tsx` (+ test) — owns its own `useReducer(patternReducer)` + own `useSequencer`; reuses `BeatGrid`/`TransportControls`/`TempoSlider`.
- **Changed:** `src/lib/route.ts` (new `'practice'` route), `SiteFooter.tsx` (nav link), `App.tsx` (render branch; verify the "stop sequencer on leaving app view" effect covers leaving practice too — it currently checks `route !== 'app'`, which needs to become "not a playable route"), i18n additions.
- **State:** local to `PracticePage` (`useState` for challenge index/result + a normal `patternReducer`). Nothing persisted in slice 1.
- **Audio:** ordinary playback. Recommend slice 1 use an explicit **Check** button, not loop-boundary auto-check — zero audio-timing risk.
- **Tests:** `fractionSum.test.ts`, `fractions.test.ts` additions, `challengeCheck.test.ts`, `ChallengePanel.test.tsx` (live region, keyboard reachable), `route.test.ts`/`SiteFooter.test.tsx` updates.
- **Slice advice:** slice 1 = 3–5 hand-authored challenges, explicit Check button, no progress persistence. Full version (generated challenges, difficulty ladder, per-student progress) would use a **new** storage key (`mathemusic.progress.v1`), kept separate from the pattern library.

---

## F4 — Compare bars of different lengths

- **New:** `src/components/compare/ComparePage.tsx` (+ test) — two side-by-side panes, reuses `BeatGrid`/`BarRow`/`BeatCell` unchanged (this is why the sequencer generalization matters — the grid components are already pane-agnostic, the *hook* wasn't). `ComparePane.tsx` (+ test) — heading, beats-per-bar stepper, F5's `TimeSignatureBadge`, F2's running-sum readout, one `BeatGrid`.
- **Changed:** `useSequencer` (per G2 — this is the feature that forces it), `route.ts`/`SiteFooter.tsx`/`App.tsx` (new `'compare'` route + same playable-route fix as F2), i18n.
- **State:** two independent `useReducer(patternReducer, …)` instances in `ComparePage` (no new reducer needed). One shared `bpm` (a single Transport has one tempo — explicitly a feature, not a limitation, since equal tempo is what makes the 3/4-vs-3/8 comparison valid). Optional mute flags per pane via track list, not mount/unmount.
- **Persistence/codec:** **out of scope for slice 1** — saving/sharing a two-grid comparison would need a third codec version and a two-pattern library schema; defer as its own feature if wanted.
- **Tests:** `useSequencer` gets its **first test ever** here (mock `tone`: one Sequence per track with right subdivision, all started at 0, rebuild on geometry change, disposal on unmount, `stop()` zeroes position, muted track doesn't trigger) — flagged as the single highest-value new test in the whole plan. Plus `ComparePane.test.tsx`, `ComparePage.test.tsx` (editing pane A doesn't mutate pane B), route/footer test updates.
- **Slice advice:** slice 1 = 1 bar per pane, synchronized playback only, no save/share.

---

## F3 — Ensemble mode (adding fractions via layered instruments)

- **New:**
  - `src/state/ensembleReducer.ts` (+ test) — **a new reducer, not an extension of `PatternState`** (keeps this feature's slice 1 free of any storage/codec change):
    ```ts
    interface EnsembleLayer { id: string; instrument: InstrumentId; steps: StepValue[] }
    interface EnsembleState { bars: number; beatsPerBar: number; bpm: number; layers: [EnsembleLayer, EnsembleLayer] }
    ```
    Reuses `createSteps`/`resizeSteps`/`cycleStep` from `lib/pattern.ts`.
  - `src/components/ensemble/EnsemblePage.tsx` (+ test), `EnsembleLayerRow.tsx` (+ test) — reuses `InstrumentPicker` + `BeatGrid`.
  - `src/components/ensemble/FractionSumReadout.tsx` (+ test) — `a/n + b/n = c/n`, built on F2's fraction-sum helpers; rendered as real accessible text (not `aria-hidden` like `FractionLabel`).
- **Changed / real finding:** `src/audio/players.ts` — `Tone.Players` gives **one Player per instrument id**; two layers on the *same* instrument hitting the same beat produce one voice and can truncate each other. **Recommend slice 1 enforces distinct instruments per layer** (also arguably better pedagogy — distinct timbres make the addition audible) rather than building per-layer `Players` instances now.
  - `useSequencer` — one track per layer, same subdivision if layers share `beatsPerBar`; gives per-layer playhead for free, same code path as F4.
  - `route.ts`/`SiteFooter.tsx`/`App.tsx`, i18n additions.
- **State:** all local to `EnsemblePage` via `useReducer(ensembleReducer, …)`. No persistence in slice 1.
- **Audio:** two tracks, same Transport, both `.start(0)` — exact simultaneity by construction, no timers. Gain: two samples at once run hotter; slice 1 can accept default `toDestination()` gain, add `Tone.Gain`/`player.volume` later if it clips (not a dynamics processor — that would smear the transients the exercise depends on).
- **Migration:** none — deliberately deferred; a later "save an ensemble" would get its own storage key and share prefix, untouched from `p=` links/pattern library.
- **Tests:** `ensembleReducer.test.ts` (per-layer isolation, `setBeatsPerBar` resizes both layers, preserves rests), `fractionSum` additions for cross-layer addition including the over-1 case (`3/4 + 2/4 = 5/4` — decide what the UI shows), `FractionSumReadout.test.tsx`, `EnsembleLayerRow.test.tsx`, `EnsemblePage.test.tsx`, `useSequencer` multi-track test extended for two same-geometry tracks.
- **Slice advice:** slice 1 = exactly 2 layers, shared bars/beatsPerBar, distinct instruments enforced, sum readout, no persistence. Full version = N layers, per-layer beats-per-bar, mute/solo, per-layer volume, save/share.

---

## i18n impact (all five need keys; `en.ts` canonical, `af.ts` must update in the same change or `localeShape.test.ts` fails)

| Feature | New sections/keys |
|---|---|
| F5 | `timeSignature: { badgeLabel, ariaLabel }` |
| F1 | `beatCell.label` signature changes (`isActive: boolean` → `state: StepValue`); new `beatCell.stateOn/stateOff/stateRest`; reworded `grid.tapPrompt`; new `grid.restHint` |
| F2 | new `practice: { pageTitle, prompt, runningSum, check, next, feedbackCorrect, feedbackUnder, feedbackOver, challengeTitles }`; `footer.practice` |
| F4 | new `compare: { pageTitle, paneHeading, sumReadout, playBoth, muteLeft, muteRight, explainer }`; `footer.compare` |
| F3 | new `ensemble: { pageTitle, layerHeading, sumEquation, clearLayer, sameInstrumentWarning }`; `footer.ensemble` |

Interpolated strings stay functions, not templates, per the existing convention (locale can reorder args).

---

## Open questions / decisions needed before implementation

1. **Time-signature mapping table (F5)** — which beat-counts get a name (6 = 6/8 or 3/4?). Blocking but trivial.
2. **F1 backward-compat approach** — OK with no storage-envelope version bump and the down-level share-link encoding (v1 emitted when no rests, v2 only when rests present)?
3. **F3 same-instrument constraint** — OK requiring two *distinct* instruments per layer in slice 1, deferring true per-layer audio players?
4. **Footer nav growth** — Play/Practice/Compare/Ensemble/About/Resources = 6 links on a mobile-first footer once F2+F4+F3 all ship. Needs a design decision (grouped nav / segmented control) before the first of these routes lands.
5. **Shared tempo across F4's two panes** — confirmed as intentional (one Transport, one BPM), not a limitation — sign off that this is acceptable pedagogically.
6. **Sum-over-1 display (F2/F3)** — what the UI shows when active beats sum past a full bar (improper fraction vs. mixed number vs. a callout).
7. **Rests contribute 0 to fraction sums** — stated explicitly here as the pedagogical choice (they occupy a slot but don't count toward the sum); confirm this is the intended reading before it's tested and locked in.

---

## Key files this touches

`src/types/pattern.ts`, `src/lib/pattern.ts`, `src/lib/fractions.ts`, `src/lib/patternSanitize.ts`, `src/lib/shareCodec.ts`, `src/lib/storage.ts`, `src/lib/route.ts`, `src/state/patternReducer.ts`, `src/state/useHashRoute.ts`, `src/audio/useSequencer.ts`, `src/audio/players.ts`, `src/components/BeatCell.tsx`, `BarRow.tsx`, `BeatGrid.tsx`, `FractionLabel.tsx`, `GridSizeControls.tsx`, `SiteFooter.tsx`, `src/App.tsx`, `src/i18n/types.ts`, `src/i18n/locales/en.ts`, `src/i18n/locales/af.ts`, `src/constants/limits.ts`, `src/constants/instruments.ts`. No `vite.config.ts` changes expected in any of the five features.

---

*Drafted by the `architect` agent from the brainstorm in `IDEAS.md`. When picking this up for real, follow the agent workflow in `CLAUDE.md` (architect → fullstack-developer → tester-reviewer → scribe), starting with the open questions above.*
