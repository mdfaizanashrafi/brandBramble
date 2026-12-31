import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '../components/RouterLink';
import { SafeImage } from '../components/SafeImage';
import { ClosingCta } from '../components/ClosingCta';
import { BRAND_IMAGES } from '../data/images';
import { applyRouteSeo } from '../lib/seo';

interface IndustryDetail {
  slug: 'technology' | 'gaming';
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  image: { src: string; alt: string };
  whatMatters: { title: string; body: string }[];
  useCases: { title: string; body: string }[];
  relevantArchetypes: { name: string; why: string }[];
  relatedInsight: { label: string; to: string };
}

const INDUSTRY_CONTENT: Record<'technology' | 'gaming', IndustryDetail> = {
  technology: {
    slug: 'technology',
    title: 'Technology',
    seoTitle: 'Technology Creator Partnerships — BrandBramble',
    seoDescription:
      'Creator strategy, vetting, and campaign management for SaaS, software, developer tools, AI products, and consumer hardware brands.',
    eyebrow: 'Industry · Technology',
    headline: 'Credible partnerships for products that need to be understood, not shouted.',
    intro:
      'Technical buyers, engineers, and discerning consumers tune out scripted ad reads fast. BrandBramble matches software, SaaS, developer tools, and hardware teams with creators who can evaluate products honestly and teach real workflows.',
    image: BRAND_IMAGES.heroDeskHardware,
    whatMatters: [
      {
        title: 'Substance over surface reach',
        body: 'A smaller creator respected by practitioners often influences more genuine evaluation than a broad general-interest slot.',
      },
      {
        title: 'Accurate, reproducible framing',
        body: 'Sandboxes, documentation, and honest limitation notes help technical creators demonstrate value without risking audience trust.',
      },
      {
        title: 'Long-term product narrative',
        body: 'Software and hardware categories compound when audiences see the product integrated naturally across multiple releases.',
      },
    ],
    useCases: [
      {
        title: 'SaaS & B2B software',
        body: 'Workflow walkthroughs, newsletter features, and practitioner commentary tailored to decision-makers and power users.',
      },
      {
        title: 'Developer tools & APIs',
        body: 'Hands-on coding demos, architecture explorations, and technical comparisons delivered by real builders.',
      },
      {
        title: 'Consumer hardware & audio',
        body: 'Long-term desk integration, thoughtful reviews, and head-to-head buying guidance grounded in daily use.',
      },
    ],
    relevantArchetypes: [
      { name: 'Developer', why: 'Demonstrates SDKs, APIs, and technical trade-offs with runnable clarity.' },
      { name: 'Educator', why: 'Turns complex onboarding or new features into approachable tutorials.' },
      { name: 'Professional', why: 'Connects product decisions to real industry workflows and constraints.' },
      { name: 'Reviewer', why: 'Supports buyer consideration with balanced hardware or software evaluation.' },
      { name: 'Lifestyle tech', why: 'Shows calm, everyday integration inside travel and studio setups.' },
      { name: 'News commentator', why: 'Frames major releases and category shifts at launch timing.' },
    ],
    relatedInsight: {
      label: 'Read: Evaluating technical and developer creators beyond subscriber counts',
      to: '/insights/evaluating-developer-and-technical-creators',
    },
  },
  gaming: {
    slug: 'gaming',
    title: 'Gaming',
    seoTitle: 'Gaming Creator Partnerships — BrandBramble',
    seoDescription:
      'Creator partnerships for game studios, publishers, PC builders, peripherals, and gaming hardware brands built on realistic timelines and community trust.',
    eyebrow: 'Industry · Gaming',
    headline: 'Authentic collaborations built around play, setups, and community respect.',
    intro:
      'Gaming audiences notice forced enthusiasm immediately. We help studios, publishers, and hardware brands plan respectful lead times, pick creators who genuinely fit the genre or rig, and manage launches cleanly from seeding to wrap-up.',
    image: BRAND_IMAGES.studioCollaboration,
    whatMatters: [
      {
        title: 'Realistic play and test windows',
        body: 'Rushed launch keys rarely produce memorable work. Creators need room to experience titles and test peripherals properly.',
      },
      {
        title: 'Genre and hardware alignment',
        body: 'Audience taste in simulation rigs, competitive shooters, indie narrative titles, and custom keyboards differs sharply.',
      },
      {
        title: 'Clear embargoes and disclosures',
        body: 'Written expectations around embargo timing, usage rights, and sponsorship disclosure protect both studio and creator goodwill.',
      },
    ],
    useCases: [
      {
        title: 'Publishers & studios',
        body: 'Reveal moments, beta feedback coverage, launch windows, and post-launch expansion beats designed for authentic play.',
      },
      {
        title: 'Gaming hardware & PC rigs',
        body: 'Custom build features, acoustic and thermal demonstrations, and long-term desk integration.',
      },
      {
        title: 'Peripherals & displays',
        body: 'Practical hands-on testing across monitors, keyboards, mice, audio gear, and capture setups.',
      },
    ],
    relevantArchetypes: [
      { name: 'Builder', why: 'Brings custom PC builds, desk setups, and hardware projects to life.' },
      { name: 'Entertainer', why: 'Creates high-retention narrative moments and community challenges.' },
      { name: 'Reviewer', why: 'Helps players weigh peripherals, displays, and release value honestly.' },
      { name: 'Deal hunter', why: 'Highlights bundles, seasonal drops, and timely launch value.' },
      { name: 'News commentator', why: 'Contextualises reveals, patches, and hardware announcements.' },
      { name: 'Educator', why: 'Guides players through settings, optimisation, and setup craft.' },
    ],
    relatedInsight: {
      label: 'Read: What gaming brands get wrong about creator briefs and launch timing',
      to: '/insights/building-trust-with-gaming-creators-and-studios',
    },
  },
};

