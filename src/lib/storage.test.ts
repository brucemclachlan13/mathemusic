import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createInitialPattern } from '../state/patternReducer';
import { isStorageAvailable, readLibrary, writeLibrary } from './storage';
import type { PatternLibrary, SavedPattern } from '../types/pattern';

function makeSaved(overrides: Partial<SavedPattern> = {}): SavedPattern {
  return {
    id: 'id-1',
    name: 'My Beat',
    createdAt: 1,
    updatedAt: 1,
    pattern: createInitialPattern(),
    ...overrides,
  };
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('isStorageAvailable', () => {
  it('is true when localStorage accepts writes', () => {
    expect(isStorageAvailable()).toBe(true);
  });

  it('is false when setItem throws (e.g. Safari private mode)', () => {
    vi.spyOn(window.localStorage.__proto__, 'setItem').mockImplementation(() => {
      throw new DOMException('nope');
    });
    expect(isStorageAvailable()).toBe(false);
  });
});

describe('readLibrary / writeLibrary round-trip', () => {
  it('reads back exactly what was written', () => {
    const saved = makeSaved();
    expect(writeLibrary([saved])).toBe('ok');
    expect(readLibrary()).toEqual({ patterns: [saved], status: 'ok' });
  });

  it('returns an empty library and ok status when nothing has been saved yet', () => {
    expect(readLibrary()).toEqual({ patterns: [], status: 'ok' });
  });

  it('returns an empty library on corrupt JSON rather than throwing', () => {
    window.localStorage.setItem('mathemusic.library.v1', '{not json');
    expect(readLibrary()).toEqual({ patterns: [], status: 'ok' });
  });

  it('returns an empty library for an unknown envelope version', () => {
    const envelope = { version: 2, patterns: [makeSaved()] };
    window.localStorage.setItem('mathemusic.library.v1', JSON.stringify(envelope));
    expect(readLibrary()).toEqual({ patterns: [], status: 'ok' });
  });

  it('drops an individual corrupt row but keeps the rest', () => {
    const good = makeSaved({ id: 'good' });
    const bad = { id: 'bad', name: '', createdAt: 1, updatedAt: 1, pattern: { bars: 'nope' } };
    const envelope: PatternLibrary = { version: 1, patterns: [good, bad as unknown as SavedPattern] };
    window.localStorage.setItem('mathemusic.library.v1', JSON.stringify(envelope));
    expect(readLibrary()).toEqual({ patterns: [good], status: 'ok' });
  });

  it('writeLibrary returns "full" when setItem throws a quota error', () => {
    vi.spyOn(window.localStorage.__proto__, 'setItem').mockImplementation(() => {
      throw new DOMException('quota', 'QuotaExceededError');
    });
    expect(writeLibrary([makeSaved()])).toBe('full');
  });

  it('readLibrary/writeLibrary report "unavailable" when storage cannot be written to at all', () => {
    vi.spyOn(window.localStorage.__proto__, 'setItem').mockImplementation(() => {
      throw new DOMException('nope');
    });
    expect(readLibrary()).toEqual({ patterns: [], status: 'unavailable' });
    expect(writeLibrary([makeSaved()])).toBe('unavailable');
  });
});
