import { BarRow } from './BarRow';

interface BeatGridProps {
  bars: number;
  beatsPerBar: number;
  steps: boolean[];
  playheadIndex: number | null;
  onToggleStep: (index: number) => void;
}

export function BeatGrid({ bars, beatsPerBar, steps, playheadIndex, onToggleStep }: BeatGridProps) {
  return (
    <div className="overflow-x-auto">
      <div className="flex min-w-fit flex-col gap-3 p-2">
        {Array.from({ length: bars }, (_, bar) => (
          <BarRow
            key={bar}
            bar={bar}
            beatsPerBar={beatsPerBar}
            steps={steps}
            playheadIndex={playheadIndex}
            onToggleStep={onToggleStep}
          />
        ))}
      </div>
    </div>
  );
}
