import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '../components/RouterLink';
import { ClosingCta } from '../components/ClosingCta';
import { AGENCY_SERVICES } from '../data/taxonomy';
import { applyRouteSeo } from '../lib/seo';

export function ServicesPage() {
  useEffect(() => {
    applyRouteSeo({
      title: 'Services — BrandBramble Creator Partnerships Agency',
      description:
        'Explore BrandBramble services: creator strategy, research and vetting, partnership negotiation, campaign management, reporting, and selective representation.',
      canonicalPath: '/services',
    });
  }, []);

  return (
    <div>
      <section className="border-b border-[var(--border-subtle)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">Services</p>
              <h1 className="bb-h1 text-[var(--color-ink)]">
                Structured agency support across every stage of a creator partnership.
              </h1>
              <p className="text-[1.0625rem] leading-[1.65] text-[var(--color-slate-blue)] max-w-[60ch]">
                Engage BrandBramble for an individual phase—such as discovery and vetting—or end-to-end launch coordination. Every engagement stays grounded in human review, clear deliverables, and transparent limits.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link to="/contact" className="bb-btn-primary">
                <span>Discuss a brief</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {AGENCY_SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services#${service.slug}`}
                className="text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors whitespace-nowrap"
              >
                <span className="text-[var(--color-slate-blue)] tabular-nums mr-1.5">
                  {service.number}.
                </span>
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 divide-y divide-[var(--border-subtle)]">
        {AGENCY_SERVICES.map((service) => (
          <article
            key={service.id}
            id={service.slug}
            className="scroll-mt-24 py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-4">
              <p className="bb-eyebrow text-[var(--color-cobalt)] tabular-nums">
                Service {service.number}
              </p>
              <h2 className="bb-h3 text-[var(--color-ink)]">{service.title}</h2>
              <p className="text-[0.95rem] leading-[1.65] text-[var(--color-slate-blue)]">
                {service.summary}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-slate-blue)]">
                  Process
                </h3>
                <ol className="space-y-2.5 text-[0.9375rem] text-[var(--color-ink)] leading-relaxed list-decimal list-inside marker:text-[var(--color-cobalt)] marker:font-semibold">
                  {service.process.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-slate-blue)]">
                  Key deliverables
                </h3>
                <ul className="space-y-2 text-[0.9375rem] text-[var(--color-ink)] leading-relaxed">
                  {service.deliverables.map((item) => (
                    <li key={item} className="pb-2 border-b border-[var(--border-subtle)] last:border-b-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 rounded-[12px] bg-[#FAF8F4] border border-[var(--border-subtle)] p-6">
                <div className="space-y-1.5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-ink)]">
                    Best fit
                  </h3>
                  <p className="text-[0.875rem] leading-relaxed text-[var(--color-slate-blue)]">
                    {service.bestFit}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-ink)]">
                    Scope & limitations
                  </h3>
                  <p className="text-[0.875rem] leading-relaxed text-[var(--color-slate-blue)]">
                    {service.scopeNote}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pb-16">
        <div className="border-t border-[var(--border-subtle)] pt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.95rem] text-[var(--color-slate-blue)]">
            Looking for vertical-specific context?
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/industries/technology"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-cobalt)]"
            >
              <span>Technology</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/industries/gaming"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-cobalt)]"
            >
              <span>Gaming</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
