import type { Fraction } from '../lib/fractions';
import { isSimplifiable, simplify } from '../lib/fractions';

interface FractionLabelProps {
  fraction: Fraction;
}

export function FractionLabel({ fraction }: FractionLabelProps) {
  // Above 8 beats/bar cells are too narrow for a second line without crowding.
  const showSimplified = fraction.denominator <= 8 && isSimplifiable(fraction);
  const simplified = showSimplified ? simplify(fraction) : null;

  return (
    <div aria-hidden="true" className="flex flex-col items-center leading-none">
      <span className="text-sm font-extrabold text-mm-ink">{fraction.numerator}</span>
      <span className="my-0.5 h-px w-4 bg-mm-ink" />
      <span className="text-sm font-extrabold text-mm-ink">{fraction.denominator}</span>
      {simplified && (
        <span className="mt-0.5 text-[10px] font-semibold text-mm-muted">
          ={simplified.numerator}/{simplified.denominator}
        </span>
      )}
    </div>
  );
}
