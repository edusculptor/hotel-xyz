import { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, Copy, Wifi, X } from 'lucide-react';
import { HOTEL_INFO } from '../data/conciergeData';

interface WifiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WifiModal({ isOpen, onClose }: WifiModalProps) {
  const [copiedField, setCopiedField] = useState<'password' | 'ssid' | null>(null);
  const [showGuide, setShowGuide] = useState(false);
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

  const copyValue = async (value: string, field: 'password' | 'ssid') => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
    } finally {
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wifi-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-[2px] p-5"
    >
      <div className="w-full max-w-sm rounded-3xl bg-surface-container border border-outline-variant p-6 shadow-lg flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-accent-container text-on-accent-container flex items-center justify-center">
              <Wifi className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div>
              <h2
                id="wifi-modal-title"
                className="font-headline text-[20px] leading-[28px] font-medium text-on-surface"
              >
                Complimentary Wi-Fi
              </h2>
              <p className="font-body text-[12px] leading-[18px] text-on-surface-variant">
                High-speed guest network
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close Wi-Fi details"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant transition-colors duration-150 hover:border-accent hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="rounded-xl bg-surface-container-low border border-outline-variant p-4 flex items-center justify-between gap-3">
            <div className="min-w-0 flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] tracking-wider uppercase font-medium text-on-surface-variant">
                Network Name (SSID)
              </span>
              <span className="font-title text-[15px] leading-[22px] font-medium text-on-surface select-all truncate">
                {HOTEL_INFO.wifi.ssid}
              </span>
            </div>
            <button
              type="button"
              onClick={() => copyValue(HOTEL_INFO.wifi.ssid, 'ssid')}
              aria-label="Copy network name"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-accent-deep hover:bg-accent-container/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {copiedField === 'ssid' ? (
                <Check className="w-4 h-4 text-success" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="rounded-xl bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] tracking-wider uppercase font-medium text-on-surface-variant">
              Password
            </span>
            <span className="font-title text-[15px] leading-[22px] font-medium text-on-surface select-all tabular-nums">
              {HOTEL_INFO.wifi.password}
            </span>
          </div>
        </div>

        {showGuide && (
          <div className="rounded-xl bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-2">
            <span className="font-label text-[12px] leading-[16px] tracking-wider uppercase font-medium text-accent-deep">
              Connection Guide
            </span>
            <ol className="list-decimal list-inside flex flex-col gap-1.5 text-[13px] leading-[19px] text-on-surface-variant">
              <li>Open the Wi-Fi settings on your phone or laptop.</li>
              <li>
                Select the network{' '}
                <span className="font-medium text-on-surface">{HOTEL_INFO.wifi.ssid}</span>.
              </li>
              <li>
                Paste or enter the password{' '}
                <span className="font-medium text-on-surface tabular-nums">
                  {HOTEL_INFO.wifi.password}
                </span>{' '}
                and tap Join.
              </li>
            </ol>
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => copyValue(HOTEL_INFO.wifi.password, 'password')}
            className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl bg-primary text-on-primary px-6 py-3 font-label text-[14px] leading-[20px] font-medium transition-colors duration-150 hover:bg-accent hover:text-on-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 whitespace-nowrap"
          >
            {copiedField === 'password' ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Password Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Password</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowGuide((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl bg-surface-container border border-outline-variant text-on-surface px-5 py-3 font-label text-[14px] leading-[20px] font-medium transition-all duration-150 hover:border-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-accent-deep" aria-hidden="true" />
            <span>{showGuide ? 'Hide Connection Guide' : 'Show Connection Guide'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
