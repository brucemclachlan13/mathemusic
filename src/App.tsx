import { useCallback, useReducer } from 'react';
import { useSequencer } from './audio/useSequencer';
import { BeatGrid } from './components/BeatGrid';
import { GridSizeControls } from './components/GridSizeControls';
import { Header } from './components/Header';
import { InstrumentPicker } from './components/InstrumentPicker';
import { TempoSlider } from './components/TempoSlider';
import { TransportControls } from './components/TransportControls';
import { createInitialPattern, patternReducer } from './state/patternReducer';
import type { InstrumentId } from './types/pattern';

function App() {
  const [pattern, dispatch] = useReducer(patternReducer, undefined, createInitialPattern);
  const { isPlaying, isLoaded, playheadIndex, play, stop } = useSequencer(pattern);

  const toggleStep = useCallback((index: number) => dispatch({ type: 'toggleStep', index }), []);
  const setBars = useCallback((bars: number) => dispatch({ type: 'setBars', bars }), []);
  const setBeatsPerBar = useCallback(
    (beatsPerBar: number) => dispatch({ type: 'setBeatsPerBar', beatsPerBar }),
    [],
  );
  const setInstrument = useCallback(
    (instrument: InstrumentId) => dispatch({ type: 'setInstrument', instrument }),
    [],
  );
  const setBpm = useCallback((bpm: number) => dispatch({ type: 'setBpm', bpm }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);

  const handlePlay = () => {
    void play();
  };

  const hasActiveBeats = pattern.steps.some(Boolean);

  return (
    <div className="flex min-h-screen flex-col bg-mm-paper">
      <Header />
      <main className="flex-1 space-y-4 px-3 pb-28 pt-3">
        <InstrumentPicker selected={pattern.instrument} onSelect={setInstrument} />
        <GridSizeControls
          bars={pattern.bars}
          beatsPerBar={pattern.beatsPerBar}
          onBarsChange={setBars}
          onBeatsPerBarChange={setBeatsPerBar}
        />
        {!hasActiveBeats && (
          <p className="text-center text-sm font-semibold text-mm-muted">
            Tap beats below to build a rhythm, then press Play.
          </p>
        )}
        <BeatGrid
          bars={pattern.bars}
          beatsPerBar={pattern.beatsPerBar}
          steps={pattern.steps}
          playheadIndex={playheadIndex}
          onToggleStep={toggleStep}
        />
      </main>
      <div className="sticky bottom-0 flex flex-col gap-3 border-t-2 border-mm-ink bg-mm-paper p-3">
        <TempoSlider bpm={pattern.bpm} onChange={setBpm} />
        <TransportControls isPlaying={isPlaying} isLoaded={isLoaded} onPlay={handlePlay} onStop={stop} onClear={clear} />
      </div>
    </div>
  );
}

export default App;