export function IndustryPage({ vertical }: { vertical: 'technology' | 'gaming' }) {
  const data = INDUSTRY_CONTENT[vertical];

  useEffect(() => {
    applyRouteSeo({
      title: data.seoTitle,
      description: data.seoDescription,
      canonicalPath: `/industries/${data.slug}`,
    });
  }, [data]);

  return (
    <div>
      <section className="border-b border-[var(--border-subtle)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="bb-eyebrow text-[var(--color-cobalt)]">{data.eyebrow}</p>
              <h1 className="bb-h1 text-[var(--color-ink)]">{data.headline}</h1>
              <p className="text-[1.0625rem] leading-[1.65] text-[var(--color-slate-blue)] max-w-[54ch]">
                {data.intro}
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link to="/for-brands#enquiry" className="bb-btn-primary">
                  <span>Start a {data.title.toLowerCase()} brief</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link to="/for-creators" className="bb-btn-secondary">
                  <span>For creators</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-[14px] bg-[var(--color-linen)] aspect-[4/3] lg:aspect-auto">
              <SafeImage
                src={data.image.src}
                alt={data.image.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.whatMatters.map((item, idx) => (
            <div
              key={item.title}
              className="border-t border-[var(--border-subtle)] pt-5 space-y-2.5"
            >
              <p className="text-xs font-semibold text-[var(--color-cobalt)] tabular-nums">
                0{idx + 1}
              </p>
              <h2 className="text-[1.2rem] font-semibold text-[var(--color-ink)]">
                {item.title}
              </h2>
              <p className="text-[0.9375rem] leading-[1.6] text-[var(--color-slate-blue)]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--border-subtle)] bg-[#FAF8F4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="bb-eyebrow text-[var(--color-cobalt)]">Focus areas</p>
                <h2 className="bb-h2 text-[var(--color-ink)]">
                  Where we support {data.title.toLowerCase()} teams.
                </h2>
              </div>

              <div className="space-y-5 pt-2">
                {data.useCases.map((uc) => (
                  <div key={uc.title} className="border-t border-[var(--border-subtle)] pt-4 space-y-1.5">
                    <h3 className="text-[1.05rem] font-semibold text-[var(--color-ink)]">
                      {uc.title}
                    </h3>
                    <p className="text-[0.92rem] leading-[1.6] text-[var(--color-slate-blue)]">
                      {uc.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="bb-eyebrow text-[var(--color-cobalt)]">Common creator mix</p>
                <h2 className="bb-h3 text-[var(--color-ink)]">
                  Archetypes frequently matched in {data.title.toLowerCase()}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--border-subtle)]">
                {data.relevantArchetypes.map((arch) => (
                  <div
                    key={arch.name}
                    className="p-6 border-r border-b border-[var(--border-subtle)] bg-[var(--color-ivory)] space-y-1.5"
                  >
                    <h3 className="text-[1rem] font-semibold text-[var(--color-ink)]">
                      {arch.name}
                    </h3>
                    <p className="text-[0.875rem] leading-[1.55] text-[var(--color-slate-blue)]">
                      {arch.why}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                to={data.relatedInsight.to}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-cobalt)] hover:text-[var(--color-cobalt-deep)] pt-2"
              >
                <span>{data.relatedInsight.label}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-8">
          <p className="text-[0.95rem] text-[var(--color-slate-blue)]">
            Also explore our other launch vertical:
          </p>
          <Link
            to={vertical === 'technology' ? '/industries/gaming' : '/industries/technology'}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-cobalt)]"
          >
            <span>{vertical === 'technology' ? 'Gaming vertical' : 'Technology vertical'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
