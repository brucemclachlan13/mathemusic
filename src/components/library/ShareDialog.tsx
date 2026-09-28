import { useRef, useState } from 'react';
import { Modal } from '../ui/Modal';
import { buildShareUrl } from '../../lib/shareCodec';
import { useTranslation } from '../../i18n/useTranslation';
import type { PatternState } from '../../types/pattern';

interface ShareDialogProps {
  pattern: PatternState;
  onClose: () => void;
}

export function ShareDialog({ pattern, onClose }: ShareDialogProps) {
  const { t } = useTranslation();
  const url = buildShareUrl(pattern);
  const inputRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const canUseClipboard = typeof navigator !== 'undefined' && !!navigator.clipboard;
  const canUseShare = typeof navigator !== 'undefined' && !!navigator.share;

  const handleCopy = async () => {
    if (canUseClipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } else {
      inputRef.current?.select();
    }
  };

  const handleShare = async () => {
    if (canUseShare) {
      await navigator.share({ url, title: t.share.shareTitle });
    }
  };

  return (
    <Modal titleId="share-dialog-title" title={t.share.title} onClose={onClose}>
      <div className="flex flex-col gap-3">
        <input
          ref={inputRef}
          type="text"
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
          aria-label={t.share.linkAria}
          className="h-11 w-full rounded-cell border-2 border-mm-ink bg-mm-paper px-3 text-mm-ink"
        />
        {!canUseClipboard && <p className="text-sm text-mm-muted">{t.share.manualCopyHint}</p>}

        <button
          type="button"
          onClick={handleCopy}
          className="flex h-11 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-teal px-4 font-extrabold uppercase tracking-tight text-mm-ink"
        >
          {copied ? t.share.copied : t.share.copyLink}
        </button>

        {canUseShare && (
          <button
            type="button"
            onClick={handleShare}
            className="flex h-11 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper px-4 font-extrabold uppercase tracking-tight text-mm-ink"
          >
            {t.share.shareEllipsis}
          </button>
        )}
      </div>
    </Modal>
  );
}
