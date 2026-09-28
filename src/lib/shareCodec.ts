import { INSTRUMENT_SHARE_CODE, SHARE_CODE_TO_INSTRUMENT } from '../constants/instruments';
import { sanitizePattern } from './patternSanitize';
import type { PatternState } from '../types/pattern';

const SHARE_VERSION = '1';

function stepsToHex(steps: boolean[]): string {
  const nibbleCount = Math.ceil(steps.length / 4);
  let hex = '';
  for (let n = 0; n < nibbleCount; n++) {
    let nibble = 0;
    for (let bit = 0; bit < 4; bit++) {
      const step = steps[n * 4 + bit];
      // steps[4n] is the most significant bit of the nibble.
      nibble = (nibble << 1) | (step ? 1 : 0);
    }
    hex += nibble.toString(16);
  }
  return hex;
}

function hexToSteps(hex: string, stepCount: number): boolean[] {
  // A truncated link is zero-padded rather than rejected; extra hex is simply ignored below.
  const padded = hex.padEnd(Math.ceil(stepCount / 4), '0');
  const steps: boolean[] = [];
  for (let i = 0; i < stepCount; i++) {
    const nibble = parseInt(padded[Math.floor(i / 4)] ?? '0', 16) || 0;
    const bitFromMsb = 3 - (i % 4);
    steps.push(((nibble >> bitFromMsb) & 1) === 1);
  }
  return steps;
}

export function encodeShare(pattern: PatternState): string {
  const instCode = INSTRUMENT_SHARE_CODE[pattern.instrument];
  const stepsHex = stepsToHex(pattern.steps);
  return `${SHARE_VERSION}.${pattern.bars}.${pattern.beatsPerBar}.${instCode}.${pattern.bpm}.${stepsHex}`;
}

export function buildShareUrl(pattern: PatternState): string {
  return `${location.origin}${location.pathname}#p=${encodeShare(pattern)}`;
}

/** Tolerant parse: anything malformed returns null, and the result always goes through sanitizePattern. */
export function decodeShare(hash: string): PatternState | null {
  const match = /(?:^#?|[?&])p=([^&]*)/.exec(hash);
  const payload = match?.[1];
  if (!payload) return null;

  const segments = payload.split('.');
  if (segments.length !== 6) return null;
  const [version, barsStr, beatsPerBarStr, instCode, bpmStr, stepsHex] = segments;
  if (version !== SHARE_VERSION) return null;

  const bars = Math.round(Number(barsStr));
  const beatsPerBar = Math.round(Number(beatsPerBarStr));
  const bpm = Math.round(Number(bpmStr));
  if (!Number.isFinite(bars) || !Number.isFinite(beatsPerBar) || !Number.isFinite(bpm)) return null;

  const instrument = SHARE_CODE_TO_INSTRUMENT[instCode];
  if (!instrument) return null;
  if (!/^[0-9a-f]*$/i.test(stepsHex)) return null;

  const stepCount = bars * beatsPerBar;
  // Reject before allocating: a crafted link with an absurd bar/beat count shouldn't cost us an array that size.
  if (!Number.isFinite(stepCount) || stepCount <= 0 || stepCount > 10_000) return null;

  const steps = hexToSteps(stepsHex.toLowerCase(), stepCount);
  return sanitizePattern({ bars, beatsPerBar, bpm, instrument, steps });
}
