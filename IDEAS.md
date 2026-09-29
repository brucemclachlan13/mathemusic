# Ideas for MatheMusic

A running list of possible directions beyond the current POC. Nothing here is committed — this is raw material for prioritizing next steps. Grouped by theme, roughly ordered within each group from smallest-lift to biggest.

---

## 1. Deepen the fraction/rhythm teaching

The core hook is "tap a beat, see its fraction." These push that connection further.

- **Note-value framing, not just position fractions.** Right now every cell shows *where* it sits in the bar (`3/4`). A parallel mode could label *durations* — quarter note = `1/4`, eighth note = `1/8` — so kids connect the fraction to how long a sound lasts, not just when it starts. This is the more standard "fractions in music" lesson (whole/half/quarter/eighth notes as a fraction wall).
- **Simplification quiz mode.** The grid already shows `=1/2` under `2/4`. A lightweight "quiz" toggle could hide the simplified hint and ask the learner to tap the equivalent fraction, turning the existing feature into an active check-for-understanding instead of a passive label.
- **Fraction wall / number line view.** A secondary visualization (a horizontal bar split into the current bar's beats, stacked against halves/thirds/quarters) reusing the same `fractions.ts` logic, to show equivalence visually alongside the grid.
- **Compare two patterns side by side.** Useful for teaching "same rhythm, different subdivision" (e.g. 4 beats vs. 8 beats covering the same bar) — show both grids stacked with shared playhead, so the eighth-notes-vs-quarter-notes relationship is audible and visible at once.
- **Odd/compound meters.** Currently beats-per-bar is a free stepper (1–16), which already permits non-power-of-2 subdivisions like 3, 5, 6, 7 — worth explicitly calling out in the UI/lesson copy as compound or irregular meter examples (e.g. 6/8 feel) rather than leaving it implicit.
- **"Build this pattern" challenges.** A small library of target patterns (shown only as fraction labels, not pre-filled) that the learner reconstructs by tapping — turns the grid into a puzzle rather than a free sandbox. Could ship as bundled read-only patterns distinct from "My Patterns."

## 2. Rhythm/music features

- **Per-beat velocity or accent.** Tap once for normal hit, tap again for accent (louder / different sample), tap a third time to clear — teaches strong/weak beat concepts (which pairs naturally with meter/fraction teaching) without adding a new control, just extending `BeatCell`'s cycle.
- **Multiple instrument tracks/layers per pattern.** Today one instrument plays the whole grid. Letting 2–3 instruments each own a row (e.g. claps on the downbeats, maracas on the off-beats) turns it into a simple layered groove box and makes the "which beats are on" question richer.
- **Swing/shuffle amount.** A second slider that nudges off-beats late, a classic rhythm-education concept and a natural `Tone.Transport.swing` hook.
- **Count-in.** 1–2 bars of a metronome click before playback starts, so the tempo is established before the pattern's own sound (helps timing comprehension, and is a small `Tone.Sequence` addition).
- **Visual metronome / bar markers.** A persistent beat-1 marker or bar-boundary tick independent of which cells are active, so longer patterns (multi-bar) are easier to track visually during playback.
- **Record-a-sound instrument (deferred in POC scope).** The README explicitly excludes custom sound recording for now; worth revisiting later via `MediaRecorder` once the instrument-sample pipeline (`audio/players.ts`) is generalized enough to accept a user-provided buffer.
- **Fix the Finger Piano placeholder.** Already flagged as a known gap — source or record a real mbira sample and swap it into `players.ts`.

## 3. Sharing, library, and social (still no-account, no-server)

- **QR code for Share links.** The share link already encodes the whole pattern with no server; rendering it as a QR code (client-side, e.g. a small canvas QR generator) makes classroom hand-off trivial — a teacher's screen shows a code, students scan it on their phones.
- **Export pattern as audio.** Render the loop via `Tone.Offline` and let the user download a short WAV/MP3 of their pattern — shareable outside the app, and a nice artifact for a lesson portfolio.
- **Export/import the whole library as a file.** A JSON export/import of `mathemusic.library.v1` (already just localStorage) gives a manual "backup" and a way to move patterns to a new device/browser without needing real cloud sync — much smaller lift than accounts.
- **Pattern thumbnails in "My Patterns."** A tiny static rendering of the grid pattern next to each saved name, so the list is recognizable at a glance instead of by name only.
- **Tagging/categorizing saved patterns** (e.g. "warm-up," "homework," by time signature) once the library grows past a handful of items — still local-only, just richer metadata in the existing storage record.

## 4. Classroom / educator features (bigger scope — would need a product decision, not just a build)

These cut against the current "no accounts, no multi-user" scope note in the README, so they're listed as *possible future direction* rather than near-term:

- **Teacher-authored pattern sets distributed via link,** reusing the share-codec mechanism rather than requiring accounts — a teacher shares one link per exercise, no login for students.
- **Printable worksheet mode.** A print stylesheet that renders the current grid with blank cells and fraction labels only, for an offline paper version of the same exercise.
- **Simple progress self-check**, entirely client-side (e.g. "patterns you've built today," stored locally) — deliberately short of real accounts/sync, more a local streak/log than a gradebook.

## 5. Accessibility and reach

- **Keyboard navigation of the grid** (arrow keys to move focus between cells, space/enter to toggle) — the existing tests already check `aria-*` attributes and click/keyboard behavior on `BeatCell`; extending that to grid-wide roving focus would make the whole sequencer usable without a mouse/touch.
- **Screen-reader-friendly playback announcements** (e.g. "beat 3 of 4" announced via a live region as the playhead advances), valuable both for accessibility and for reinforcing the fraction concept audibly for learners who benefit from redundant coding.
- **Colorblind-safe active/inactive beat states** — verify the on/off and playhead-highlight states don't rely on hue alone.
- **High-contrast / reduced-motion modes**, respecting `prefers-reduced-motion` for the instrument icon animations and playhead highlight.
- **Larger tap targets / a "kid mode" layout** with bigger cells and simplified controls, given the target audience likely includes young children.

## 6. Technical / PWA polish

- **True offline-first caching** of instrument samples via the service worker (`vite-plugin-pwa`), so the app is fully usable with zero network after first install, including all 5 instrument sounds.
- **Home-screen icon polish and splash screens** per-platform (iOS/Android have different PWA icon/splash conventions) — currently just a basic manifest per the scaffold.
- **Haptic feedback on tap** (`navigator.vibrate`) for the beat grid on supported devices, reinforcing the tactile "you just placed a beat" moment.
- **Undo/redo for grid edits**, since `patternReducer` already centralizes state transitions — an undo stack could be a relatively small addition on top of the existing reducer.
- **Remaining South African languages.** The i18n structure now exists and covers English, Afrikaans, and isiXhosa (the latter two are machine-drafted first passes awaiting native-speaker review); the other 8 official South African languages are the natural next step, each needing the same curriculum/fraction-terminology care already flagged in the existing locale files.

## 7. Stretch / exploratory

- **Visual "fraction pie" per bar** shown alongside the grid — a circular bar view (like a clock face) where active beats are pie slices, giving a second geometric representation of the same fractions the linear grid already shows.
- **Simple ear-training mode**: play two patterns, ask "which one is the `3/4` pattern?" — reuses existing playback/pattern infra as a listening quiz rather than a building exercise.
- **Tempo-matching game**: given a target BPM, tap along and get scored on accuracy — a light rhythm-game layer using the same `Tone.Transport` clock already driving playback.

---

*This file is a brainstorm, not a roadmap — nothing here is scheduled. When picking an item up for real, route it through the agent workflow in `CLAUDE.md` (architect → fullstack-developer → tester-reviewer → scribe) like any other feature.*
