import { useRef, useState } from 'react';
import { Modal } from '../ui/Modal';
import { buildShareUrl } from '../../lib/shareCodec';
import type { PatternState } from '../../types/pattern';

interface ShareDialogProps {
  pattern: PatternState;
  onClose: () => void;
}

export function ShareDialog({ pattern, onClose }: ShareDialogProps) {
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
      await navigator.share({ url, title: 'MatheMusic pattern' });
    }
  };

  return (
    <Modal titleId="share-dialog-title" title="Share Pattern" onClose={onClose}>
      <div className="flex flex-col gap-3">
        <input
          ref={inputRef}
          type="text"
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
          aria-label="Shareable link"
          className="h-11 w-full rounded-cell border-2 border-mm-ink bg-mm-paper px-3 text-mm-ink"
        />
        {!canUseClipboard && <p className="text-sm text-mm-muted">Select the link above and copy it manually.</p>}

        <button
          type="button"
          onClick={handleCopy}
          className="flex h-11 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-teal px-4 font-extrabold uppercase tracking-tight text-mm-ink"
        >
          {copied ? 'Copied!' : 'Copy Link'}
        </button>

        {canUseShare && (
          <button
            type="button"
            onClick={handleShare}
            className="flex h-11 items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper px-4 font-extrabold uppercase tracking-tight text-mm-ink"
          >
            Share…
          </button>
        )}
      </div>
    </Modal>
  );
}
