import { BeatCell } from './BeatCell';
import { stepIndex } from '../lib/pattern';

interface BarRowProps {
  bar: number;
  beatsPerBar: number;
  steps: boolean[];
  playheadIndex: number | null;
  onToggleStep: (index: number) => void;
}

export function BarRow({ bar, beatsPerBar, steps, playheadIndex, onToggleStep }: BarRowProps) {
  const barSteps = steps.slice(bar * beatsPerBar, (bar + 1) * beatsPerBar);

  return (
    <div className="flex items-center gap-2">
      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 border-mm-ink bg-mm-yellow text-sm font-extrabold text-mm-ink">
        {bar + 1}
      </span>
      <div
        className="grid flex-1 gap-2 border-2 border-mm-ink border-l-4 border-l-mm-yellow p-2"
        style={{ gridTemplateColumns: `repeat(${beatsPerBar}, minmax(var(--spacing-cell), 1fr))` }}
      >
        {barSteps.map((isActive, beat) => {
          const index = stepIndex(bar, beat, beatsPerBar);
          return (
            <BeatCell
              key={beat}
              bar={bar}
              beat={beat}
              beatsPerBar={beatsPerBar}
              isActive={isActive}
              isPlayhead={playheadIndex === index}
              onToggle={() => onToggleStep(index)}
            />
          );
        })}
      </div>
    </div>
  );
}
