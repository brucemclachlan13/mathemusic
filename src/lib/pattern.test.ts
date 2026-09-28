import { describe, expect, it } from 'vitest';
import { createSteps, resizeSteps, stepIndex } from './pattern';

describe('createSteps', () => {
  it('creates a flat all-false array sized bars * beatsPerBar', () => {
    expect(createSteps(2, 4)).toEqual(new Array(8).fill(false));
  });
});

describe('stepIndex', () => {
  it('is row-major: bar * beatsPerBar + beat', () => {
    expect(stepIndex(0, 0, 4)).toBe(0);
    expect(stepIndex(0, 3, 4)).toBe(3);
    expect(stepIndex(1, 0, 4)).toBe(4);
    expect(stepIndex(1, 2, 4)).toBe(6);
  });
});

describe('resizeSteps', () => {
  it('preserves overlapping beats when growing beatsPerBar', () => {
    // bar 0: beats 0,1 on (of 2 beats/bar)
    const prev = [true, true];
    const next = resizeSteps(prev, 1, 2, 1, 4);
    expect(next).toEqual([true, true, false, false]);
  });

  it('drops beats beyond the new, smaller beatsPerBar', () => {
    // bar 0: all 4 beats on
    const prev = [true, true, true, true];
    const next = resizeSteps(prev, 1, 4, 1, 2);
    expect(next).toEqual([true, true]);
  });

  it('preserves overlapping bars when growing bar count', () => {
    // bar 0 beats: [true, false]
    const prev = [true, false];
    const next = resizeSteps(prev, 1, 2, 2, 2);
    expect(next).toEqual([true, false, false, false]);
  });

  it('drops bars beyond the new, smaller bar count', () => {
    const prev = [true, false, false, true];
    const next = resizeSteps(prev, 2, 2, 1, 2);
    expect(next).toEqual([true, false]);
  });
});
