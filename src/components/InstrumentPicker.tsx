import * as Tone from 'tone';
import { INSTRUMENTS } from '../constants/instruments';
import { triggerInstrument } from '../audio/players';
import { useTranslation } from '../i18n/useTranslation';
import type { InstrumentId } from '../types/pattern';

interface InstrumentPickerProps {
  selected: InstrumentId;
  onSelect: (instrument: InstrumentId) => void;
}

export function InstrumentPicker({ selected, onSelect }: InstrumentPickerProps) {
  const { t } = useTranslation();

  const handleSelect = (id: InstrumentId) => {
    onSelect(id);
    triggerInstrument(id, Tone.now());
  };

  return (
    <div role="radiogroup" aria-label={t.instruments.radiogroupLabel} className="flex gap-3 overflow-x-auto p-2">
      {INSTRUMENTS.map((instrument) => {
        const isSelected = instrument.id === selected;
        const label = t.instruments.names[instrument.id];
        return (
          <div key={instrument.id} className="flex flex-none flex-col items-center gap-1">
            <button
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={label}
              onClick={() => handleSelect(instrument.id)}
              className={`h-16 w-16 flex-none overflow-hidden rounded-cell border-2 border-mm-ink ${
                isSelected ? 'ring-4 ring-mm-teal' : ''
              }`}
            >
              <img src={instrument.gifUrl} alt="" className="h-full w-full object-cover" />
            </button>
            <span className="text-[11px] font-extrabold uppercase tracking-tight text-mm-ink">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
