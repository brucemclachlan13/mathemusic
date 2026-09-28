import type { Instrument, InstrumentId } from '../types/pattern';

// Display names live in the locale files (keyed by `id`); this file stays ids/asset-path data only.
export const INSTRUMENTS: Instrument[] = [
  { id: 'clapping', gifUrl: '/instruments/clapping.gif', sampleUrl: '/sounds/clapping.wav' },
  { id: 'drums', gifUrl: '/instruments/drums.gif', sampleUrl: '/sounds/drums.wav' },
  {
    id: 'finger-piano',
    gifUrl: '/instruments/finger-piano.gif',
    sampleUrl: '/sounds/finger-piano.wav',
    isPlaceholderSample: true,
  },
  { id: 'kudu-horn', gifUrl: '/instruments/kudu-horn.gif', sampleUrl: '/sounds/kudu-horn.wav' },
  { id: 'maracas', gifUrl: '/instruments/maracas.gif', sampleUrl: '/sounds/maracas.wav' },
];

/** Frozen single-char codes for share links — explicit, not an array index, so reordering INSTRUMENTS can't break old links. */
export const INSTRUMENT_SHARE_CODE: Record<InstrumentId, string> = {
  clapping: 'c',
  drums: 'd',
  'finger-piano': 'f',
  'kudu-horn': 'k',
  maracas: 'm',
};

export const SHARE_CODE_TO_INSTRUMENT: Record<string, InstrumentId> = Object.fromEntries(
  Object.entries(INSTRUMENT_SHARE_CODE).map(([id, code]) => [code, id as InstrumentId]),
);
