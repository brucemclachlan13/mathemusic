export function createSteps(bars: number, beatsPerBar: number): boolean[] {
  return new Array(bars * beatsPerBar).fill(false);
}

export function stepIndex(bar: number, beat: number, beatsPerBar: number): number {
  return bar * beatsPerBar + beat;
}

/** Copies overlapping bar/beat positions across a resize, padding new cells with false. */
export function resizeSteps(
  prev: boolean[],
  prevBars: number,
  prevBeatsPerBar: number,
  nextBars: number,
  nextBeatsPerBar: number,
): boolean[] {
  const next = createSteps(nextBars, nextBeatsPerBar);
  const bars = Math.min(prevBars, nextBars);
  const beatsPerBar = Math.min(prevBeatsPerBar, nextBeatsPerBar);
  for (let bar = 0; bar < bars; bar++) {
    for (let beat = 0; beat < beatsPerBar; beat++) {
      next[stepIndex(bar, beat, nextBeatsPerBar)] = prev[stepIndex(bar, beat, prevBeatsPerBar)];
    }
  }
  return next;
}
