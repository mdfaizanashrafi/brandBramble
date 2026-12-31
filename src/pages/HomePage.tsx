import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '../components/RouterLink';
import { SafeImage } from '../components/SafeImage';
import { ClosingCta } from '../components/ClosingCta';
import { BRAND_IMAGES } from '../data/images';
import {
  CREATOR_ARCHETYPES,
  INSIGHT_ARTICLES,
  INDUSTRIES,
} from '../data/taxonomy';
import { applyRouteSeo } from '../lib/seo';

const FOCUS_STRIP = [
  { label: 'Technology', to: '/industries/technology' },
  { label: 'Gaming', to: '/industries/gaming' },
  { label: 'Creator strategy', to: '/services#creator-strategy' },
  { label: 'Discovery & vetting', to: '/services#creator-discovery' },
  { label: 'Campaign management', to: '/services#campaign-management' },
  { label: 'Selective representation', to: '/for-creators#representation' },
];

export function HomePage() {
  const [selectedArchetypeId, setSelectedArchetypeId] = useState(CREATOR_ARCHETYPES[0].id);

  useEffect(() => {
    applyRouteSeo({
      title: 'BrandBramble — Creator Partnerships Agency',
      description:
        'BrandBramble is an intelligence-led creator partnerships agency helping ambitious technology and gaming brands build meaningful collaborations with creators.',
      canonicalPath: '/',
    });
  }, []);

  const activeArchetype =
    CREATOR_ARCHETYPES.find((item) => item.id === selectedArchetypeId) ||
    CREATOR_ARCHETYPES[0];

  return (
    <div>
      {/* Editorial Hero Collage */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
        {/* Subtle cobalt editorial bezier arc matching the styleboard motif */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 620"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full"
        >
          <path
            d="M 470 618 C 720 440, 1080 330, 1455 150"
            stroke="#3157C9"
            strokeWidth="1.75"
            strokeOpacity="0.82"
          />
        </svg>

        <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6 lg:pr-6">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">
                Creator partnerships agency
              </p>

              <h1 className="bb-hero-title text-[var(--color-ink)]">
                The right people.
                <br />
                The right{' '}
                <span className="text-[var(--color-cobalt)]">partnerships.</span>
              </h1>

              <p className="text-[1.0625rem] sm:text-[1.125rem] leading-[1.6] text-[var(--color-ink)]/85 max-w-[46ch]">
                We bring ambitious brands in technology and gaming together with exceptional creators to build meaningful collaborations.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link to="/for-brands" className="bb-btn-primary">
                  <span>For Brands</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link to="/for-creators" className="bb-btn-secondary">
                  <span>For Creators</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Photographic Collage */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-[560px] lg:max-w-none lg:min-h-[470px]">
                {/* Desktop asymmetric print-style collage */}
                <div className="hidden sm:grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-7 relative z-10 -rotate-[2deg] transition-transform duration-300 hover:rotate-0">
                    <div className="aspect-[3/4] overflow-hidden rounded-[6px] border-[5px] border-[#FAF8F4] bg-[var(--color-linen)]">
                      <SafeImage
                        src={BRAND_IMAGES.heroPortrait.src}
                        alt={BRAND_IMAGES.heroPortrait.alt}
                        loading="eager"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="col-span-5 flex flex-col gap-5">
                    <div className="relative z-10 rotate-[2.2deg] -ml-6 mt-2 transition-transform duration-300 hover:rotate-0">
                      <div className="aspect-[4/3] overflow-hidden rounded-[6px] border-[5px] border-[#FAF8F4] bg-[var(--color-linen)]">
                        <SafeImage
                          src={BRAND_IMAGES.heroCameraStudio.src}
                          alt={BRAND_IMAGES.heroCameraStudio.alt}
                          loading="eager"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="relative z-20 -ml-2 rotate-[-0.8deg] transition-transform duration-300 hover:rotate-0">
                      <div className="aspect-square overflow-hidden rounded-[6px] border-[5px] border-[#FAF8F4] bg-[var(--color-linen)]">
                        <SafeImage
                          src={BRAND_IMAGES.heroDeskHardware.src}
                          alt={BRAND_IMAGES.heroDeskHardware.alt}
                          loading="eager"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile clean stack */}
                <div className="sm:hidden grid grid-cols-2 gap-3">
                  <div className="col-span-2 aspect-[4/3] overflow-hidden rounded-[10px] bg-[var(--color-linen)]">
                    <SafeImage
                      src={BRAND_IMAGES.heroPortrait.src}
                      alt={BRAND_IMAGES.heroPortrait.alt}
                      loading="eager"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-[var(--color-linen)]">
                    <SafeImage
                      src={BRAND_IMAGES.heroCameraStudio.src}
                      alt={BRAND_IMAGES.heroCameraStudio.alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-[var(--color-linen)]">
                    <SafeImage
                      src={BRAND_IMAGES.heroDeskHardware.src}
                      alt={BRAND_IMAGES.heroDeskHardware.alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Capabilities & Focus Band (no fabricated client logos) */}
      <section aria-label="Agency focus areas" className="border-b border-[var(--border-subtle)] bg-[#FAF8F4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4">
            {FOCUS_STRIP.map((item, idx) => (
              <Link
                key={item.label}
                to={item.to}
                className={`text-center text-[0.875rem] font-medium text-[var(--color-slate-blue)] hover:text-[var(--color-cobalt)] transition-colors px-3 py-1 ${
                  idx > 0 ? 'lg:border-l lg:border-[var(--border-subtle)]' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Statement & 3 Numbered Pillars */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          <div className="lg:col-span-4 space-y-4 lg:pr-8">
            <h2 className="text-[clamp(1.9rem,3vw,2.55rem)] font-medium leading-[1.1] tracking-[-0.032em] text-[var(--color-ink)]">
              Good partnerships are never accidental.
            </h2>
            <p className="text-[0.95rem] leading-[1.6] text-[var(--color-slate-blue)] max-w-[34ch]">
              They are built on understanding — of your brand, your audience and the creative opportunity.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0">
            <div className="sm:border-l sm:border-[var(--border-subtle)] sm:px-6 lg:px-8 space-y-3">
              <p className="bb-eyebrow text-[var(--color-ink)] tabular-nums">
                01. Curated connections
              </p>
              <p className="text-[0.9375rem] leading-[1.6] text-[var(--color-slate-blue)]">
                Finding creators whose voice, craft and audience genuinely align with your brand and objective.
              </p>
            </div>

            <div className="sm:border-l sm:border-[var(--border-subtle)] sm:px-6 lg:px-8 space-y-3">
              <p className="bb-eyebrow text-[var(--color-ink)] tabular-nums">
                02. Meaningful partnerships
              </p>
              <p className="text-[0.9375rem] leading-[1.6] text-[var(--color-slate-blue)]">
                Building clear, respectful relationships that go beyond transactional one-off sponsored slots.
              </p>
            </div>

            <div className="sm:border-l sm:border-[var(--border-subtle)] sm:pl-6 lg:pl-8 space-y-3">
              <p className="bb-eyebrow text-[var(--color-ink)] tabular-nums">
                03. Creative impact
              </p>
              <p className="text-[0.9375rem] leading-[1.6] text-[var(--color-slate-blue)]">
                Combining strategic planning and careful execution with honest reporting on observed outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Blue Mist Pathways: Equal visual weight for Brands & Creators */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* For Brands Card */}
          <article className="group relative overflow-hidden rounded-[14px] bg-[var(--color-blue-mist)] min-h-[340px] sm:min-h-[360px] grid grid-cols-1 sm:grid-cols-12">
            <div className="relative z-10 sm:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="bb-eyebrow text-[var(--color-cobalt)]">For brands</p>
                <h3 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--color-ink)]">
                  Find the voices that move your brand forward.
                </h3>
                <p className="text-[0.9375rem] leading-[1.6] text-[var(--color-ink)]/80 max-w-[32ch]">
                  Discover creators who genuinely align with your audience and bring your product stories to life.
                </p>
              </div>
              <div>
                <Link to="/for-brands" className="bb-btn-primary text-sm">
                  <span>Partner with us</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative sm:col-span-5 h-56 sm:h-auto overflow-hidden">
              <SafeImage
                src={BRAND_IMAGES.brandsArchitecture.src}
                alt={BRAND_IMAGES.brandsArchitecture.alt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#E8EDFF] to-transparent"
              />
            </div>
          </article>

          {/* For Creators Card */}
          <article className="group relative overflow-hidden rounded-[14px] bg-[var(--color-blue-mist)] min-h-[340px] sm:min-h-[360px] grid grid-cols-1 sm:grid-cols-12">
            <div className="relative z-10 sm:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="bb-eyebrow text-[var(--color-cobalt)]">For creators</p>
                <h3 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--color-ink)]">
                  Make room for meaningful opportunities.
                </h3>
                <p className="text-[0.9375rem] leading-[1.6] text-[var(--color-ink)]/80 max-w-[32ch]">
                  Connect with technology and gaming brands that value your voice, craft and audience trust.
                </p>
              </div>
              <div>
                <Link
                  to="/for-creators"
                  className="bb-btn-secondary border-[var(--color-ink)]/50 bg-[#F5F2EC]/60 hover:bg-[#F5F2EC] text-sm"
                >
                  <span>Join our creator network</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative sm:col-span-5 h-56 sm:h-auto overflow-hidden">
              <SafeImage
                src={BRAND_IMAGES.creatorsPortrait.src}
                alt={BRAND_IMAGES.creatorsPortrait.alt}
                className="w-full h-full object-cover object-[70%_25%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#E8EDFF] to-transparent"
              />
            </div>
          </article>
        </div>
      </section>

      {/* Intelligence-Led Agency Approach & Initial Industries */}
      <section className="border-y border-[var(--border-subtle)] bg-[#FAF8F4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 overflow-hidden rounded-[14px] bg-[var(--color-linen)] aspect-[16/10] lg:aspect-auto">
              <SafeImage
                src={BRAND_IMAGES.studioCollaboration.src}
                alt={BRAND_IMAGES.studioCollaboration.alt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-1">
              <div className="space-y-5">
                <p className="bb-eyebrow text-[var(--color-cobalt)]">
                  Focused industries
                </p>
                <h2 className="bb-h2 text-[var(--color-ink)]">
                  Built for technology and gaming first.
                </h2>
                <p className="text-[1rem] leading-[1.65] text-[var(--color-slate-blue)]">
                  BrandBramble Intelligence operates behind the scenes to support research, vetting and planning—never as a self-serve marketplace. Every recommendation is reviewed by people who understand how technical and gaming audiences actually judge credibility.
                </p>
              </div>

              <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                {INDUSTRIES.map((industry) => (
                  <Link
                    key={industry.id}
                    to={`/industries/${industry.slug}`}
                    className="group flex items-start justify-between gap-4 py-5"
                  >
                    <div className="space-y-1">
                      <h3 className="text-[1.15rem] font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-cobalt)] transition-colors">
                        {industry.name}
                      </h3>
                      <p className="text-[0.9rem] leading-snug text-[var(--color-slate-blue)]">
                        {industry.subsectors.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-5 h-5 text-[var(--color-slate-blue)] group-hover:text-[var(--color-cobalt)] group-hover:translate-x-1 transition-all shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Nine Creator Archetypes Explorer */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="bb-eyebrow text-[var(--color-cobalt)]">Creator taxonomy</p>
            <h2 className="bb-h2 text-[var(--color-ink)]">
              Nine distinct ways creators build trust.
            </h2>
            <p className="text-[1rem] leading-[1.65] text-[var(--color-slate-blue)]">
              We keep creator archetypes separate from campaign objectives. Select an archetype to see how it fits naturally into a partnership plan.
            </p>
          </div>
          <Link
            to="/for-creators#archetypes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-cobalt)] hover:text-[var(--color-cobalt-deep)] whitespace-nowrap shrink-0"
          >
            <span>Explore creator pathways</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            role="tablist"
            aria-label="Creator archetypes"
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[var(--border-subtle)]"
          >
            {CREATOR_ARCHETYPES.map((arch) => {
              const selected = arch.id === activeArchetype.id;
              return (
                <button
                  key={arch.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedArchetypeId(arch.id)}
                  className={`text-left p-5 border-r border-b border-[var(--border-subtle)] transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[var(--color-blue-mist)] text-[var(--color-ink)]'
                      : 'bg-[var(--color-ivory)] hover:bg-[#FAF8F4] text-[var(--color-ink)]'
                  }`}
                >
                  <span
                    className={`block text-[0.95rem] font-semibold mb-1 ${
                      selected ? 'text-[var(--color-cobalt)]' : 'text-[var(--color-ink)]'
                    }`}
                  >
                    {arch.name}
                  </span>
                  <span className="block text-[0.8125rem] leading-snug text-[var(--color-slate-blue)]">
                    {arch.shortDescription}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-live="polite"
            className="lg:col-span-5 rounded-[14px] border border-[var(--border-subtle)] bg-[#FAF8F4] p-7 sm:p-8 space-y-5"
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--color-slate-blue)]">
                Selected archetype
              </p>
              <h3 className="bb-h3 text-[var(--color-ink)]">{activeArchetype.name}</h3>
            </div>

            <p className="text-[0.95rem] leading-[1.65] text-[var(--color-ink)]/85">
              {activeArchetype.detail}
            </p>

            <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
              <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--color-slate-blue)]">
                Common formats
              </p>
              <p className="text-[0.9rem] text-[var(--color-ink)]">
                {activeArchetype.formats.join(' · ')}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link to="/for-brands" className="text-sm font-semibold text-[var(--color-cobalt)] hover:text-[var(--color-cobalt-deep)] inline-flex items-center gap-1">
                <span>Plan a campaign</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <span className="text-[var(--color-stone)]" aria-hidden="true">·</span>
              <Link to="/for-creators#apply" className="text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-cobalt)] inline-flex items-center gap-1">
                <span>Apply as {activeArchetype.name.toLowerCase()}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Insights Preview */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="border-t border-[var(--border-subtle)] pt-14 sm:pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">Insights</p>
              <h2 className="bb-h2 text-[var(--color-ink)]">Practical notes on better partnerships.</h2>
            </div>
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-cobalt)] hover:text-[var(--color-cobalt-deep)] whitespace-nowrap shrink-0"
            >
              <span>Read all insights</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INSIGHT_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-5"
              >
                <div className="space-y-3">
                  <p className="text-[0.8125rem] text-[var(--color-slate-blue)]">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="text-[1.25rem] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-ink)]">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="hover:text-[var(--color-cobalt)] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="text-[0.9375rem] leading-[1.6] text-[var(--color-slate-blue)]">
                    {article.excerpt}
                  </p>
                </div>

                <div>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-cobalt)] transition-colors"
                  >
                    <span>Read article</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
