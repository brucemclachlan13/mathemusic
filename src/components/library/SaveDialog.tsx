import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { normalizeName } from '../../state/libraryReducer';
import { MAX_SAVED_PATTERNS } from '../../constants/limits';
import type { SavedPattern, StorageStatus } from '../../types/pattern';

interface SaveDialogProps {
  patterns: SavedPattern[];
  storageStatus: StorageStatus;
  initialName?: string;
  onSave: (name: string) => void;
  onClose: () => void;
}

export function SaveDialog({ patterns, storageStatus, initialName = '', onSave, onClose }: SaveDialogProps) {
  const [name, setName] = useState(initialName);
  const [confirming, setConfirming] = useState(false);

  const trimmed = name.trim();
  const existing = trimmed ? patterns.find((p) => normalizeName(p.name) === normalizeName(trimmed)) : undefined;
  const atCap = !existing && patterns.length >= MAX_SAVED_PATTERNS;
  const isFull = storageStatus === 'full';
  const canSave = trimmed.length > 0 && !atCap && !isFull;

  const handleNameChange = (value: string) => {
    setName(value);
    setConfirming(false);
  };

  const handleSaveClick = () => {
    if (!canSave) return;
    if (existing && !confirming) {
      setConfirming(true);
      return;
    }
    onSave(trimmed);
  };

  return (
    <Modal titleId="save-dialog-title" title="Save Pattern" onClose={onClose}>
      <div className="flex flex-col gap-3">
        <label htmlFor="save-name" className="text-xs font-extrabold uppercase tracking-tight text-mm-ink">
          Name
        </label>
        <input
          id="save-name"
          type="text"
          maxLength={40}
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
          className="h-11 rounded-cell border-2 border-mm-ink bg-mm-paper px-3 text-mm-ink"
          placeholder="My rhythm"
        />

        {existing && (
          <p className="text-sm font-semibold text-mm-orange">
            A pattern called &ldquo;{existing.name}&rdquo; already exists — saving will replace it.
          </p>
        )}
        {atCap && (
          <p className="text-sm font-semibold text-mm-red">
            You can save up to {MAX_SAVED_PATTERNS} patterns — delete one first.
          </p>
        )}
        {isFull && (
          <p className="text-sm font-semibold text-mm-red">Storage is full — delete a saved pattern to free up space.</p>
        )}

        <button
          type="button"
          disabled={!canSave}
          onClick={handleSaveClick}
          className="flex h-11 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-teal px-4 font-extrabold uppercase tracking-tight text-mm-ink disabled:opacity-40"
        >
          {existing && confirming ? 'Replace Pattern' : 'Save'}
        </button>
      </div>
    </Modal>
  );
}
