import * as Tone from 'tone';
import { INSTRUMENTS } from '../constants/instruments';
import { triggerInstrument } from '../audio/players';
import type { InstrumentId } from '../types/pattern';

interface InstrumentPickerProps {
  selected: InstrumentId;
  onSelect: (instrument: InstrumentId) => void;
}

export function InstrumentPicker({ selected, onSelect }: InstrumentPickerProps) {
  const handleSelect = (id: InstrumentId) => {
    onSelect(id);
    triggerInstrument(id, Tone.now());
  };

  return (
    <div role="radiogroup" aria-label="Instrument" className="flex gap-3 overflow-x-auto p-2">
      {INSTRUMENTS.map((instrument) => {
        const isSelected = instrument.id === selected;
        return (
          <div key={instrument.id} className="flex flex-none flex-col items-center gap-1">
            <button
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={instrument.label}
              onClick={() => handleSelect(instrument.id)}
              className={`h-16 w-16 flex-none overflow-hidden rounded-cell border-2 border-mm-ink ${
                isSelected ? 'ring-4 ring-mm-teal' : ''
              }`}
            >
              <img src={instrument.gifUrl} alt="" className="h-full w-full object-cover" />
            </button>
            <span className="text-[11px] font-extrabold uppercase tracking-tight text-mm-ink">
              {instrument.label}
            </span>
            {instrument.isPlaceholderSample && (
              <span className="w-16 text-center text-[9px] leading-tight text-mm-muted">
                *Placeholder sample — not a real finger piano sound
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
