import { useEffect, useRef } from 'react';

export interface ModalContent {
  eyebrow: string;
  title: string;
  description: string;
  details?: string[];
  actionLabel?: string;
  actionHref?: string;
}

interface InfoModalProps {
  content: ModalContent | null;
  onClose: () => void;
}

export function InfoModal({ content, onClose }: InfoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!content) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/55 p-5"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hydrova-modal-title"
        className="w-full max-w-[480px] rounded-[16px] border border-border bg-off-white p-6 text-left sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-secondary uppercase">
              {content.eyebrow}
            </p>
            <h2
              id="hydrova-modal-title"
              className="mt-2 font-display text-[26px] leading-[1.2] font-semibold text-primary sm:text-[30px]"
            >
              {content.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-border bg-surface text-primary transition-colors duration-150 hover:border-secondary hover:bg-cream/60 active:bg-cream"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <p className="mt-4 text-[15px] leading-[1.65] text-text-muted-aa">
          {content.description}
        </p>

        {content.details && content.details.length > 0 && (
          <ul className="mt-5 space-y-2 rounded-[12px] border border-border bg-surface p-4 text-[14px] leading-[1.55] text-text-primary">
            {content.details.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          {content.actionLabel && content.actionHref && (
            <a
              href={content.actionHref}
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 py-2.5 text-[14px] font-medium text-off-white transition-colors duration-150 hover:bg-secondary active:bg-primary/90"
            >
              {content.actionLabel}
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-primary/25 bg-surface px-6 py-2.5 text-[14px] font-medium text-primary transition-colors duration-150 hover:border-primary hover:bg-cream/50 active:bg-cream"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
