import { useEffect, useRef, useState } from 'react';
import { BRAND_INFO, NAV_ITEMS, type InfoModalKey } from '../data/siteContent';

interface HeaderProps {
  onOpenModal: (key: InfoModalKey) => void;
}

export function Header({ onOpenModal }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen]);

  const handleModalItemClick = (key: InfoModalKey) => {
    setIsMenuOpen(false);
    onOpenModal(key);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b border-border bg-off-white/95 backdrop-blur-sm transition-shadow duration-200 ${
        isScrolled
          ? 'shadow-[0_8px_24px_-12px_rgba(20,45,43,0.18)]'
          : 'shadow-none'
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between px-5 sm:h-[76px] sm:px-8 lg:h-[84px] lg:px-10">
        <a
          href="#top"
          onClick={() => setIsMenuOpen(false)}
          aria-label={`${BRAND_INFO.name} home`}
          className="inline-flex min-h-[44px] items-center gap-2.5 text-primary transition-opacity duration-150 hover:opacity-80 active:opacity-70"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="h-7 w-7 shrink-0"
          >
            <rect
              x="1.5"
              y="1.5"
              width="29"
              height="29"
              rx="7.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M16 7.5C12.7 12.1 10.5 14.9 10.5 18.2C10.5 21.2376 12.9624 23.7 16 23.7C19.0376 23.7 21.5 21.2376 21.5 18.2C21.5 14.9 19.3 12.1 16 7.5Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M13.6 18.5C13.6 19.8255 14.6745 20.9 16 20.9"
              stroke="#45665A"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-[20px] font-semibold tracking-[0.14em] text-primary sm:text-[22px]">
            {BRAND_INFO.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden sm:block">
          <ul className="flex items-center gap-5 md:gap-7 lg:gap-9">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[0.01em] text-text-primary transition-colors duration-150 hover:text-secondary active:text-primary lg:text-[14px]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => item.modalKey && onOpenModal(item.modalKey)}
                    className="inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[0.01em] text-text-primary transition-colors duration-150 hover:text-secondary active:text-primary lg:text-[14px]"
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-border bg-surface text-primary transition-colors duration-150 hover:border-secondary hover:bg-cream/50 active:bg-cream sm:hidden"
        >
          {isMenuOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 5.5H17M3 10H17M3 14.5H17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-40 border-b border-border bg-surface px-5 py-2 shadow-[0_16px_32px_-12px_rgba(20,45,43,0.18)] sm:hidden"
        >
          <ul className="divide-y divide-border">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex min-h-[48px] w-full items-center justify-between text-[15px] font-medium text-text-primary transition-colors duration-150 hover:text-secondary active:text-primary"
                  >
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      item.modalKey && handleModalItemClick(item.modalKey)
                    }
                    className="flex min-h-[48px] w-full items-center justify-between text-left text-[15px] font-medium text-text-primary transition-colors duration-150 hover:text-secondary active:text-primary"
                  >
                    <span>{item.label}</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
