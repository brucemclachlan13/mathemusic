import { describe, expect, it } from 'vitest';
import { MAX_BARS, MAX_BEATS, MAX_BPM, MIN_BARS, MIN_BEATS, MIN_BPM } from '../constants/limits';
import { sanitizePattern } from './patternSanitize';

describe('sanitizePattern', () => {
  it('passes through a valid pattern unchanged', () => {
    const pattern = {
      bars: 2,
      beatsPerBar: 4,
      steps: [true, false, false, true, false, false, false, false],
      instrument: 'drums',
      bpm: 100,
    };
    expect(sanitizePattern(pattern)).toEqual(pattern);
  });

  it('rejects non-objects', () => {
    expect(sanitizePattern(null)).toBeNull();
    expect(sanitizePattern('nope')).toBeNull();
    expect(sanitizePattern(42)).toBeNull();
  });

  it('rejects missing/invalid numeric fields', () => {
    expect(sanitizePattern({ bars: 'x', beatsPerBar: 4, bpm: 90, steps: [], instrument: 'drums' })).toBeNull();
    expect(sanitizePattern({ bars: 1, beatsPerBar: 4, bpm: 90, instrument: 'drums' })).toBeNull();
  });

  it('clamps bars/beatsPerBar/bpm to configured limits', () => {
    const result = sanitizePattern({
      bars: MAX_BARS + 100,
      beatsPerBar: MAX_BEATS + 100,
      bpm: MAX_BPM + 100,
      steps: new Array((MAX_BARS + 100) * (MAX_BEATS + 100)).fill(true),
      instrument: 'clapping',
    });
    expect(result?.bars).toBe(MAX_BARS);
    expect(result?.beatsPerBar).toBe(MAX_BEATS);
    expect(result?.bpm).toBe(MAX_BPM);
    expect(result?.steps).toHaveLength(MAX_BARS * MAX_BEATS);

    const low = sanitizePattern({ bars: 0, beatsPerBar: 0, bpm: MIN_BPM - 10, steps: [], instrument: 'drums' });
    expect(low).toBeNull(); // bars/beatsPerBar of 0 means there's no grid at all
  });

  it('falls back to clapping for an unknown instrument', () => {
    const result = sanitizePattern({ bars: 1, beatsPerBar: 4, bpm: 90, steps: [false, false, false, false], instrument: 'kazoo' });
    expect(result?.instrument).toBe('clapping');
  });

  it('remaps steps through resizeSteps when the incoming grid exceeds limits, preserving alignment', () => {
    // bar 0 has beat 0 on; an 8-bar pattern should clamp to MAX_BARS while keeping bar 0's beat 0 on.
    const beatsPerBar = 4;
    const bars = 8;
    const steps = new Array(bars * beatsPerBar).fill(false);
    steps[0] = true;
    const result = sanitizePattern({ bars, beatsPerBar, bpm: 90, steps, instrument: 'drums' });
    expect(result?.bars).toBe(MAX_BARS);
    expect(result?.steps[0]).toBe(true);
    expect(result?.steps.slice(1)).toEqual(new Array(MAX_BARS * beatsPerBar - 1).fill(false));
  });

  it('coerces non-boolean step entries and pads short arrays', () => {
    const result = sanitizePattern({ bars: 1, beatsPerBar: 4, bpm: 90, steps: [1, 0], instrument: 'drums' });
    expect(result?.steps).toEqual([true, false, false, false]);
  });

  it('clamps below MIN_BARS/MIN_BEATS/MIN_BPM', () => {
    const result = sanitizePattern({ bars: MIN_BARS, beatsPerBar: MIN_BEATS, bpm: MIN_BPM, steps: [true], instrument: 'drums' });
    expect(result?.bars).toBe(MIN_BARS);
    expect(result?.beatsPerBar).toBe(MIN_BEATS);
    expect(result?.bpm).toBe(MIN_BPM);
  });
});
