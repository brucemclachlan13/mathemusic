import { useCallback, useEffect, useReducer, useState } from 'react';
import { useSequencer } from './audio/useSequencer';
import { useTranslation } from './i18n/useTranslation';
import { AboutPage } from './components/AboutPage';
import { BeatGrid } from './components/BeatGrid';
import { GridSizeControls } from './components/GridSizeControls';
import { Header } from './components/Header';
import { InstrumentPicker } from './components/InstrumentPicker';
import { PatternList } from './components/library/PatternList';
import { PatternLibraryControls } from './components/library/PatternLibraryControls';
import { SaveDialog } from './components/library/SaveDialog';
import { ShareDialog } from './components/library/ShareDialog';
import { SharedPatternBanner } from './components/library/SharedPatternBanner';
import { ResourcesPage } from './components/ResourcesPage';
import { SiteFooter } from './components/SiteFooter';
import { TempoSlider } from './components/TempoSlider';
import { TransportControls } from './components/TransportControls';
import { createInitialPatternFromLocation, patternReducer } from './state/patternReducer';
import { useHashRoute } from './state/useHashRoute';
import { useLibrary } from './state/useLibrary';
import type { InstrumentId, SavedPattern } from './types/pattern';

type DialogState = null | 'save' | 'list' | 'share';

function App() {
  const { t } = useTranslation();
  // Decoded once (via this lazy initializer) and shared below, instead of parsing the hash twice.
  const [initialLocation] = useState(() => createInitialPatternFromLocation(window.location.hash));
  const [pattern, dispatch] = useReducer(patternReducer, initialLocation.pattern);
  const [sharedLinkState, setSharedLinkState] = useState(initialLocation.sharedLinkState);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [saveDialogInitialName, setSaveDialogInitialName] = useState('');
  const { patterns, storageStatus, savePattern, renamePattern, deletePattern } = useLibrary();
  const { isPlaying, isLoaded, playheadIndex, play, stop } = useSequencer(pattern);
  const route = useHashRoute();

  // Leaving the app view shouldn't leave a dialog open (reachable via keyboard:
  // Modal has no focus trap) to silently reopen when the user navigates back.
  // Adjusted during render, not an effect, so it takes effect before the first
  // paint of the new route instead of causing an extra render.
  const [prevRoute, setPrevRoute] = useState(route);
  if (route !== prevRoute) {
    setPrevRoute(route);
    if (route !== 'app') setDialog(null);
  }

  // A refresh shouldn't re-load the shared pattern or bring the banner back.
  useEffect(() => {
    if (window.location.hash.includes('p=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  // Leaving the app view shouldn't leave the sequencer running unattended.
  useEffect(() => {
    if (route !== 'app' && isPlaying) stop();
  }, [route, isPlaying, stop]);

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

  const handleLoad = useCallback(
    (saved: SavedPattern) => {
      // Stop first: the sequencer rebuild resets the playhead to 0, which would jerk mid-bar if running.
      stop();
      dispatch({ type: 'loadPattern', pattern: saved.pattern });
      setDialog(null);
    },
    [stop],
  );

  const handleSaveSubmit = useCallback(
    (name: string) => {
      savePattern(name, pattern);
      setDialog(null);
      setSaveDialogInitialName('');
      // Whatever prompted the save (banner or the toolbar) no longer needs the "shared link" callout.
      setSharedLinkState('none');
    },
    [pattern, savePattern],
  );

  const openSaveDialog = useCallback(() => {
    setSaveDialogInitialName('');
    setDialog('save');
  }, []);

  const handleBannerSave = useCallback(() => {
    setSaveDialogInitialName(t.library.saveDialog.sharedPatternName);
    setDialog('save');
  }, [t]);

  const hasActiveBeats = pattern.steps.some(Boolean);
  const storageUnavailable = storageStatus === 'unavailable';

  return (
    <div className="flex min-h-screen flex-col bg-mm-paper">
      <Header />
      {route === 'app' && (
        <>
          {sharedLinkState !== 'none' && (
            <SharedPatternBanner
              variant={sharedLinkState}
              onSave={handleBannerSave}
              onDismiss={() => setSharedLinkState('none')}
            />
          )}
          <main className="flex-1 space-y-4 px-3 pb-28 pt-3">
            <InstrumentPicker selected={pattern.instrument} onSelect={setInstrument} />
            <GridSizeControls
              bars={pattern.bars}
              beatsPerBar={pattern.beatsPerBar}
              onBarsChange={setBars}
              onBeatsPerBarChange={setBeatsPerBar}
            />
            {!hasActiveBeats && (
              <p className="text-center text-sm font-semibold text-mm-muted">{t.grid.tapPrompt}</p>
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
            <TransportControls
              isPlaying={isPlaying}
              isLoaded={isLoaded}
              onPlay={handlePlay}
              onStop={stop}
              onClear={clear}
            />
            <PatternLibraryControls
              patternCount={patterns.length}
              storageUnavailable={storageUnavailable}
              onSave={openSaveDialog}
              onOpenList={() => setDialog('list')}
              onShare={() => setDialog('share')}
            />
          </div>

          {dialog === 'save' && (
            <SaveDialog
              patterns={patterns}
              storageStatus={storageStatus}
              initialName={saveDialogInitialName}
              onSave={handleSaveSubmit}
              onClose={() => setDialog(null)}
            />
          )}
          {dialog === 'list' && (
            <PatternList
              patterns={patterns}
              onLoad={handleLoad}
              onRename={renamePattern}
              onDelete={deletePattern}
              onClose={() => setDialog(null)}
            />
          )}
          {dialog === 'share' && <ShareDialog pattern={pattern} onClose={() => setDialog(null)} />}
        </>
      )}
      {route === 'about' && <AboutPage />}
      {route === 'resources' && <ResourcesPage />}
      <SiteFooter currentRoute={route} />
    </div>
  );
}

export default App;
