import { useTranslation } from '../../i18n/useTranslation';

interface PatternLibraryControlsProps {
  patternCount: number;
  storageUnavailable: boolean;
  onSave: () => void;
  onOpenList: () => void;
  onShare: () => void;
}

export function PatternLibraryControls({ patternCount, storageUnavailable, onSave, onOpenList, onShare }: PatternLibraryControlsProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={storageUnavailable}
          onClick={onSave}
          className="flex h-11 flex-1 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper px-3 font-extrabold uppercase tracking-tight text-mm-ink disabled:opacity-40"
        >
          {t.library.controls.save}
        </button>
        <button
          type="button"
          disabled={storageUnavailable}
          onClick={onOpenList}
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-cell border-2 border-mm-ink bg-mm-paper px-3 font-extrabold uppercase tracking-tight text-mm-ink disabled:opacity-40"
        >
          {t.library.controls.myPatterns}
          {patternCount > 0 && (
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-mm-ink bg-mm-yellow px-1 text-xs text-mm-ink">
              {patternCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={onShare}
          className="flex h-11 flex-1 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper px-3 font-extrabold uppercase tracking-tight text-mm-ink"
        >
          {t.library.controls.share}
        </button>
      </div>
      {storageUnavailable && (
        <p className="text-center text-xs font-semibold text-mm-muted">{t.library.controls.storageUnavailableNote}</p>
      )}
    </div>
  );
}
