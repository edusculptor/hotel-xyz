import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  BASIC_AMENITIES,
  HOTEL_INFO,
  MENU_CARD_ITEMS,
  OrderableItem,
} from '../data/conciergeData';

interface DiningMenuViewProps {
  onBack: () => void;
}

type CategoryFilter = 'All' | OrderableItem['category'];

const CATEGORY_TABS: CategoryFilter[] = [
  'All',
  'Basic Amenities',
  'Breakfast',
  'Starters & Light Bites',
  'Main Course',
  'Desserts & Beverages',
];

const ALL_ITEMS: OrderableItem[] = [...BASIC_AMENITIES, ...MENU_CARD_ITEMS];

const GROUPED_SECTIONS: Array<{
  title: OrderableItem['category'];
  subtitle: string;
  items: OrderableItem[];
}> = [
  {
    title: 'Basic Amenities',
    subtitle: 'Complimentary room essentials delivered on request',
    items: BASIC_AMENITIES,
  },
  {
    title: 'Breakfast',
    subtitle: 'Morning selections from the kitchen',
    items: MENU_CARD_ITEMS.filter((item) => item.category === 'Breakfast'),
  },
  {
    title: 'Starters & Light Bites',
    subtitle: 'Soups, salads, and light plates',
    items: MENU_CARD_ITEMS.filter(
      (item) => item.category === 'Starters & Light Bites'
    ),
  },
  {
    title: 'Main Course',
    subtitle: 'Freshly prepared signature entrées',
    items: MENU_CARD_ITEMS.filter((item) => item.category === 'Main Course'),
  },
  {
    title: 'Desserts & Beverages',
    subtitle: 'Sweets, teas, and freshly brewed coffee',
    items: MENU_CARD_ITEMS.filter(
      (item) => item.category === 'Desserts & Beverages'
    ),
  },
];

