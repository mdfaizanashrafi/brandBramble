import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '../components/RouterLink';
import { SafeImage } from '../components/SafeImage';
import { BrandEnquiryForm } from '../components/BrandEnquiryForm';
import { ClosingCta } from '../components/ClosingCta';
import { BRAND_IMAGES } from '../data/images';
import { AGENCY_SERVICES, CAMPAIGN_OBJECTIVES } from '../data/taxonomy';
import { applyRouteSeo } from '../lib/seo';

export function ForBrandsPage() {
  useEffect(() => {
    applyRouteSeo({
      title: 'For Brands — BrandBramble Creator Partnerships',
      description:
        'Partner with BrandBramble for strategic creator discovery, vetted partnerships, campaign coordination, and transparent reporting across technology and gaming.',
      canonicalPath: '/for-brands',
    });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[var(--border-subtle)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">For brands</p>
              <h1 className="bb-h1 text-[var(--color-ink)]">
                Strategic creator selection, built around your commercial objective.
              </h1>
              <p className="text-[1.0625rem] leading-[1.65] text-[var(--color-slate-blue)] max-w-[56ch]">
                BrandBramble supports growth-stage and established mid-market brands across technology and gaming—plus selected startups with a clear launch goal. We combine qualitative editorial judgment with structured internal research to run calm, accountable creator partnerships.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link to="/for-brands#enquiry" className="bb-btn-primary">
                  <span>Share a campaign brief</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link to="/services" className="bb-btn-secondary">
                  <span>View all services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 overflow-hidden rounded-[14px] bg-[var(--color-blue-mist)] aspect-[4/3] lg:aspect-auto">
              <SafeImage
                src={BRAND_IMAGES.brandsArchitecture.src}
                alt={BRAND_IMAGES.brandsArchitecture.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Objectives (kept separate from Creator Archetypes) */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="bb-eyebrow text-[var(--color-cobalt)]">Campaign objectives</p>
          <h2 className="bb-h2 text-[var(--color-ink)]">
            Start with what the partnership needs to achieve.
          </h2>
          <p className="text-[1rem] leading-[1.65] text-[var(--color-slate-blue)]">
            Objectives describe your business goal—separate from creator archetypes. Once the goal is clear, we match the right mix of creator formats and voices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border-subtle)]">
          {CAMPAIGN_OBJECTIVES.map((objective, idx) => (
            <div
              key={objective.id}
              className="p-7 border-r border-b border-[var(--border-subtle)] bg-[#FAF8F4] space-y-2.5"
            >
              <p className="text-xs font-semibold text-[var(--color-cobalt)] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </p>
              <h3 className="text-[1.15rem] font-semibold text-[var(--color-ink)]">
                {objective.name}
              </h3>
              <p className="text-[0.92rem] leading-[1.6] text-[var(--color-slate-blue)]">
                {objective.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Agency Capabilities Summary */}
      <section className="border-y border-[var(--border-subtle)] bg-[#FAF8F4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">How we work</p>
              <h2 className="bb-h2 text-[var(--color-ink)]">From brief to transparent reporting.</h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-cobalt)] hover:text-[var(--color-cobalt-deep)] whitespace-nowrap"
            >
              <span>Full service breakdown</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
            {AGENCY_SERVICES.slice(0, 5).map((service) => (
              <div
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-6 items-baseline"
              >
                <div className="lg:col-span-5 flex items-baseline gap-4">
                  <span className="text-xs font-semibold text-[var(--color-slate-blue)] tabular-nums">
                    {service.number}
                  </span>
                  <h3 className="text-[1.2rem] font-semibold text-[var(--color-ink)]">
                    <Link
                      to={`/services#${service.slug}`}
                      className="hover:text-[var(--color-cobalt)] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h3>
                </div>
                <p className="lg:col-span-7 text-[0.95rem] leading-[1.6] text-[var(--color-slate-blue)]">
                  {service.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Fit & Limitations */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-3">
            <p className="bb-eyebrow text-[var(--color-cobalt)]">What to expect</p>
            <h2 className="bb-h2 text-[var(--color-ink)]">Clear expectations from day one.</h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
              <h3 className="text-[1.05rem] font-semibold text-[var(--color-ink)]">Good fit</h3>
              <ul className="space-y-2 text-[0.9375rem] text-[var(--color-slate-blue)] leading-relaxed">
                <li>Technology, SaaS, developer tools, hardware, and gaming brands.</li>
                <li>Teams with a defined launch, product, or ongoing partnership goal.</li>
                <li>Brands willing to respect creator voice and disclosure standards.</li>
              </ul>
            </div>
            <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
              <h3 className="text-[1.05rem] font-semibold text-[var(--color-ink)]">What we do not promise</h3>
              <ul className="space-y-2 text-[0.9375rem] text-[var(--color-slate-blue)] leading-relaxed">
                <li>Guaranteed views, virality, conversions, or search rankings.</li>
                <li>Self-serve SaaS access to internal BrandBramble Intelligence.</li>
                <li>Automated outreach without human review and suitability checks.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Brand Enquiry Section */}
      <section
        id="enquiry"
        className="scroll-mt-24 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24"
      >
        <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[#FAF8F4] p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">Campaign brief</p>
              <h2 className="bb-h2 text-[var(--color-ink)]">Start a brand enquiry.</h2>
              <p className="text-[0.95rem] leading-[1.65] text-[var(--color-slate-blue)]">
                Share the basics about your product, market, and objective. No account is required to submit a brief.
              </p>
            </div>
            <div className="lg:col-span-8">
              <BrandEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        headingStart="Creating for tech or gaming"
        headingAccent="audiences?"
        body="Explore our creator network pathways or submit your channel for future partnership consideration."
        buttonLabel="For Creators"
        buttonTo="/for-creators"
      />
    </div>
  );
}
