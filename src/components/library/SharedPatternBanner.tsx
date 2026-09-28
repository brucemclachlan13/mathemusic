interface SharedPatternBannerProps {
  variant: 'loaded' | 'invalid';
  onSave: () => void;
  onDismiss: () => void;
}

export function SharedPatternBanner({ variant, onSave, onDismiss }: SharedPatternBannerProps) {
  const message =
    variant === 'loaded'
      ? 'Loaded a shared pattern.'
      : "That share link couldn't be read — starting with an empty grid.";

  return (
    <div className="flex items-center justify-between gap-3 border-b-2 border-mm-ink bg-mm-teal-soft px-3 py-2">
      <p className="text-sm font-semibold text-mm-ink">{message}</p>
      <div className="flex flex-none items-center gap-2">
        {variant === 'loaded' && (
          <button
            type="button"
            onClick={onSave}
            className="flex h-9 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper px-3 text-xs font-extrabold uppercase tracking-tight text-mm-ink"
          >
            Save to My Patterns
          </button>
        )}
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="flex h-9 w-9 flex-none items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper text-lg font-extrabold text-mm-ink"
        >
          ×
        </button>
      </div>
    </div>
  );
}
