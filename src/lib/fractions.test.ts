import { describe, expect, it } from 'vitest';
import { beatFraction, isSimplifiable, simplify } from './fractions';

describe('beatFraction', () => {
  it('numbers beats 1-based over the bar length', () => {
    expect(beatFraction(0, 4)).toEqual({ numerator: 1, denominator: 4 });
    expect(beatFraction(2, 4)).toEqual({ numerator: 3, denominator: 4 });
    expect(beatFraction(3, 4)).toEqual({ numerator: 4, denominator: 4 });
  });
});

describe('simplify', () => {
  it('reduces a fraction to lowest terms', () => {
    expect(simplify({ numerator: 2, denominator: 4 })).toEqual({ numerator: 1, denominator: 2 });
    expect(simplify({ numerator: 6, denominator: 8 })).toEqual({ numerator: 3, denominator: 4 });
  });

  it('leaves an already-simplified fraction unchanged', () => {
    expect(simplify({ numerator: 3, denominator: 4 })).toEqual({ numerator: 3, denominator: 4 });
  });
});

describe('isSimplifiable', () => {
  it('is true when the fraction reduces', () => {
    expect(isSimplifiable({ numerator: 2, denominator: 4 })).toBe(true);
  });

  it('is false when already in lowest terms', () => {
    expect(isSimplifiable({ numerator: 3, denominator: 4 })).toBe(false);
  });

  it('is true for numerator equal to denominator (reduces to 1/1)', () => {
    expect(isSimplifiable({ numerator: 4, denominator: 4 })).toBe(true);
  });
});
