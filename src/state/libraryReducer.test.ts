import { describe, expect, it } from 'vitest';
import { MAX_SAVED_PATTERNS } from '../constants/limits';
import { createInitialPattern } from './patternReducer';
import { libraryReducer } from './libraryReducer';
import type { SavedPattern } from '../types/pattern';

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

describe('libraryReducer', () => {
  it('save adds a new entry to the front, sorted by updatedAt desc', () => {
    const first = makeSaved({ id: 'a', updatedAt: 1 });
    const next = libraryReducer([first], { type: 'save', name: 'Second', pattern: createInitialPattern(), now: 2 });
    expect(next).toHaveLength(2);
    expect(next[0].name).toBe('Second');
    expect(next[0].updatedAt).toBe(2);
    expect(next[1]).toBe(first);
  });

  it('save overwrites an existing entry matched by trimmed, case-insensitive name, keeping id/createdAt', () => {
    const existing = makeSaved({ id: 'a', name: 'My Beat', createdAt: 5, updatedAt: 5 });
    const changedPattern = { ...createInitialPattern(), bpm: 150 };
    const next = libraryReducer([existing], { type: 'save', name: '  my beat  ', pattern: changedPattern, now: 20 });
    expect(next).toHaveLength(1);
    expect(next[0].id).toBe('a');
    expect(next[0].createdAt).toBe(5);
    expect(next[0].updatedAt).toBe(20);
    expect(next[0].pattern.bpm).toBe(150);
  });

  it('save is a no-op for a blank name', () => {
    const existing = makeSaved();
    const next = libraryReducer([existing], { type: 'save', name: '   ', pattern: createInitialPattern(), now: 2 });
    expect(next).toEqual([existing]);
  });

  it('save is a no-op once the library is at MAX_SAVED_PATTERNS', () => {
    const full = Array.from({ length: MAX_SAVED_PATTERNS }, (_, i) => makeSaved({ id: `id-${i}`, name: `Beat ${i}`, updatedAt: i }));
    const next = libraryReducer(full, { type: 'save', name: 'One Too Many', pattern: createInitialPattern(), now: 999 });
    expect(next).toHaveLength(MAX_SAVED_PATTERNS);
    expect(next.some((p) => p.name === 'One Too Many')).toBe(false);
  });

  it('rename updates the name and updatedAt', () => {
    const existing = makeSaved({ id: 'a', name: 'Old Name', updatedAt: 1 });
    const next = libraryReducer([existing], { type: 'rename', id: 'a', name: 'New Name', now: 10 });
    expect(next[0].name).toBe('New Name');
    expect(next[0].updatedAt).toBe(10);
  });

  it('rename is a no-op when the target name collides with a different entry', () => {
    const a = makeSaved({ id: 'a', name: 'Alpha', updatedAt: 1 });
    const b = makeSaved({ id: 'b', name: 'Beta', updatedAt: 2 });
    const next = libraryReducer([a, b], { type: 'rename', id: 'a', name: 'beta', now: 10 });
    expect(next.find((p) => p.id === 'a')?.name).toBe('Alpha');
  });

  it('rename allows keeping the same name (no collision with itself)', () => {
    const existing = makeSaved({ id: 'a', name: 'Alpha', updatedAt: 1 });
    const next = libraryReducer([existing], { type: 'rename', id: 'a', name: 'Alpha', now: 10 });
    expect(next[0].updatedAt).toBe(10);
  });

  it('delete removes the matching entry', () => {
    const a = makeSaved({ id: 'a' });
    const b = makeSaved({ id: 'b' });
    const next = libraryReducer([a, b], { type: 'delete', id: 'a' });
    expect(next).toEqual([b]);
  });

  it('hydrate replaces state, sorted by updatedAt desc', () => {
    const a = makeSaved({ id: 'a', updatedAt: 1 });
    const b = makeSaved({ id: 'b', updatedAt: 5 });
    const next = libraryReducer([], { type: 'hydrate', patterns: [a, b] });
    expect(next.map((p) => p.id)).toEqual(['b', 'a']);
  });
});
