import { MAX_BARS, MAX_BEATS, MAX_BPM, MIN_BARS, MIN_BEATS, MIN_BPM } from '../constants/limits';
import { INSTRUMENT_SHARE_CODE } from '../constants/instruments';
import type { InstrumentId, PatternState } from '../types/pattern';
import { clamp } from './clamp';
import { createSteps, resizeSteps } from './pattern';

const VALID_INSTRUMENTS = new Set<string>(Object.keys(INSTRUMENT_SHARE_CODE));

function isValidInstrument(value: unknown): value is InstrumentId {
  return typeof value === 'string' && VALID_INSTRUMENTS.has(value);
}

/** One validation path for both storage reads and share links — a tampered/oversized input can never produce out-of-range state. */
export function sanitizePattern(raw: unknown): PatternState | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const candidate = raw as Partial<PatternState>;

  if (typeof candidate.bars !== 'number' || !Number.isFinite(candidate.bars)) return null;
  if (typeof candidate.beatsPerBar !== 'number' || !Number.isFinite(candidate.beatsPerBar)) return null;
  if (typeof candidate.bpm !== 'number' || !Number.isFinite(candidate.bpm)) return null;
  if (!Array.isArray(candidate.steps)) return null;

  // Cap the "incoming" dimensions well above real limits so a hostile payload can't force a huge allocation.
  const SANITY_MAX = 1000;
  const rawBars = clamp(Math.round(candidate.bars), 0, SANITY_MAX);
  const rawBeatsPerBar = clamp(Math.round(candidate.beatsPerBar), 0, SANITY_MAX);
  if (rawBars <= 0 || rawBeatsPerBar <= 0) return null;

  const bars = clamp(rawBars, MIN_BARS, MAX_BARS);
  const beatsPerBar = clamp(rawBeatsPerBar, MIN_BEATS, MAX_BEATS);
  const bpm = clamp(Math.round(candidate.bpm), MIN_BPM, MAX_BPM);
  const instrument = isValidInstrument(candidate.instrument) ? candidate.instrument : 'clapping';

  // Coerce at the incoming size first, then remap onto the clamped grid so resizeSteps keeps bar/beat alignment.
  const rawSteps = createSteps(rawBars, rawBeatsPerBar).map((_, i) => Boolean(candidate.steps![i]));
  const steps =
    rawBars === bars && rawBeatsPerBar === beatsPerBar
      ? rawSteps
      : resizeSteps(rawSteps, rawBars, rawBeatsPerBar, bars, beatsPerBar);

  return { bars, beatsPerBar, bpm, instrument, steps };
}
