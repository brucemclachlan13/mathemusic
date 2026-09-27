export type InstrumentId = 'clapping' | 'drums' | 'finger-piano' | 'kudu-horn' | 'maracas';

export interface Instrument {
  id: InstrumentId;
  label: string;
  gifUrl: string;
  sampleUrl: string;
  isPlaceholderSample?: boolean;
}

export interface PatternState {
  bars: number;
  beatsPerBar: number;
  /** Flat, row-major: barIndex * beatsPerBar + beatIndex. */
  steps: boolean[];
  instrument: InstrumentId;
  bpm: number;
}

export type PatternAction =
  | { type: 'toggleStep'; index: number }
  | { type: 'setBars'; bars: number }
  | { type: 'setBeatsPerBar'; beatsPerBar: number }
  | { type: 'setInstrument'; instrument: InstrumentId }
  | { type: 'setBpm'; bpm: number }
  | { type: 'clear' };
