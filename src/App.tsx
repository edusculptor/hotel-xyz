import { useState } from 'react';
import { ChevronRight, Phone, Utensils, Wifi } from 'lucide-react';
import { ChatReceptionModal } from './components/ChatReceptionModal';
import { DiningMenuView } from './components/DiningMenuView';
import { SocialConnectModal } from './components/SocialConnectModal';
import { WifiModal } from './components/WifiModal';
import { HOTEL_INFO } from './data/conciergeData';

type ActiveModal = 'wifi' | 'chat' | 'social' | null;

export default function App() {
  const [view, setView] = useState<'welcome' | 'dining'>('welcome');
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  if (view === 'dining') {
    return <DiningMenuView onBack={() => setView('welcome')} />;
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between px-5 py-6 md:py-10 bg-surface text-on-surface">
      <div className="w-full max-w-md md:max-w-3xl flex flex-col gap-6 md:gap-8">
        {/* Header Section */}
        <header className="flex flex-col items-center text-center pt-2 pb-1 gap-2">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className="w-10 h-10 rounded-full border border-accent bg-surface-container flex items-center justify-center text-accent-deep"
              aria-hidden="true"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 20h16" />
                <path d="M6 20V8l6-4 6 4v12" />
                <path d="M10 20v-5a2 2 0 0 1 4 0v5" />
              </svg>
            </div>
            <span className="font-label text-[12px] leading-[16px] text-accent-deep tracking-widest uppercase font-medium">
              {HOTEL_INFO.brandName}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <h1 className="font-display text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] md:tracking-[-0.25px] font-semibold text-on-surface text-balance">
              {HOTEL_INFO.welcomeTitle}
            </h1>
            <p className="font-body text-[13px] leading-[20px] md:text-[15px] md:leading-[24px] text-on-surface-variant text-pretty">
              {HOTEL_INFO.welcomeSubtitle}
            </p>
          </div>

          <div className="w-12 h-px bg-accent mt-1" aria-hidden="true" />
        </header>

        {/* Main Action Section */}
        <main aria-label="Guest concierge actions">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: Chat with Reception */}
            <button
              type="button"
              onClick={() => setActiveModal('chat')}
              className="group flex items-center gap-4 w-full text-left rounded-2xl bg-surface-container border border-outline-variant p-5 shadow-sm transition-all duration-150 ease-out hover:border-accent hover:shadow-md active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-container text-on-accent-container flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.07c-.24.68-1.41 1.3-1.96 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.42-5.21-4.63-.15-.2-1.24-1.65-1.24-3.15s.78-2.24 1.06-2.55c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.88 2.14.96 2.3.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.69-.15.28.1 1.77.84 2.08.99.3.15.51.23.58.35.08.13.08.73-.16 1.41z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-title text-[17px] leading-[24px] font-semibold text-on-surface">
                  Chat with Reception
                </h2>
                <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                  We&apos;re just a message away.
                </p>
              </div>
              <ChevronRight
                className="w-5 h-5 text-accent-deep transition-transform duration-150 ease-out group-hover:translate-x-0.5 flex-shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            {/* Card 2: Call Reception (Direct tel: link, no modal) */}
            <a
              href={HOTEL_INFO.phoneHref}
              className="group flex items-center gap-4 w-full text-left rounded-2xl bg-surface-container border border-outline-variant p-5 shadow-sm transition-all duration-150 ease-out hover:border-accent hover:shadow-md active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-container text-on-accent-container flex items-center justify-center">
                <Phone className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-title text-[17px] leading-[24px] font-semibold text-on-surface">
                  Call Reception
                </h2>
                <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                  Need assistance? Give us a call.
                </p>
              </div>
              <ChevronRight
                className="w-5 h-5 text-accent-deep transition-transform duration-150 ease-out group-hover:translate-x-0.5 flex-shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            {/* Card 3: Order Food */}
            <button
              type="button"
              onClick={() => setView('dining')}
              className="group flex items-center gap-4 w-full text-left rounded-2xl bg-surface-container border border-outline-variant p-5 shadow-sm transition-all duration-150 ease-out hover:border-accent hover:shadow-md active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-container text-on-accent-container flex items-center justify-center">
                <Utensils className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-title text-[17px] leading-[24px] font-semibold text-on-surface">
                  Order Food
                </h2>
                <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                  Explore our menu and order directly.
                </p>
              </div>
              <ChevronRight
                className="w-5 h-5 text-accent-deep transition-transform duration-150 ease-out group-hover:translate-x-0.5 flex-shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            {/* Card 4: Wi-Fi Access */}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setActiveModal('wifi')}
              className="group flex items-center gap-4 w-full text-left rounded-2xl bg-surface-container border border-outline-variant p-5 shadow-sm transition-all duration-150 ease-out hover:border-accent hover:shadow-md active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-container text-on-accent-container flex items-center justify-center">
                <Wifi className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-title text-[17px] leading-[24px] font-semibold text-on-surface">
                  Wi-Fi Access
                </h2>
                <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                  Get connected with our complimentary Wi-Fi.
                </p>
              </div>
              <ChevronRight
                className="w-5 h-5 text-accent-deep transition-transform duration-150 ease-out group-hover:translate-x-0.5 flex-shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </main>

        {/* Social Media Section */}
        <section
          aria-labelledby="social-heading"
          className="flex flex-col items-center text-center gap-4 pt-2"
        >
          <h2
            id="social-heading"
            className="font-label text-[12px] leading-[16px] text-on-surface-variant uppercase tracking-widest font-medium"
          >
            Stay Connected
          </h2>

          <div className="flex items-center justify-center gap-4">
            <a
              href={HOTEL_INFO.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="XYZ Hotel on Instagram"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface transition-all duration-150 ease-out hover:border-accent hover:text-accent-deep active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href={HOTEL_INFO.social.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="XYZ Hotel on Google Reviews"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface transition-all duration-150 ease-out hover:border-accent hover:text-accent-deep active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </a>

            <a
              href={HOTEL_INFO.social.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="XYZ Hotel on Facebook"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface transition-all duration-150 ease-out hover:border-accent hover:text-accent-deep active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setActiveModal('social')}
            className="font-body text-[12px] leading-[18px] text-accent-deep hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-2 py-2 min-h-[44px]"
          >
            Follow us and share your experience.
          </button>
        </section>
      </div>

      {/* Footer */}
      <footer className="w-full max-w-md md:max-w-3xl pt-6 pb-1 mt-8 border-t border-outline-variant flex flex-col items-center text-center gap-1">
        <p className="font-body text-[12px] leading-[18px] text-on-surface">
          Thank you for choosing XYZ Hotel.
        </p>
        <p className="font-label text-[12px] leading-[16px] text-on-surface-variant font-medium">
          © 2026 XYZ Hotel. All rights reserved.
        </p>
      </footer>

      {/* Modals */}
      <WifiModal
        isOpen={activeModal === 'wifi'}
        onClose={() => setActiveModal(null)}
      />
      <ChatReceptionModal
        isOpen={activeModal === 'chat'}
        onClose={() => setActiveModal(null)}
      />
      <SocialConnectModal
        isOpen={activeModal === 'social'}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
