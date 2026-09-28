import { useCallback, useState } from 'react';
import { readLibrary, writeLibrary } from '../lib/storage';
import { libraryReducer } from './libraryReducer';
import type { LibraryAction, PatternState, SavedPattern, StorageStatus } from '../types/pattern';

export interface UseLibraryResult {
  patterns: SavedPattern[];
  storageStatus: StorageStatus;
  savePattern: (name: string, pattern: PatternState, id?: string) => void;
  renamePattern: (id: string, name: string) => void;
  deletePattern: (id: string) => void;
}

export function useLibrary(): UseLibraryResult {
  const [patterns, setPatterns] = useState<SavedPattern[]>(() => readLibrary().patterns);
  const [storageStatus, setStorageStatus] = useState<StorageStatus>(() => readLibrary().status);

  // Persisting is a direct consequence of each action (not a reaction to `patterns` settling), so it
  // happens right here in the callback instead of an effect watching `patterns`.
  const applyAction = useCallback(
    (action: LibraryAction) => {
      const next = libraryReducer(patterns, action);
      setStorageStatus(writeLibrary(next));
      setPatterns(next);
    },
    [patterns],
  );

  const savePattern = useCallback(
    (name: string, pattern: PatternState, id?: string) => applyAction({ type: 'save', name, pattern, now: Date.now(), id }),
    [applyAction],
  );
  const renamePattern = useCallback(
    (id: string, name: string) => applyAction({ type: 'rename', id, name, now: Date.now() }),
    [applyAction],
  );
  const deletePattern = useCallback((id: string) => applyAction({ type: 'delete', id }), [applyAction]);

  return { patterns, storageStatus, savePattern, renamePattern, deletePattern };
}
