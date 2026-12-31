import { Link } from './RouterLink';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--color-ivory)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5 lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block text-[1.25rem] font-semibold tracking-[-0.03em] text-[var(--color-ink)]"
            >
              BrandBramble.
            </Link>
            <p className="text-[0.9375rem] leading-relaxed text-[var(--color-slate-blue)] max-w-xs">
              An intelligence-led creator partnerships agency helping ambitious technology and gaming brands build meaningful collaborations with creators.
            </p>
          </div>

          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--color-slate-blue)]">
                Pathways
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/for-brands" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    For Brands
                  </Link>
                </li>
                <li>
                  <Link to="/for-creators" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    For Creators
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--color-slate-blue)]">
                Industries
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/industries/technology" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    Technology
                  </Link>
                </li>
                <li>
                  <Link to="/industries/gaming" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    Gaming
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--color-slate-blue)]">
                Agency
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/insights" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link to="/for-creators#archetypes" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    Creator archetypes
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--color-slate-blue)]">
                Legal
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/privacy" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors">
                    Terms of use
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[0.8125rem] text-[var(--color-slate-blue)]">
          <p>© {new Date().getFullYear()} BrandBramble. All rights reserved.</p>
          <p>Photography on this site is illustrative editorial imagery.</p>
        </div>
      </div>
    </footer>
  );
}
