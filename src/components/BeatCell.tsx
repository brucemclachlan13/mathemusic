import { memo } from 'react';
import { beatFraction } from '../lib/fractions';
import { useTranslation } from '../i18n/useTranslation';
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
  const { t } = useTranslation();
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
      aria-label={t.beatCell.label({
        bar,
        beatsPerBar,
        beatIndex: beat,
        numerator: fraction.numerator,
        denominator: fraction.denominator,
        isActive,
      })}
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
