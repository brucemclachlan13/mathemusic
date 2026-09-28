import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createInitialPattern } from './patternReducer';
import { useLibrary } from './useLibrary';
import * as storage from '../lib/storage';
import type { SavedPattern } from '../types/pattern';

vi.mock('../lib/storage', () => ({
  readLibrary: vi.fn(),
  writeLibrary: vi.fn(),
}));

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

const readLibraryMock = vi.mocked(storage.readLibrary);
const writeLibraryMock = vi.mocked(storage.writeLibrary);

beforeEach(() => {
  readLibraryMock.mockReset();
  writeLibraryMock.mockReset();
  readLibraryMock.mockReturnValue({ patterns: [], status: 'ok' });
  writeLibraryMock.mockReturnValue('ok');
});

describe('useLibrary', () => {
  it('hydrates patterns and storageStatus from readLibrary at mount', () => {
    const existing = makeSaved();
    readLibraryMock.mockReturnValue({ patterns: [existing], status: 'ok' });

    const { result } = renderHook(() => useLibrary());

    expect(result.current.patterns).toEqual([existing]);
    expect(result.current.storageStatus).toBe('ok');
  });

  it('savePattern persists the updated list via writeLibrary and updates patterns', () => {
    const { result } = renderHook(() => useLibrary());

    act(() => {
      result.current.savePattern('New Beat', createInitialPattern());
    });

    expect(writeLibraryMock).toHaveBeenCalledTimes(1);
    const [persisted] = writeLibraryMock.mock.calls[0];
    expect(persisted).toHaveLength(1);
    expect(persisted[0].name).toBe('New Beat');
    expect(result.current.patterns).toHaveLength(1);
    expect(result.current.patterns[0].name).toBe('New Beat');
  });

  it('renamePattern persists the renamed list', () => {
    const existing = makeSaved({ id: 'a', name: 'Old Name' });
    readLibraryMock.mockReturnValue({ patterns: [existing], status: 'ok' });
    const { result } = renderHook(() => useLibrary());

    act(() => {
      result.current.renamePattern('a', 'New Name');
    });

    expect(writeLibraryMock).toHaveBeenCalledWith([expect.objectContaining({ id: 'a', name: 'New Name' })]);
    expect(result.current.patterns[0].name).toBe('New Name');
  });

  it('deletePattern persists the list with the entry removed', () => {
    const existing = makeSaved({ id: 'a' });
    readLibraryMock.mockReturnValue({ patterns: [existing], status: 'ok' });
    const { result } = renderHook(() => useLibrary());

    act(() => {
      result.current.deletePattern('a');
    });

    expect(writeLibraryMock).toHaveBeenCalledWith([]);
    expect(result.current.patterns).toEqual([]);
  });

  it('storageStatus flips to "full" when writeLibrary reports the quota was hit', () => {
    writeLibraryMock.mockReturnValue('full');
    const { result } = renderHook(() => useLibrary());

    act(() => {
      result.current.savePattern('New Beat', createInitialPattern());
    });

    expect(result.current.storageStatus).toBe('full');
  });

  it('storageStatus flips to "unavailable" when writeLibrary cannot write at all', () => {
    writeLibraryMock.mockReturnValue('unavailable');
    const { result } = renderHook(() => useLibrary());

    act(() => {
      result.current.savePattern('New Beat', createInitialPattern());
    });

    expect(result.current.storageStatus).toBe('unavailable');
  });
});
