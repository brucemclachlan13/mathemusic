import { describe, expect, it } from 'vitest';
import { MAX_BARS, MAX_BEATS } from '../constants/limits';
import { createSteps } from './pattern';
import { buildShareUrl, decodeShare, encodeShare } from './shareCodec';
import type { PatternState } from '../types/pattern';

function pattern(overrides: Partial<PatternState> = {}): PatternState {
  return {
    bars: 1,
    beatsPerBar: 4,
    steps: createSteps(1, 4),
    instrument: 'clapping',
    bpm: 90,
    ...overrides,
  };
}

describe('encodeShare / decodeShare round-trip', () => {
  it('round-trips a minimal grid', () => {
    const p = pattern({ steps: [true, false, false, true] });
    expect(decodeShare(`#p=${encodeShare(p)}`)).toEqual(p);
  });

  it('round-trips the maximum grid size', () => {
    const steps = createSteps(MAX_BARS, MAX_BEATS).map((_, i) => i % 3 === 0);
    const p = pattern({ bars: MAX_BARS, beatsPerBar: MAX_BEATS, steps, instrument: 'kudu-horn', bpm: 140 });
    expect(decodeShare(`#p=${encodeShare(p)}`)).toEqual(p);
  });

  it('round-trips every instrument code', () => {
    const instruments: PatternState['instrument'][] = ['clapping', 'drums', 'finger-piano', 'kudu-horn', 'maracas'];
    for (const instrument of instruments) {
      const p = pattern({ instrument });
      expect(decodeShare(`#p=${encodeShare(p)}`)?.instrument).toBe(instrument);
    }
  });
});

describe('buildShareUrl', () => {
  it('builds a URL using the hash payload format', () => {
    const url = buildShareUrl(pattern());
    expect(url).toContain('#p=1.1.4.c.90.');
  });
});

describe('decodeShare error handling', () => {
  it('returns null for an unknown version', () => {
    expect(decodeShare('#p=2.1.4.c.90.a')).toBeNull();
  });

  it('returns null for a malformed payload (wrong segment count)', () => {
    expect(decodeShare('#p=1.1.4.c.90')).toBeNull();
  });

  it('returns null for non-numeric fields', () => {
    expect(decodeShare('#p=1.x.4.c.90.a')).toBeNull();
  });

  it('returns null for an unknown instrument code', () => {
    expect(decodeShare('#p=1.1.4.z.90.a')).toBeNull();
  });

  it('returns null when there is no p= payload at all', () => {
    expect(decodeShare('#')).toBeNull();
    expect(decodeShare('')).toBeNull();
  });

  it('zero-pads a truncated stepsHex rather than rejecting it', () => {
    // 2 bars * 4 beats = 8 steps = 2 hex chars; give only 1.
    const result = decodeShare('#p=1.2.4.c.90.f');
    expect(result?.steps).toHaveLength(8);
    expect(result?.steps.slice(4)).toEqual([false, false, false, false]);
  });

  it('ignores extra hex beyond what the grid needs', () => {
    const result = decodeShare('#p=1.1.4.c.90.fffffff');
    expect(result?.steps).toEqual([true, true, true, true]);
  });

  it('clamps an oversized grid down to MAX_BARS while preserving beat alignment', () => {
    const bars = 8;
    const beatsPerBar = 4;
    const steps = createSteps(bars, beatsPerBar);
    steps[0] = true; // bar 0, beat 0
    const oversized = pattern({ bars, beatsPerBar, steps, instrument: 'drums' });
    const result = decodeShare(`#p=${encodeShare(oversized)}`);
    expect(result?.bars).toBe(MAX_BARS);
    expect(result?.steps[0]).toBe(true);
  });

  it('rejects an absurdly large grid without allocating', () => {
    expect(decodeShare('#p=1.999999999.999999999.c.90.a')).toBeNull();
  });
});
