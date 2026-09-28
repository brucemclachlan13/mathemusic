import { useTranslation } from '../i18n/useTranslation';

interface TransportControlsProps {
  isPlaying: boolean;
  isLoaded: boolean;
  onPlay: () => void;
  onStop: () => void;
  onClear: () => void;
}

export function TransportControls({ isPlaying, isLoaded, onPlay, onStop, onClear }: TransportControlsProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        disabled={!isLoaded}
        onClick={isPlaying ? onStop : onPlay}
        aria-label={isPlaying ? t.transport.stop : t.transport.play}
        className={`flex h-11 min-w-24 items-center justify-center rounded-cell border-2 border-mm-ink px-4 font-extrabold uppercase tracking-tight text-mm-ink disabled:opacity-40 ${
          isPlaying ? 'bg-mm-red text-mm-paper' : 'bg-mm-teal'
        }`}
      >
        {isLoaded ? (isPlaying ? t.transport.stop : t.transport.play) : t.transport.loadingSounds}
      </button>
      <button
        type="button"
        onClick={onClear}
        className="flex h-11 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper px-4 font-extrabold uppercase tracking-tight text-mm-ink"
      >
        {t.transport.clear}
      </button>
    </div>
  );
}
