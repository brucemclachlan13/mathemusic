import * as Tone from 'tone';
import { INSTRUMENTS } from '../constants/instruments';
import type { InstrumentId } from '../types/pattern';

let players: Tone.Players | null = null;

export function getPlayers(): Tone.Players {
  if (!players) {
    const urls = Object.fromEntries(INSTRUMENTS.map((instrument) => [instrument.id, instrument.sampleUrl]));
    players = new Tone.Players(urls).toDestination();
  }
  return players;
}

export async function loadSamples(): Promise<void> {
  getPlayers();
  await Tone.loaded();
}

export function triggerInstrument(id: InstrumentId, time: number): void {
  const players = getPlayers();
  if (players.has(id)) {
    players.player(id).start(time);
  }
}
