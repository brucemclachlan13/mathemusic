export interface Fraction {
  numerator: number;
  denominator: number;
}

/** A 4-beat bar reads 1/4, 2/4, 3/4, 4/4 — denominator is always beatsPerBar. */
export function beatFraction(beatIndex: number, beatsPerBar: number): Fraction {
  return { numerator: beatIndex + 1, denominator: beatsPerBar };
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function simplify(f: Fraction): Fraction {
  const divisor = gcd(f.numerator, f.denominator);
  return { numerator: f.numerator / divisor, denominator: f.denominator / divisor };
}

export function isSimplifiable(f: Fraction): boolean {
  const simplified = simplify(f);
  return simplified.denominator !== f.denominator;
}
