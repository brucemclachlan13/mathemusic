# MatheMusic

MatheMusic is a proof-of-concept web app that teaches fraction concepts through rhythm — you tap out a beat on a grid, each beat is labelled with its fraction of the bar, and you play it back with a choice of instrument sounds. It's a from-scratch modernization of an older PHP app of the same name, rebuilt as a frontend-only React + TypeScript PWA (installable on a phone, no server or account required).

## Running it locally

You need [Node.js](https://nodejs.org/) installed. Then, from the project folder:

```
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. The page reloads automatically as the code changes.

## What it does

- **Beat grid** — 1 to 4 bars, each with 1 to 16 beats per bar (adjust with the "Bars" and "Beats per bar" steppers). Tap any beat cell to turn it on or off.
- **Fraction labels** — every beat cell shows its fraction of the bar (e.g. beat 3 of a 4-beat bar shows `3/4`). If that fraction simplifies (e.g. `2/4`), a smaller `=1/2` hint appears underneath.
- **Instruments** — pick one of five sounds (Clapping, Drums, Finger Piano, Kudu Horn, Maracas) from the row of animated icons. Tapping an instrument icon also previews its sound.
- **Play / Stop / Clear** — Play starts the pattern looping at the current tempo, with the active beat highlighted as it plays; Stop halts it and resets the playhead; Clear turns off every beat without changing the grid size or instrument.
- **Tempo slider** — 40 to 200 BPM, defaults to 90.
- **My Patterns and Share** — Save the current pattern under a name (saving over an existing name asks you to confirm before replacing it), then browse, Load, Rename, or Delete saved patterns from the "My Patterns" list. Share generates a link that encodes the whole pattern (bars, beats, steps, instrument, tempo) so opening it on another device or browser reproduces it exactly, with no server involved. Opening a shared link shows a banner offering to save it into My Patterns.
- **Footer / About / Resources** — a footer with Play, About, and Resources links appears on every page. About tells the MatheMusic/SANCP research story (with the four SANCP objectives and a Creative Commons Attribution notice); Resources links out to lesson-plan folders and example videos.
- **Language** — a dropdown in the top-right corner switches the app between English, Afrikaans, and isiXhosa (isiXhosa is a machine-drafted first pass awaiting native-speaker review, not yet verified final copy); more South African languages are planned.

### A known placeholder sound

The **Finger Piano** instrument currently plays a placeholder sample rather than a real finger piano (mbira) sound — the app itself flags this under the instrument icon ("Placeholder sample — not a real finger piano sound"). This is a known limitation of the POC, not a bug; the real sample still needs to be sourced/recorded.

## Installing it as a PWA on your phone

The dev server above is only reachable from the same computer. To try it as an installed app on your phone, build it and serve the production build so your phone (on the same Wi-Fi) can reach it:

```
npm run build
npm run preview -- --host
```

The `--host` flag is required — without it, the preview server only listens on your computer, not the network. After it starts, the terminal prints a `Network:` URL, something like `http://192.168.1.42:4173/`. On your phone (connected to the **same Wi-Fi network** as your computer), open that address in the browser.

Then add it to your home screen:

- **iOS (Safari):** tap the Share icon (square with an arrow) → **Add to Home Screen** → **Add**.
- **Android (Chrome):** tap the three-dot menu → **Add to Home screen** (or **Install app** if Chrome offers it directly) → **Add**.

Once installed, it opens full-screen like a native app, without the browser's address bar.

## What's in scope for this POC, and what isn't

In scope, and working today:
- The bars/beats grid with tap-to-toggle beats and fraction labels
- The 5 instrument sounds and Play/Stop/Clear transport
- The tempo slider
- Installing as a PWA on a phone
- Saving patterns locally (up to 50) and loading/renaming/deleting them from "My Patterns" — stored only in that browser's local storage, with no account and no sync between devices
- Sharing a pattern as a link that encodes the pattern itself, so opening it elsewhere reproduces it with no account or server needed
- Footer with About and Resources pages, linking out to external lesson materials and video examples
- Language selector with English, Afrikaans, and isiXhosa; the other 8 official South African languages are a stated future direction, not yet built

Not included (by design, for this POC):
- User accounts or logins
- Cloud sync or multi-device libraries (saved patterns stay on the one browser that saved them)
- Classroom or multi-user features
- Recording your own custom sounds
- Music notation (the fraction labels are the only "notation" shown)

## Developer notes

- Stack: React 19 + TypeScript, Vite 7, Tailwind CSS 4, [Tone.js](https://tonejs.github.io/) for audio scheduling, `vite-plugin-pwa` for the manifest/service worker.
- Scripts (from `package.json`): `npm run dev` (Vite dev server), `npm run build` (`tsc -b && vite build`), `npm run lint` (ESLint), `npm run preview` (serve the production build locally), `npm test` (Vitest + React Testing Library, single run), `npm run test:watch` (Vitest watch mode).
- All beat/audio scheduling runs on `Tone.Transport`/`Tone.Sequence` — no `setInterval`/`setTimeout` — to avoid the timing drift the old PHP app suffered from.
- The pattern library is stored under the `mathemusic.library.v1` key in `localStorage` (`src/lib/storage.ts`), capped at `MAX_SAVED_PATTERNS` (`src/constants/limits.ts`). If storage is unavailable (e.g. private browsing), Save/My Patterns disable with an inline note instead of crashing; if storage fills up, the Save dialog blocks with a message instead. Share doesn't touch storage, so it keeps working either way.
- View routing (`src/lib/route.ts`, `src/state/useHashRoute.ts`) is also hash-based: `#about`/`#resources` switch to the About/Resources pages, `#play` returns to the app, and anything else (including share-link hashes) falls back to the app view — so the two hash mechanisms don't collide.
- Translations are hand-rolled (no i18n library): locale files live under `src/i18n/locales/` (`en.ts` is the source of truth for the key shape; other locales are type-checked against it), with a language picked via `useTranslation()`. Adding a language is one new locale file plus one new entry in `src/i18n/languages.ts`. The Afrikaans and isiXhosa copy are first-pass translations pending native-speaker/domain review, not verified final copy. `index.html` and the PWA manifest (`vite.config.ts`) stay English-only by design, since a manifest is fixed per-install and can't be swapped at runtime.
- See `CLAUDE.md` for the agent workflow used to build features in this repo.
