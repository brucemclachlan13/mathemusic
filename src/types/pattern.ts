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
  | { type: 'clear' }
  | { type: 'loadPattern'; pattern: PatternState };

export interface SavedPattern {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  pattern: PatternState;
}

export interface PatternLibrary {
  version: 1;
  patterns: SavedPattern[];
}

export type StorageStatus = 'ok' | 'unavailable' | 'full';

export type LibraryAction =
  | { type: 'hydrate'; patterns: SavedPattern[] }
  | { type: 'save'; name: string; pattern: PatternState; now: number; id?: string }
  | { type: 'rename'; id: string; name: string; now: number }
  | { type: 'delete'; id: string };
