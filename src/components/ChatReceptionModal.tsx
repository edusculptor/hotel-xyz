import { FormEvent, useEffect, useRef, useState } from 'react';
import { ExternalLink, Send, X } from 'lucide-react';
import { HOTEL_INFO, RECEPTION_QUICK_REQUESTS } from '../data/conciergeData';

interface ChatReceptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function redirectToWhatsApp(url: string) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function ChatReceptionModal({ isOpen, onClose }: ChatReceptionModalProps) {
  const [roomNumber, setRoomNumber] = useState('');
  const [message, setMessage] = useState('');
  const [lastRedirectUrl, setLastRedirectUrl] = useState<string | null>(null);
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

  const buildWhatsAppUrl = (textBody: string) => {
    const trimmedRoom = roomNumber.trim();
    const trimmedMsg = textBody.trim();
    const formatted = trimmedRoom
      ? `Hello XYZ Hotel Reception (Room ${trimmedRoom}): ${trimmedMsg}`
      : `Hello XYZ Hotel Reception: ${trimmedMsg}`;
    return `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(formatted)}`;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    const url = buildWhatsAppUrl(trimmed);
    setLastRedirectUrl(url);
    redirectToWhatsApp(url);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    message.trim() || 'I would like assistance with my stay.'
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-[2px] p-5"
    >
      <div className="w-full max-w-md rounded-3xl bg-surface-container border border-outline-variant p-6 shadow-lg flex flex-col gap-5 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-accent-container text-on-accent-container flex items-center justify-center">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.07c-.24.68-1.41 1.3-1.96 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.42-5.21-4.63-.15-.2-1.24-1.65-1.24-3.15s.78-2.24 1.06-2.55c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.88 2.14.96 2.3.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.69-.15.28.1 1.77.84 2.08.99.3.15.51.23.58.35.08.13.08.73-.16 1.41z" />
              </svg>
            </div>
            <div>
              <h2
                id="chat-modal-title"
                className="font-headline text-[20px] leading-[28px] font-medium text-on-surface"
              >
                Chat with Reception
              </h2>
              <p className="font-body text-[12px] leading-[18px] text-on-surface-variant tabular-nums">
                WhatsApp · {HOTEL_INFO.phoneDisplay}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close reception chat"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant transition-colors duration-150 hover:border-accent hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] leading-[16px] tracking-wider uppercase font-medium text-on-surface-variant">
              Quick Chat Options
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {RECEPTION_QUICK_REQUESTS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMessage(preset)}
                  className={`text-left px-3.5 py-2.5 min-h-[44px] rounded-xl border text-[12px] leading-[16px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    message === preset
                      ? 'bg-accent-container border-accent text-on-accent-container'
                      : 'bg-surface-container-low border-outline-variant text-on-surface hover:border-accent'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="chat-room-number"
              className="font-label text-[12px] leading-[16px] tracking-wider uppercase font-medium text-on-surface-variant"
            >
              Room Number
            </label>
            <input
              id="chat-room-number"
              type="text"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              placeholder="e.g. 408"
              className="w-full min-h-[44px] rounded-xl bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent tabular-nums"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="chat-message"
              className="font-label text-[12px] leading-[16px] tracking-wider uppercase font-medium text-on-surface-variant"
            >
              Message
            </label>
            <textarea
              id="chat-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Select a quick option above or type your message..."
              className="w-full rounded-xl bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-[14px] leading-[22px] text-on-surface placeholder:text-outline focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
            />
          </div>

          {lastRedirectUrl && (
            <div className="rounded-xl bg-surface-container-low border border-accent p-3.5 text-[12px] leading-[18px] text-on-surface-variant flex items-center justify-between gap-3">
              <span>Redirected to WhatsApp reception.</span>
              <a
                href={lastRedirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-deep hover:underline whitespace-nowrap"
              >
                Open again
              </a>
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-medium transition-colors duration-150 hover:bg-accent hover:text-on-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Send to Reception</span>
            </button>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl bg-surface-container border border-outline-variant text-on-surface px-5 py-3 font-label text-[14px] font-medium transition-all duration-150 hover:border-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap"
            >
              <span>Open in WhatsApp</span>
              <ExternalLink className="w-4 h-4 text-accent-deep" aria-hidden="true" />
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
