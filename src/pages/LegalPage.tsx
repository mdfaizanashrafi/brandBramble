import { useEffect } from 'react';
import { applyRouteSeo } from '../lib/seo';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';

  useEffect(() => {
    applyRouteSeo({
      title: isPrivacy ? 'Privacy Policy — BrandBramble' : 'Terms of Use — BrandBramble',
      description: isPrivacy
        ? 'How BrandBramble collects, stores, and handles personal information submitted through brand enquiries and creator applications.'
        : 'Website and general service terms for BrandBramble.',
      canonicalPath: isPrivacy ? '/privacy' : '/terms',
    });
  }, [isPrivacy]);

  return (
    <div className="max-w-[820px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-10">
      <header className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
        <p className="bb-eyebrow text-[var(--color-cobalt)]">Legal</p>
        <h1 className="bb-h1 text-[var(--color-ink)]">
          {isPrivacy ? 'Privacy policy' : 'Terms of use'}
        </h1>
        <p className="text-sm text-[var(--color-slate-blue)]">
          Last updated: December 2026
        </p>
      </header>

      {isPrivacy ? (
        <div className="space-y-8 text-[0.98rem] leading-[1.7] text-[var(--color-ink)]/90">
          <section className="space-y-3">
            <h2 className="text-[1.35rem] font-semibold text-[var(--color-ink)]">
              Information we collect
            </h2>
            <p>
              When you submit a brand enquiry or creator application on this website, we collect only the information you explicitly provide in the form—such as your name, email address, company or channel details, campaign objective or creator archetype, links, and message. We do not collect payment details through this website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[1.35rem] font-semibold text-[var(--color-ink)]">
              How we use submissions
            </h2>
            <p>
              Brand enquiries and creator applications are reviewed internally by BrandBramble solely to evaluate potential partnerships and respond to your submission. Creator applications are never published publicly or shared with third-party brands without explicit permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[1.35rem] font-semibold text-[var(--color-ink)]">
              Consent, retention & rights
            </h2>
            <p>
              Forms require affirmative consent before submission. Information is retained only for as long as reasonably necessary to review enquiries, maintain active discussions, or meet legal obligations. You may request access to, correction of, or deletion of your submitted information by contacting the BrandBramble team.
            </p>
          </section>
        </div>
      ) : (
        <div className="space-y-8 text-[0.98rem] leading-[1.7] text-[var(--color-ink)]/90">
          <section className="space-y-3">
            <h2 className="text-[1.35rem] font-semibold text-[var(--color-ink)]">
              Agency information
            </h2>
            <p>
              This website provides general information about BrandBramble’s creator partnerships agency services across technology and gaming. Nothing on this site constitutes a binding commercial offer, representation contract, or guarantee of campaign performance, reach, revenue, or search rankings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[1.35rem] font-semibold text-[var(--color-ink)]">
              Creator network vs. representation
            </h2>
            <p>
              Submitting a creator application requests consideration for the non-exclusive BrandBramble creator network. Exclusive or selective representation is established only through a separate written agreement detailing scope, exclusivity, commission, term, termination, usage rights, and conflict management.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[1.35rem] font-semibold text-[var(--color-ink)]">
              Illustrative photography
            </h2>
            <p>
              Photography displayed across this website is illustrative editorial imagery and does not imply endorsement by or formal representation of the depicted individuals.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
