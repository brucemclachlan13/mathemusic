import type { Instrument } from '../types/pattern';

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
