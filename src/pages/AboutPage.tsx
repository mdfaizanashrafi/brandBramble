import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../components/RouterLink';
import { SafeImage } from '../components/SafeImage';
import { ClosingCta } from '../components/ClosingCta';
import { BRAND_IMAGES } from '../data/images';
import { applyRouteSeo } from '../lib/seo';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Evidence before confidence',
    body: 'We ground creator recommendations in actual content, audience context, and clear rationale—never fabricated intelligence or vanity decks.',
  },
  {
    number: '02',
    title: 'Equal respect for both sides',
    body: 'Brands deserve thoughtful strategy and accountable coordination. Creators deserve clear briefs, fair terms, and room to keep their voice.',
  },
  {
    number: '03',
    title: 'Human judgment at every gate',
    body: 'Research workflows help surface options faster, but humans evaluate suitability, negotiate terms, and approve consequential claims.',
  },
  {
    number: '04',
    title: 'Honest scope and language',
    body: 'We only communicate markets, capabilities, and outcomes we can stand behind—never inventing offices, logos, testimonials, or guarantees.',
  },
];

export function AboutPage() {
  useEffect(() => {
    applyRouteSeo({
      title: 'About — BrandBramble Creator Partnerships Agency',
      description:
        'Learn how BrandBramble approaches intelligence-led creator partnerships across technology and gaming with human review and transparent terms.',
      canonicalPath: '/about',
    });
  }, []);

  return (
    <div>
      <section className="border-b border-[var(--border-subtle)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">About BrandBramble</p>
              <h1 className="bb-h1 text-[var(--color-ink)]">
                An intelligence-led agency built for better creator partnerships.
              </h1>
              <p className="text-[1.0625rem] leading-[1.65] text-[var(--color-slate-blue)] max-w-[58ch]">
                BrandBramble helps ambitious brands discover the right creators, build meaningful partnerships, and understand observed outcomes. We launch focused on technology and gaming—where credibility, technical clarity, and community respect matter most.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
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

            <div className="lg:col-span-5 overflow-hidden rounded-[14px] bg-[var(--color-linen)] aspect-[4/3] lg:aspect-auto">
              <SafeImage
                src={BRAND_IMAGES.heroCameraStudio.src}
                alt={BRAND_IMAGES.heroCameraStudio.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="bb-eyebrow text-[var(--color-cobalt)]">BrandBramble Intelligence</p>
            <h2 className="bb-h2 text-[var(--color-ink)]">
              Internal advantage, human-led service.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-[1.02rem] leading-[1.7] text-[var(--color-ink)]/85">
            <p>
              Behind the scenes, BrandBramble Intelligence supports how our team researches categories, maps creator archetypes against campaign objectives, flags suitability considerations, and organises campaign planning.
            </p>
            <p>
              It is an internal agency operating system—not a public SaaS subscription or open creator marketplace. Brands hire us for judgment, relationship care, and dependable execution; creators work with real people who have actually watched their work.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border-subtle)] bg-[#FAF8F4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22">
          <div className="max-w-xl space-y-3 mb-12">
            <p className="bb-eyebrow text-[var(--color-cobalt)]">Operating principles</p>
            <h2 className="bb-h2 text-[var(--color-ink)]">How we measure good work.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="border-t border-[var(--border-subtle)] pt-5 space-y-2.5"
              >
                <p className="text-xs font-semibold text-[var(--color-cobalt)] tabular-nums">
                  {item.number}
                </p>
                <h3 className="text-[1.25rem] font-semibold text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="text-[0.95rem] leading-[1.65] text-[var(--color-slate-blue)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
