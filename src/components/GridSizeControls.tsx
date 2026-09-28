import { MAX_BARS, MAX_BEATS, MIN_BARS, MIN_BEATS } from '../constants/limits';
import { useTranslation } from '../i18n/useTranslation';
import { Stepper } from './ui/Stepper';

interface GridSizeControlsProps {
  bars: number;
  beatsPerBar: number;
  onBarsChange: (bars: number) => void;
  onBeatsPerBarChange: (beatsPerBar: number) => void;
}

export function GridSizeControls({ bars, beatsPerBar, onBarsChange, onBeatsPerBarChange }: GridSizeControlsProps) {
  const { t } = useTranslation();

  return (
    <div className="flex justify-center gap-6">
      <Stepper label={t.grid.barsLabel} value={bars} min={MIN_BARS} max={MAX_BARS} onChange={onBarsChange} />
      <Stepper
        label={t.grid.beatsPerBarLabel}
        value={beatsPerBar}
        min={MIN_BEATS}
        max={MAX_BEATS}
        onChange={onBeatsPerBarChange}
      />
    </div>
  );
}
