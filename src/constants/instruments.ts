import type { Instrument, InstrumentId } from '../types/pattern';

export const INSTRUMENTS: Instrument[] = [
  { id: 'clapping', label: 'Clapping', gifUrl: '/instruments/clapping.gif', sampleUrl: '/sounds/clapping.wav' },
  { id: 'drums', label: 'Drums', gifUrl: '/instruments/drums.gif', sampleUrl: '/sounds/drums.wav' },
  {
    id: 'finger-piano',
    label: 'Finger Piano',
    gifUrl: '/instruments/finger-piano.gif',
    sampleUrl: '/sounds/finger-piano.wav',
    isPlaceholderSample: true,
  },
  { id: 'kudu-horn', label: 'Kudu Horn', gifUrl: '/instruments/kudu-horn.gif', sampleUrl: '/sounds/kudu-horn.wav' },
  { id: 'maracas', label: 'Maracas', gifUrl: '/instruments/maracas.gif', sampleUrl: '/sounds/maracas.wav' },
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
