import { useCallback, useEffect, useRef, useState } from 'react';
import * as Tone from 'tone';
import { getPlayers, loadSamples, triggerInstrument } from './players';
import type { PatternState } from '../types/pattern';

export interface UseSequencerResult {
  isPlaying: boolean;
  isLoaded: boolean;
  playheadIndex: number | null;
  play: () => Promise<void>;
  stop: () => void;
}

export function useSequencer(pattern: PatternState): UseSequencerResult {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [playheadIndex, setPlayheadIndex] = useState<number | null>(null);

  // The Sequence callback reads only from this ref so toggling a cell or
  // switching instrument mid-playback takes effect on the next pass with no rebuild.
  const patternRef = useRef(pattern);
  useEffect(() => {
    patternRef.current = pattern;
  });

  useEffect(() => {
    getPlayers();
    loadSamples().then(() => setIsLoaded(true));
  }, []);

  const { bars, beatsPerBar } = pattern;
  useEffect(() => {
    const transport = Tone.getTransport();
    const events = Array.from({ length: bars * beatsPerBar }, (_, i) => i);
    const seq = new Tone.Sequence(
      (time, step) => {
        const { steps, instrument } = patternRef.current;
        if (steps[step]) triggerInstrument(instrument, time);
        Tone.getDraw().schedule(() => setPlayheadIndex(step), time);
      },
      events,
      `${beatsPerBar}n`,
    );
    seq.start(0);
    transport.position = 0;

    return () => {
      seq.stop();
      seq.dispose();
      setPlayheadIndex(null);
    };
  }, [bars, beatsPerBar]);

  useEffect(() => {
    Tone.getTransport().bpm.rampTo(pattern.bpm, 0.05);
  }, [pattern.bpm]);

  useEffect(() => {
    return () => {
      Tone.getTransport().stop();
      Tone.getTransport().cancel();
    };
  }, []);

  const play = useCallback(async () => {
    await Tone.start();
    if (!isLoaded) {
      await loadSamples();
      setIsLoaded(true);
    }
    Tone.getTransport().start();
    setIsPlaying(true);
  }, [isLoaded]);

  const stop = useCallback(() => {
    const transport = Tone.getTransport();
    transport.stop();
    transport.position = 0;
    setPlayheadIndex(null);
    setIsPlaying(false);
  }, []);

  return { isPlaying, isLoaded, playheadIndex, play, stop };
}