function redirectToWhatsApp(url: string) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function DiningMenuView({ onBack }: DiningMenuViewProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [roomNumber, setRoomNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [lastOrderUrl, setLastOrderUrl] = useState<string | null>(null);
  const trayCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isTrayOpen) return;
    trayCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsTrayOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isTrayOpen]);

  const visibleSections = useMemo(() => {
    if (activeCategory === 'All') return GROUPED_SECTIONS;
    return GROUPED_SECTIONS.filter((section) => section.title === activeCategory);
  }, [activeCategory]);

  const trayItems = useMemo(() => {
    return ALL_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0).map(
      (item) => ({
        item,
        qty: quantities[item.id],
      })
    );
  }, [quantities]);

  const totalCount = useMemo(
    () => trayItems.reduce((sum, entry) => sum + entry.qty, 0),
    [trayItems]
  );

  const handleSelectItem = (id: string) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
    setLastOrderUrl(null);
  };

  const updateQuantity = (id: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
    setLastOrderUrl(null);
  };

  const removeItem = (id: string) => {
    setQuantities((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handlePlaceOrder = (event: FormEvent) => {
    event.preventDefault();
    if (trayItems.length === 0) return;

    const lines = trayItems.map(
      ({ item, qty }) => `• ${item.name} × ${qty} (${item.category})`
    );
    const trimmedRoom = roomNumber.trim();
    const trimmedNotes = notes.trim();

    const messageParts = [
      trimmedRoom
        ? `Hello XYZ Hotel, here is an in-room order for Room ${trimmedRoom}:`
        : 'Hello XYZ Hotel, here is my in-room order:',
      '',
      ...lines,
    ];

    if (trimmedNotes) {
      messageParts.push('', `Notes: ${trimmedNotes}`);
    }

    const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
      messageParts.join('\n')
    )}`;

    setLastOrderUrl(whatsappUrl);
    redirectToWhatsApp(whatsappUrl);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-surface text-on-surface">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
        <div className="w-full max-w-4xl mx-auto px-5 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 min-h-[44px] pr-3 text-[13px] font-medium text-on-surface hover:text-accent-deep transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Welcome</span>
          </button>

          <span className="font-label text-[12px] tracking-widest uppercase font-medium text-accent-deep truncate">
            Menu &amp; Amenities
          </span>

          <button
            type="button"
            onClick={() => setIsTrayOpen(true)}
            aria-label={`View tray with ${totalCount} selected items`}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl bg-surface-container border border-outline-variant text-[13px] font-medium text-on-surface hover:border-accent transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ShoppingBag className="w-4 h-4 text-accent-deep" aria-hidden="true" />
            <span className="tabular-nums">Tray ({totalCount})</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-5 py-8 flex flex-col gap-7 pb-28">
        {/* Header */}
        <section className="flex flex-col items-center text-center gap-2 max-w-xl mx-auto">
          <span className="font-label text-[12px] leading-[16px] tracking-widest uppercase font-medium text-accent-deep">
            {HOTEL_INFO.brandName}
          </span>
          <h1 className="font-display text-[28px] md:text-[36px] leading-[36px] md:leading-[44px] font-semibold text-on-surface text-balance">
            Menu Card &amp; Amenities
          </h1>
          <p className="font-body text-[13px] md:text-[15px] leading-[22px] text-on-surface-variant text-pretty">
            Tap any item below to add it to your tray, then view your tray to send your order on WhatsApp.
          </p>
          <div className="w-12 h-px bg-accent mt-2" aria-hidden="true" />
        </section>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start md:justify-center overflow-x-auto pb-1">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface-container-low border border-outline-variant"
          >
            {CATEGORY_TABS.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active
                      ? 'bg-surface-container text-on-surface shadow-sm border border-outline-variant'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Menu Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {visibleSections.map((section) => (
            <section
              key={section.title}
              aria-labelledby={`section-${section.title}`}
              className="rounded-2xl bg-surface-container border border-outline-variant shadow-sm overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-outline-variant bg-surface-container-low/60 flex flex-col gap-0.5">
                <h2
                  id={`section-${section.title}`}
                  className="font-headline text-[20px] leading-[28px] font-medium text-on-surface"
                >
                  {section.title}
                </h2>
                <p className="text-[12px] leading-[18px] text-on-surface-variant">
                  {section.subtitle}
                </p>
              </div>

              <ul className="divide-y divide-outline-variant">
                {section.items.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  const isSelected = qty > 0;

                  return (
                    <li key={item.id}>
                      <div
                        className={`flex items-center justify-between gap-3 px-5 py-3.5 min-h-[56px] transition-colors duration-150 ${
                          isSelected
                            ? 'bg-accent-container/45'
                            : 'hover:bg-surface-container-low/50'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectItem(item.id)}
                          className="flex-1 min-w-0 text-left flex items-center gap-3 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
                        >
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-accent border-accent text-on-accent'
                                : 'border-outline-variant bg-surface-container'
                            }`}
                            aria-hidden="true"
                          >
                            {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                          </span>
                          <span className="font-title text-[15px] leading-[22px] font-medium text-on-surface">
                            {item.name}
                          </span>
                        </button>

                        {isSelected ? (
                          <div className="inline-flex items-center gap-1 rounded-xl bg-surface-container border border-outline-variant p-0.5 flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label={`Decrease ${item.name} quantity`}
                              className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-6 text-center text-[13px] font-semibold text-on-surface tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label={`Increase ${item.name} quantity`}
                              className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSelectItem(item.id)}
                            aria-label={`Add ${item.name} to tray`}
                            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl text-accent-deep hover:bg-accent-container transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </main>

      {/* Bottom View Tray Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 p-4 bg-gradient-to-t from-surface via-surface/95 to-transparent pointer-events-none">
        <div className="w-full max-w-md mx-auto pointer-events-auto">
          <button
            type="button"
            onClick={() => setIsTrayOpen(true)}
            className="w-full h-12 rounded-xl bg-primary text-on-primary px-5 font-label text-[14px] font-medium flex items-center justify-between shadow-lg transition-colors duration-150 hover:bg-accent hover:text-on-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>View Tray</span>
            </span>
            <span className="tabular-nums">
              {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
            </span>
          </button>
        </div>
      </div>

      {/* Tray Drawer / Modal */}
      {isTrayOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tray-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsTrayOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-[2px] p-5"
        >
          <div className="w-full max-w-md rounded-3xl bg-surface-container border border-outline-variant p-6 shadow-lg flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-accent-container text-on-accent-container flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="tray-modal-title"
                    className="font-headline text-[20px] leading-[28px] font-medium text-on-surface"
                  >
                    Your Tray
                  </h2>
                  <p className="font-body text-[12px] leading-[18px] text-on-surface-variant tabular-nums">
                    {totalCount} {totalCount === 1 ? 'item' : 'items'} · WhatsApp {HOTEL_INFO.phoneDisplay}
                  </p>
                </div>
              </div>

              <button
                ref={trayCloseRef}
                type="button"
                onClick={() => setIsTrayOpen(false)}
                aria-label="Close tray"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant transition-colors duration-150 hover:border-accent hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {trayItems.length === 0 ? (
              <div className="py-8 text-center flex flex-col items-center gap-2">
                <p className="text-[14px] text-on-surface-variant">
                  Your tray is currently empty.
                </p>
                <p className="text-[12px] text-outline">
                  Tap any amenity or menu item to add it here.
                </p>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="flex flex-col gap-4">
                <ul className="divide-y divide-outline-variant rounded-2xl bg-surface-container-low border border-outline-variant px-4">
                  {trayItems.map(({ item, qty }) => (
                    <li
                      key={item.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-medium text-on-surface">
                          {item.name}
                        </p>
                        <p className="text-[12px] text-on-surface-variant">
                          {item.category}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <div className="inline-flex items-center gap-1 rounded-xl bg-surface-container border border-outline-variant p-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-[13px] font-semibold text-on-surface tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-error transition-colors"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-room-number"
                    className="font-label text-[12px] tracking-wider uppercase font-medium text-on-surface-variant"
                  >
                    Room Number
                  </label>
                  <input
                    id="order-room-number"
                    type="text"
                    required
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    placeholder="e.g. 408"
                    className="w-full min-h-[44px] rounded-xl bg-surface-container-low border border-outline-variant px-3.5 py-2 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-accent tabular-nums"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-notes"
                    className="font-label text-[12px] tracking-wider uppercase font-medium text-on-surface-variant"
                  >
                    Special Instructions (Optional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any preferences or delivery note"
                    className="w-full min-h-[44px] rounded-xl bg-surface-container-low border border-outline-variant px-3.5 py-2 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-accent"
                  />
                </div>

                {lastOrderUrl && (
                  <div className="rounded-xl bg-surface-container-low border border-accent p-3.5 text-[12px] leading-[18px] text-on-surface-variant flex items-center justify-between gap-3">
                    <span>Order sent to WhatsApp ({HOTEL_INFO.phoneDisplay}).</span>
                    <a
                      href={lastOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-accent-deep hover:underline whitespace-nowrap"
                    >
                      Open again
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-medium transition-colors duration-150 hover:bg-accent hover:text-on-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Place Order on WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
