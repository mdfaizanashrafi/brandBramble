import { useEffect, useState } from 'react';
import { BrandEnquiryForm } from '../components/BrandEnquiryForm';
import { CreatorApplicationForm } from '../components/CreatorApplicationForm';
import { applyRouteSeo } from '../lib/seo';

export function ContactPage() {
  const [audience, setAudience] = useState<'brand' | 'creator'>('brand');

  useEffect(() => {
    applyRouteSeo({
      title: 'Contact — BrandBramble',
      description:
        'Start a brand campaign enquiry or apply to the BrandBramble creator network. No account required.',
      canonicalPath: '/contact',
    });
  }, []);

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-3">
            <p className="bb-eyebrow text-[var(--color-cobalt)]">Get in touch</p>
            <h1 className="bb-h1 text-[var(--color-ink)]">
              Start a conversation.
            </h1>
            <p className="text-[1rem] leading-[1.65] text-[var(--color-slate-blue)]">
              Choose the pathway that fits you best. Both brand enquiries and creator applications are reviewed directly by our team—no account or login required.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Enquiry type"
            className="inline-flex p-1 rounded-[10px] border border-[var(--border-subtle)] bg-[#FAF8F4] gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'brand'}
              onClick={() => setAudience('brand')}
              className={`px-4 py-2.5 text-sm font-semibold rounded-[8px] transition-colors whitespace-nowrap cursor-pointer ${
                audience === 'brand'
                  ? 'bg-[var(--color-cobalt)] text-white'
                  : 'text-[var(--color-ink)] hover:bg-[var(--color-linen)]'
              }`}
            >
              Brand enquiry
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'creator'}
              onClick={() => setAudience('creator')}
              className={`px-4 py-2.5 text-sm font-semibold rounded-[8px] transition-colors whitespace-nowrap cursor-pointer ${
                audience === 'creator'
                  ? 'bg-[var(--color-cobalt)] text-white'
                  : 'text-[var(--color-ink)] hover:bg-[var(--color-linen)]'
              }`}
            >
              Creator application
            </button>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-5 space-y-2 text-[0.875rem] text-[var(--color-slate-blue)] leading-relaxed">
            <p>
              Submissions are stored privately for internal review and are never published automatically.
            </p>
            <p>
              We do not collect payment details through this website.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 rounded-[16px] border border-[var(--border-subtle)] bg-[#FAF8F4] p-7 sm:p-10">
          {audience === 'brand' ? (
            <div className="space-y-6">
              <div className="space-y-1.5 border-b border-[var(--border-subtle)] pb-5">
                <h2 className="bb-h3 text-[var(--color-ink)]">Campaign brief & brand enquiry</h2>
                <p className="text-sm text-[var(--color-slate-blue)]">
                  Tell us about your brand, objective, target market, and timeline.
                </p>
              </div>
              <BrandEnquiryForm />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-1.5 border-b border-[var(--border-subtle)] pb-5">
                <h2 className="bb-h3 text-[var(--color-ink)]">Creator network application</h2>
                <p className="text-sm text-[var(--color-slate-blue)]">
                  Introduce your channel, primary archetype, and audience focus. Network membership is non-exclusive.
                </p>
              </div>
              <CreatorApplicationForm />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
