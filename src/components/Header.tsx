import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, useRouter } from './RouterLink';

const NAV_ITEMS = [
  { label: 'For Brands', to: '/for-brands' },
  { label: 'For Creators', to: '/for-creators' },
  { label: 'Services', to: '/services' },
  { label: 'Insights', to: '/insights' },
  { label: 'About', to: '/about' },
];

export function Header() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-ivory)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-8">
        <Link
          to="/"
          className="text-[1.25rem] font-semibold tracking-[-0.03em] text-[var(--color-ink)] whitespace-nowrap shrink-0"
        >
          BrandBramble.
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isActive(item.to) ? 'page' : undefined}
              className="bb-nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link to="/contact" className="bb-btn-primary text-sm py-2.5 px-4.5">
            <span>Get in touch</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[var(--border-strong)] text-[var(--color-ink)] hover:bg-[var(--color-linen)] transition-colors"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--color-ivory)] px-5 sm:px-8 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive(item.to) ? 'page' : undefined}
                className={`py-3 text-[1rem] font-medium border-b border-[var(--border-subtle)] transition-colors ${
                  isActive(item.to)
                    ? 'text-[var(--color-cobalt)]'
                    : 'text-[var(--color-ink)] hover:text-[var(--color-cobalt)]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4">
              <Link to="/contact" className="bb-btn-primary w-full justify-center">
                <span>Get in touch</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
