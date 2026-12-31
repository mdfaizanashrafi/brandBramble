import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../components/RouterLink';
import { ClosingCta } from '../components/ClosingCta';
import { INSIGHT_ARTICLES } from '../data/taxonomy';
import { applyRouteSeo } from '../lib/seo';

const CATEGORIES = ['All', 'Strategy', 'Discovery & Vetting', 'Gaming'];

export function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    applyRouteSeo({
      title: 'Insights — BrandBramble Editorial',
      description:
        'Practical frameworks and field notes on creator strategy, vetting technical creators, and running respectful gaming partnerships.',
      canonicalPath: '/insights',
    });
  }, []);

  const visibleArticles =
    selectedCategory === 'All'
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <div>
      <section className="border-b border-[var(--border-subtle)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-8">
          <div className="max-w-2xl space-y-4">
            <p className="bb-eyebrow text-[var(--color-cobalt)]">Insights</p>
            <h1 className="bb-h1 text-[var(--color-ink)]">
              Practical perspectives on creator partnerships.
            </h1>
            <p className="text-[1.0625rem] leading-[1.65] text-[var(--color-slate-blue)]">
              Original frameworks and working notes on building credible collaborations across technology and gaming—written without inflated benchmarks or filler.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter insights by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-[8px] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[var(--color-ink)] text-[var(--color-ivory)]'
                      : 'border border-[var(--border-subtle)] bg-[#FAF8F4] text-[var(--color-ink)] hover:bg-[var(--color-linen)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
          {visibleArticles.map((article) => (
            <article
              key={article.slug}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-3 space-y-1 text-[0.875rem] text-[var(--color-slate-blue)]">
                <p className="font-medium text-[var(--color-ink)]">{article.category}</p>
                <p>{article.publishedAt} · {article.readTime}</p>
              </div>
              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-[clamp(1.45rem,2.3vw,1.9rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--color-ink)]">
                  <Link
                    to={`/insights/${article.slug}`}
                    className="hover:text-[var(--color-cobalt)] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="text-[0.95rem] leading-[1.65] text-[var(--color-slate-blue)]">
                  {article.excerpt}
                </p>
              </div>
              <div className="lg:col-span-2 flex lg:justify-end pt-1">
                <Link
                  to={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-cobalt)] hover:text-[var(--color-cobalt-deep)] whitespace-nowrap"
                >
                  <span>Read</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
