import { FormEvent, useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, Star, X } from 'lucide-react';
import { HOTEL_INFO } from '../data/conciergeData';

interface SocialConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SocialConnectModal({ isOpen, onClose }: SocialConnectModalProps) {
  const [rating, setRating] = useState(5);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedHandle, setCopiedHandle] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyHandle = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(HOTEL_INFO.social.instagramHandle);
      }
    } finally {
      setCopiedHandle(true);
      window.setTimeout(() => setCopiedHandle(false), 2000);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="social-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-[2px] p-5"
    >
      <div className="w-full max-w-md rounded-3xl bg-surface-container border border-outline-variant p-6 shadow-lg flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="social-modal-title"
              className="font-headline text-[20px] leading-[28px] font-medium text-on-surface"
            >
              Share Your Experience
            </h2>
            <p className="font-body text-[12px] leading-[18px] text-on-surface-variant">
              Tag {HOTEL_INFO.social.instagramHandle} or leave a note for our team
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close share experience dialog"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant transition-colors duration-150 hover:border-accent hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-xl bg-surface-container-low border border-outline-variant p-4 flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
              Official Social Handle
            </span>
            <span className="font-title text-[15px] font-medium text-on-surface">
              {HOTEL_INFO.social.instagramHandle}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyHandle}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg bg-surface-container border border-outline-variant text-[12px] font-medium text-on-surface hover:border-accent transition-colors whitespace-nowrap"
          >
            {copiedHandle ? (
              <>
                <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-accent-deep" aria-hidden="true" />
                <span>Copy Handle</span>
              </>
            )}
          </button>
        </div>

        {submitted ? (
          <div className="rounded-2xl bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-success font-medium text-[14px]">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>Thank You for Your Feedback</span>
            </div>
            <p className="text-[13px] leading-[20px] text-on-surface-variant">
              Your {rating}-star stay reflection has been shared with the XYZ Hotel hospitality team.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] uppercase tracking-wider font-medium text-on-surface-variant">
                How is your stay so far?
              </span>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5 stars`}
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      value <= rating
                        ? 'bg-accent-container border-accent text-accent-deep'
                        : 'bg-surface-container-low border-outline-variant text-outline'
                    }`}
                  >
                    <Star
                      className="w-4 h-4"
                      fill={value <= rating ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="guest-feedback-note"
                className="font-label text-[12px] uppercase tracking-wider font-medium text-on-surface-variant"
              >
                Guest Note (Optional)
              </label>
              <textarea
                id="guest-feedback-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share a highlight from your stay..."
                className="w-full rounded-xl bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-accent resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-medium transition-colors duration-150 hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Submit Guest Note
            </button>
          </form>
        )}

        <div className="flex items-center justify-center gap-5 pt-1 border-t border-outline-variant text-[12px] font-medium text-accent-deep">
          <a
            href={HOTEL_INFO.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[44px] hover:underline"
          >
            <span>Instagram</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          <span className="text-outline-variant" aria-hidden="true">·</span>
          <a
            href={HOTEL_INFO.social.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[44px] hover:underline"
          >
            <span>Google Reviews</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          <span className="text-outline-variant" aria-hidden="true">·</span>
          <a
            href={HOTEL_INFO.social.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[44px] hover:underline"
          >
            <span>Facebook</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
