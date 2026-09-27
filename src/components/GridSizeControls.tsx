import { MAX_BARS, MAX_BEATS, MIN_BARS, MIN_BEATS } from '../constants/limits';
import { Stepper } from './ui/Stepper';

interface GridSizeControlsProps {
  bars: number;
  beatsPerBar: number;
  onBarsChange: (bars: number) => void;
  onBeatsPerBarChange: (beatsPerBar: number) => void;
}

export function GridSizeControls({ bars, beatsPerBar, onBarsChange, onBeatsPerBarChange }: GridSizeControlsProps) {
  return (
    <div className="flex justify-center gap-6">
      <Stepper label="Bars" value={bars} min={MIN_BARS} max={MAX_BARS} onChange={onBarsChange} />
      <Stepper label="Beats per bar" value={beatsPerBar} min={MIN_BEATS} max={MAX_BEATS} onChange={onBeatsPerBarChange} />
    </div>
  );
}
