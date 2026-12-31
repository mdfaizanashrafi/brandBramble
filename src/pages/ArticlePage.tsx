import { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '../components/RouterLink';
import { ClosingCta } from '../components/ClosingCta';
import { INSIGHT_ARTICLES } from '../data/taxonomy';
import { applyRouteSeo } from '../lib/seo';

export function ArticlePage({ slug }: { slug: string }) {
  const article = INSIGHT_ARTICLES.find((item) => item.slug === slug);

  useEffect(() => {
    if (!article) return;
    applyRouteSeo({
      title: `${article.title} — BrandBramble Insights`,
      description: article.metaDescription,
      canonicalPath: `/insights/${article.slug}`,
    });
  }, [article]);

  if (!article) {
    return (
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-24 space-y-6">
        <p className="bb-eyebrow text-[var(--color-cobalt)]">Not found</p>
        <h1 className="bb-h1 text-[var(--color-ink)]">Article not found.</h1>
        <p className="text-[1rem] text-[var(--color-slate-blue)]">
          The requested insight could not be found. Browse all published articles instead.
        </p>
        <Link to="/insights" className="bb-btn-secondary">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to insights</span>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <article className="max-w-[820px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <Link
          to="/insights"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-slate-blue)] hover:text-[var(--color-cobalt)] mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>All insights</span>
        </Link>

        <header className="space-y-5 border-b border-[var(--border-subtle)] pb-10 mb-10">
          <p className="text-sm text-[var(--color-slate-blue)]">
            <span className="text-[var(--color-cobalt)] font-semibold">{article.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </p>

          <h1 className="bb-h1 text-[var(--color-ink)]">{article.title}</h1>

          <p className="text-[1.125rem] leading-[1.6] text-[var(--color-slate-blue)]">
            {article.excerpt}
          </p>

          <p className="text-sm text-[var(--color-ink)] font-medium pt-1">
            By {article.author}
          </p>
        </header>

        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-[1.5rem] sm:text-[1.75rem] font-medium tracking-[-0.025em] leading-[1.2] text-[var(--color-ink)]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[1.03125rem] leading-[1.72] text-[var(--color-ink)]/90"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-[0.98rem] leading-[1.65] text-[var(--color-ink)]/90 pb-2 border-b border-[var(--border-subtle)] last:border-b-0"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <footer className="mt-14 pt-8 border-t border-[var(--border-subtle)] flex flex-wrap gap-6">
          {article.relatedRoutes.map((route) => (
            <Link
              key={route.to}
              to={route.to}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-cobalt)] hover:text-[var(--color-cobalt-deep)]"
            >
              <span>{route.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          ))}
        </footer>
      </article>

      <ClosingCta />
    </div>
  );
}
