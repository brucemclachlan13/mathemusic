import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { normalizeName } from '../../state/libraryReducer';
import { useTranslation } from '../../i18n/useTranslation';
import type { SavedPattern } from '../../types/pattern';

interface PatternListProps {
  patterns: SavedPattern[];
  onLoad: (saved: SavedPattern) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export function PatternList({ patterns, onLoad, onRename, onDelete, onClose }: PatternListProps) {
  const { t } = useTranslation();

  return (
    <Modal titleId="pattern-list-title" title={t.library.list.title} onClose={onClose}>
      {patterns.length === 0 ? (
        <p className="text-sm font-semibold text-mm-muted">{t.library.list.emptyState}</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {patterns.map((saved) => (
            <PatternListRow
              key={saved.id}
              saved={saved}
              otherNames={patterns.filter((p) => p.id !== saved.id).map((p) => p.name)}
              onLoad={onLoad}
              onRename={onRename}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </Modal>
  );
}

interface PatternListRowProps {
  saved: SavedPattern;
  otherNames: string[];
  onLoad: (saved: SavedPattern) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

function PatternListRow({ saved, otherNames, onLoad, onRename, onDelete }: PatternListRowProps) {
  const { t } = useTranslation();
  const [isRenaming, setIsRenaming] = useState(false);
  const [draftName, setDraftName] = useState(saved.name);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const collision = otherNames.some((name) => normalizeName(name) === normalizeName(draftName));

  const handleDeleteClick = () => {
    if (confirmingDelete) {
      onDelete(saved.id);
    } else {
      setConfirmingDelete(true);
    }
  };

  const handleRenameSubmit = () => {
    const trimmed = draftName.trim();
    if (!trimmed || collision) return;
    onRename(saved.id, trimmed);
    setIsRenaming(false);
  };

  return (
    <li className="flex flex-col gap-2 rounded-cell border-2 border-mm-ink p-3">
      {isRenaming ? (
        <div className="flex flex-col gap-1">
          <input
            type="text"
            maxLength={40}
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            aria-label={t.library.list.renameAria(saved.name)}
            className="h-11 rounded-cell border-2 border-mm-ink bg-mm-paper px-3 text-mm-ink"
          />
          {collision && (
            <p className="text-sm font-semibold text-mm-red">{t.library.list.collisionWarning(draftName.trim())}</p>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!draftName.trim() || collision}
              onClick={handleRenameSubmit}
              aria-label={t.library.list.confirmRenameAria(saved.name)}
              className="flex h-11 flex-1 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-teal px-3 font-extrabold uppercase tracking-tight text-mm-ink disabled:opacity-40"
            >
              {t.library.list.confirm}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraftName(saved.name);
                setIsRenaming(false);
              }}
              aria-label={t.library.list.cancelRenameAria(saved.name)}
              className="flex h-11 flex-1 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper px-3 font-extrabold uppercase tracking-tight text-mm-ink"
            >
              {t.library.list.cancel}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div>
            <p className="font-extrabold text-mm-ink">{saved.name}</p>
            <p className="text-sm text-mm-muted">
              {t.library.list.summary({
                bars: saved.pattern.bars,
                beatsPerBar: saved.pattern.beatsPerBar,
                bpm: saved.pattern.bpm,
              })}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onLoad(saved)}
              aria-label={t.library.list.loadAria(saved.name)}
              className="flex h-11 flex-1 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-teal px-3 font-extrabold uppercase tracking-tight text-mm-ink"
            >
              {t.library.list.load}
            </button>
            <button
              type="button"
              onClick={() => setIsRenaming(true)}
              aria-label={t.library.list.renameAria(saved.name)}
              className="flex h-11 flex-1 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper px-3 font-extrabold uppercase tracking-tight text-mm-ink"
            >
              {t.library.list.rename}
            </button>
            <button
              type="button"
              onClick={handleDeleteClick}
              aria-label={
                confirmingDelete ? t.library.list.confirmDeleteAria(saved.name) : t.library.list.deleteAria(saved.name)
              }
              className={`flex h-11 flex-1 items-center justify-center rounded-cell border-2 border-mm-ink px-3 font-extrabold uppercase tracking-tight ${
                confirmingDelete ? 'bg-mm-red text-mm-paper' : 'bg-mm-paper text-mm-ink'
              }`}
            >
              {confirmingDelete ? t.library.list.confirmDelete : t.library.list.delete}
            </button>
          </div>
        </>
      )}
    </li>
  );
}
