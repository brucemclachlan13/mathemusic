import { memo } from 'react';
import { beatFraction } from '../lib/fractions';
import { FractionLabel } from './FractionLabel';

interface BeatCellProps {
  bar: number;
  beat: number;
  beatsPerBar: number;
  isActive: boolean;
  isPlayhead: boolean;
  onToggle: () => void;
}

function BeatCellComponent({ bar, beat, beatsPerBar, isActive, isPlayhead, onToggle }: BeatCellProps) {
  const fraction = beatFraction(beat, beatsPerBar);
  const stateClasses = isActive
    ? 'bg-mm-teal-soft border-2 border-mm-ink'
    : 'bg-mm-paper border-2 border-dashed border-mm-muted';
  const playheadClasses = isPlayhead ? 'ring-4 ring-mm-yellow scale-105' : '';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isActive}
      aria-label={`Bar ${bar + 1} beat ${beat + 1} of ${beatsPerBar}, ${fraction.numerator} ${
        fraction.denominator === 1 ? 'whole' : `${fraction.denominator}ths`
      }, ${isActive ? 'on' : 'off'}`}
      className={`relative flex items-center justify-center rounded-cell transition-transform ${stateClasses} ${playheadClasses}`}
      style={{ minHeight: 'var(--spacing-cell)', minWidth: 'var(--spacing-cell)' }}
    >
      {!isActive && (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="absolute h-5 w-5 text-mm-red opacity-30">
          <path d="M4 4L20 20M20 4L4 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      <FractionLabel fraction={fraction} />
    </button>
  );
}

export const BeatCell = memo(BeatCellComponent);
