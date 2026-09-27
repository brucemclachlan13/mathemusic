import { DEFAULT_BPM, MAX_BARS, MAX_BEATS, MAX_BPM, MIN_BARS, MIN_BEATS, MIN_BPM } from '../constants/limits';
import { createSteps, resizeSteps } from '../lib/pattern';
import type { PatternAction, PatternState } from '../types/pattern';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function createInitialPattern(): PatternState {
  const bars = 1;
  const beatsPerBar = 4;
  return {
    bars,
    beatsPerBar,
    steps: createSteps(bars, beatsPerBar),
    instrument: 'clapping',
    bpm: DEFAULT_BPM,
  };
}

export function patternReducer(state: PatternState, action: PatternAction): PatternState {
  switch (action.type) {
    case 'toggleStep': {
      const steps = state.steps.slice();
      steps[action.index] = !steps[action.index];
      return { ...state, steps };
    }
    case 'setBars': {
      const bars = clamp(action.bars, MIN_BARS, MAX_BARS);
      return { ...state, bars, steps: resizeSteps(state.steps, state.bars, state.beatsPerBar, bars, state.beatsPerBar) };
    }
    case 'setBeatsPerBar': {
      const beatsPerBar = clamp(action.beatsPerBar, MIN_BEATS, MAX_BEATS);
      return {
        ...state,
        beatsPerBar,
        steps: resizeSteps(state.steps, state.bars, state.beatsPerBar, state.bars, beatsPerBar),
      };
    }
    case 'setInstrument':
      return { ...state, instrument: action.instrument };
    case 'setBpm':
      return { ...state, bpm: clamp(action.bpm, MIN_BPM, MAX_BPM) };
    case 'clear':
      return { ...state, steps: createSteps(state.bars, state.beatsPerBar) };
    default:
      return state;
  }
}
