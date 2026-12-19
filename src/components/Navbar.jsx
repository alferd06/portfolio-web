import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { isValidValue } from '../utils/sanitize';

const NAV_ITEMS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    function handleViewportChange(event) {
      if (event.matches) {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleViewportChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleViewportChange);
    };
  }, [menuOpen]);

  const brandName = isValidValue(profile.name) ? profile.name : '';

  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm pt-3.5 md:pt-5 pb-3 px-4 sm:px-6 md:px-page-margin">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-gutter-sm sm:gap-gutter-md bg-surface-container-lowest border border-outline-variant rounded-full px-4 sm:px-6 py-2.5 sm:py-3 shadow-sm">
          {brandName && (
            <a
              href="#top"
              className="inline-flex items-center gap-gutter-sm text-on-surface hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-full transition-colors duration-state-change ease-state-change min-w-0"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
              <span className="font-headline text-headline-sm truncate">{brandName}</span>
            </a>
          )}

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xs">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded-full bg-primary text-on-primary font-label hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                mail
              </span>
              <span className="text-label-lg">Contact</span>
            </a>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                {menuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden mt-2 bg-surface-container-lowest border border-outline-variant rounded-lg p-2.5 shadow-sm flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] px-4 py-2.5 rounded-md flex items-center justify-between text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">{item.label}</span>
                <span className="material-symbols-outlined text-body-md text-outline" aria-hidden="true">
                  chevron_right
                </span>
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}