import { describe, expect, it } from 'vitest';
import { MAX_BARS, MAX_BEATS, MAX_BPM, MIN_BARS, MIN_BEATS, MIN_BPM } from '../constants/limits';
import { createInitialPattern, patternReducer } from './patternReducer';

describe('createInitialPattern', () => {
  it('starts with a 1-bar, 4-beat, all-off pattern', () => {
    const state = createInitialPattern();
    expect(state.bars).toBe(1);
    expect(state.beatsPerBar).toBe(4);
    expect(state.steps).toEqual([false, false, false, false]);
    expect(state.instrument).toBe('clapping');
  });
});

describe('patternReducer', () => {
  it('toggleStep flips only the targeted step', () => {
    const state = createInitialPattern();
    const next = patternReducer(state, { type: 'toggleStep', index: 2 });
    expect(next.steps).toEqual([false, false, true, false]);
    expect(state.steps).toEqual([false, false, false, false]); // original untouched
  });

  it('setBars clamps to MAX_BARS and resizes steps', () => {
    const state = createInitialPattern();
    const next = patternReducer(state, { type: 'setBars', bars: MAX_BARS + 5 });
    expect(next.bars).toBe(MAX_BARS);
    expect(next.steps).toHaveLength(MAX_BARS * state.beatsPerBar);
  });

  it('setBars clamps below MIN_BARS', () => {
    const state = createInitialPattern();
    const next = patternReducer(state, { type: 'setBars', bars: 0 });
    expect(next.bars).toBe(MIN_BARS);
  });

  it('setBeatsPerBar clamps to MAX_BEATS and resizes steps', () => {
    const state = createInitialPattern();
    const next = patternReducer(state, { type: 'setBeatsPerBar', beatsPerBar: MAX_BEATS + 10 });
    expect(next.beatsPerBar).toBe(MAX_BEATS);
    expect(next.steps).toHaveLength(state.bars * MAX_BEATS);
  });

  it('setBeatsPerBar clamps below MIN_BEATS', () => {
    const state = createInitialPattern();
    const next = patternReducer(state, { type: 'setBeatsPerBar', beatsPerBar: 0 });
    expect(next.beatsPerBar).toBe(MIN_BEATS);
  });

  it('setBpm clamps within [MIN_BPM, MAX_BPM]', () => {
    const state = createInitialPattern();
    expect(patternReducer(state, { type: 'setBpm', bpm: MAX_BPM + 50 }).bpm).toBe(MAX_BPM);
    expect(patternReducer(state, { type: 'setBpm', bpm: MIN_BPM - 50 }).bpm).toBe(MIN_BPM);
  });

  it('setInstrument replaces the instrument only', () => {
    const state = createInitialPattern();
    const next = patternReducer(state, { type: 'setInstrument', instrument: 'drums' });
    expect(next.instrument).toBe('drums');
    expect(next.steps).toBe(state.steps);
  });

  it('clear resets all steps to false without changing grid size', () => {
    const toggled = patternReducer(createInitialPattern(), { type: 'toggleStep', index: 1 });
    const cleared = patternReducer(toggled, { type: 'clear' });
    expect(cleared.steps).toEqual([false, false, false, false]);
    expect(cleared.bars).toBe(toggled.bars);
    expect(cleared.beatsPerBar).toBe(toggled.beatsPerBar);
  });

  it('loadPattern replaces the whole state with a sanitized version of the payload', () => {
    const state = createInitialPattern();
    const loaded = patternReducer(state, {
      type: 'loadPattern',
      pattern: { bars: 2, beatsPerBar: 3, steps: [true, false, false, false, true, false], instrument: 'drums', bpm: 120 },
    });
    expect(loaded).toEqual({
      bars: 2,
      beatsPerBar: 3,
      steps: [true, false, false, false, true, false],
      instrument: 'drums',
      bpm: 120,
    });
  });

  it('loadPattern clamps an out-of-range payload instead of trusting it', () => {
    const state = createInitialPattern();
    const loaded = patternReducer(state, {
      type: 'loadPattern',
      pattern: { bars: MAX_BARS + 5, beatsPerBar: 4, steps: [], instrument: 'drums', bpm: MAX_BPM + 5 },
    });
    expect(loaded.bars).toBe(MAX_BARS);
    expect(loaded.bpm).toBe(MAX_BPM);
  });

  it('loadPattern falls back to the current state when the payload is unsalvageable', () => {
    const state = createInitialPattern();
    // bars/beatsPerBar of 0 means there is no grid at all, so sanitizePattern rejects it outright.
    const loaded = patternReducer(state, {
      type: 'loadPattern',
      pattern: { bars: 0, beatsPerBar: 0, steps: [], instrument: 'drums', bpm: 90 },
    });
    expect(loaded).toBe(state);
  });
});
