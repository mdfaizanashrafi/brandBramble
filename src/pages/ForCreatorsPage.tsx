import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../components/RouterLink';
import { SafeImage } from '../components/SafeImage';
import { CreatorApplicationForm } from '../components/CreatorApplicationForm';
import { ClosingCta } from '../components/ClosingCta';
import { BRAND_IMAGES } from '../data/images';
import { CREATOR_ARCHETYPES } from '../data/taxonomy';
import { applyRouteSeo } from '../lib/seo';

export function ForCreatorsPage() {
  useEffect(() => {
    applyRouteSeo({
      title: 'For Creators — BrandBramble Creator Network',
      description:
        'Apply to the BrandBramble creator network for relevant technology and gaming brand collaborations, clear briefs, and optional selective representation.',
      canonicalPath: '/for-creators',
    });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[var(--border-subtle)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">For creators</p>
              <h1 className="bb-h1 text-[var(--color-ink)]">
                Relevant partnerships that respect your voice and your audience.
              </h1>
              <p className="text-[1.0625rem] leading-[1.65] text-[var(--color-slate-blue)] max-w-[56ch]">
                BrandBramble is not an open marketplace flooded with automated pitch blasts. We work with technology and gaming creators around clear briefs, fair terms, and products worth discussing openly.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link to="/for-creators#apply" className="bb-btn-primary">
                  <span>Apply to network</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link to="/for-creators#representation" className="bb-btn-secondary">
                  <span>Network vs. representation</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 overflow-hidden rounded-[14px] bg-[var(--color-blue-mist)] aspect-[4/3] lg:aspect-auto">
              <SafeImage
                src={BRAND_IMAGES.creatorsPortrait.src}
                alt={BRAND_IMAGES.creatorsPortrait.alt}
                loading="eager"
                className="w-full h-full object-cover object-[70%_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Network vs Selective Representation */}
      <section
        id="representation"
        className="scroll-mt-24 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22"
      >
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="bb-eyebrow text-[var(--color-cobalt)]">Clear terms</p>
          <h2 className="bb-h2 text-[var(--color-ink)]">
            Two distinct ways to work with BrandBramble.
          </h2>
          <p className="text-[1rem] leading-[1.65] text-[var(--color-slate-blue)]">
            We keep open network membership clearly separated from exclusive or selective representation so you always know where you stand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-[14px] border border-[var(--border-subtle)] bg-[#FAF8F4] p-7 sm:p-9 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-slate-blue)]">
                Non-exclusive
              </p>
              <h3 className="bb-h3 text-[var(--color-ink)]">Creator network</h3>
            </div>
            <p className="text-[0.95rem] leading-[1.65] text-[var(--color-slate-blue)]">
              Introduce your channel once so our team can consider you for relevant technology and gaming briefs. You remain free to work directly with any brand or agency.
            </p>
            <ul className="space-y-2.5 text-[0.9375rem] text-[var(--color-ink)] border-t border-[var(--border-subtle)] pt-5">
              <li>No exclusivity requirement.</li>
              <li>Project-by-project terms agreed before every collaboration.</li>
              <li>Your application is reviewed internally and never published automatically.</li>
              <li>Clear creative expectations and disclosure alignment.</li>
            </ul>
          </div>

          <div className="rounded-[14px] bg-[var(--color-blue-mist)] p-7 sm:p-9 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-cobalt)]">
                By mutual agreement
              </p>
              <h3 className="bb-h3 text-[var(--color-ink)]">Selective representation</h3>
            </div>
            <p className="text-[0.95rem] leading-[1.65] text-[var(--color-ink)]/85">
              For a small number of creators seeking dedicated commercial partnership management under a separate written agreement.
            </p>
            <ul className="space-y-2.5 text-[0.9375rem] text-[var(--color-ink)] border-t border-[var(--color-ink)]/15 pt-5">
              <li>Explicit written terms covering scope and exclusivity.</li>
              <li>Clear commission structure, agreement term, and termination notice.</li>
              <li>Defined usage rights and brand-conflict management.</li>
              <li>Always separate from standard creator network applications.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* All 9 Confirmed Creator Archetypes */}
      <section
        id="archetypes"
        className="scroll-mt-24 border-y border-[var(--border-subtle)] bg-[#FAF8F4]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="bb-eyebrow text-[var(--color-cobalt)]">Nine archetypes</p>
            <h2 className="bb-h2 text-[var(--color-ink)]">
              Where your work fits best.
            </h2>
            <p className="text-[1rem] leading-[1.65] text-[var(--color-slate-blue)]">
              Many creators blend more than one style. Choosing the closest archetype helps us match you with briefs suited to your natural format.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {CREATOR_ARCHETYPES.map((arch, idx) => (
              <div
                key={arch.id}
                className="border-t border-[var(--border-subtle)] pt-5 space-y-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[1.15rem] font-semibold text-[var(--color-ink)]">
                    {arch.name}
                  </h3>
                  <span className="text-xs font-medium text-[var(--color-slate-blue)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-[0.9rem] font-medium text-[var(--color-cobalt)]">
                  {arch.shortDescription}
                </p>
                <p className="text-[0.9rem] leading-[1.6] text-[var(--color-slate-blue)]">
                  {arch.detail}
                </p>
                <p className="text-[0.8125rem] text-[var(--color-ink)]/80 pt-1">
                  {arch.formats.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creator Application Form */}
      <section
        id="apply"
        className="scroll-mt-24 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24"
      >
        <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[#FAF8F4] p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">Apply</p>
              <h2 className="bb-h2 text-[var(--color-ink)]">Introduce your channel.</h2>
              <p className="text-[0.95rem] leading-[1.65] text-[var(--color-slate-blue)]">
                No account needed. Share your primary platform, archetype, and what kind of products or brands genuinely fit your audience.
              </p>
            </div>
            <div className="lg:col-span-8">
              <CreatorApplicationForm />
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        headingStart="Planning a technology or gaming"
        headingAccent="campaign?"
        body="Tell us what you are launching and our team will review how creators can support it."
        buttonLabel="For Brands"
        buttonTo="/for-brands"
      />
    </div>
  );
}
