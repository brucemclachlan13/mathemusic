import { MAX_BPM, MIN_BPM } from '../constants/limits';
import { useTranslation } from '../i18n/useTranslation';

interface TempoSliderProps {
  bpm: number;
  onChange: (bpm: number) => void;
}

export function TempoSlider({ bpm, onChange }: TempoSliderProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-1 items-center gap-3">
      <label htmlFor="tempo" className="text-xs font-extrabold uppercase tracking-tight text-mm-ink">
        {t.tempo.label}
      </label>
      <input
        id="tempo"
        type="range"
        min={MIN_BPM}
        max={MAX_BPM}
        step={1}
        value={bpm}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-11 flex-1 accent-mm-teal"
      />
      <span className="w-20 flex-none text-right text-sm font-extrabold text-mm-ink">{t.tempo.display(bpm)}</span>
    </div>
  );
}
