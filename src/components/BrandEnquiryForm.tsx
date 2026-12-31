import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { CAMPAIGN_OBJECTIVES, INDUSTRIES } from '../data/taxonomy';
import {
  validateBrandEnquiry,
  type BrandEnquiryInput,
  type FieldErrors,
} from '../lib/validation';
import { Link } from './RouterLink';

const INITIAL_FORM: BrandEnquiryInput = {
  contactName: '',
  workEmail: '',
  companyName: '',
  companyWebsite: '',
  role: '',
  industry: 'technology',
  campaignObjective: '',
  budgetRange: '',
  targetMarket: '',
  timeline: '',
  message: '',
  consent: false,
  websiteHoneypot: '',
};

const BUDGET_OPTIONS = [
  'Prefer to discuss',
  'Under $15,000',
  '$15,000 – $40,000',
  '$40,000 – $100,000',
  '$100,000+',
];

const TIMELINE_OPTIONS = [
  'Within 30 days',
  '1–3 months',
  '3–6 months',
  'Exploring for later this year',
];

export function BrandEnquiryForm({ defaultIndustry }: { defaultIndustry?: string }) {
  const [form, setForm] = useState<BrandEnquiryInput>({
    ...INITIAL_FORM,
    industry: defaultIndustry || INITIAL_FORM.industry,
  });
  const [errors, setErrors] = useState<FieldErrors<BrandEnquiryInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [idempotencyKey] = useState(() =>
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `brand-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  );

  const updateField = <K extends keyof BrandEnquiryInput>(
    field: K,
    value: BrandEnquiryInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBrandEnquiry(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitError('Please review the highlighted fields before submitting.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch('/api/brand-enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, idempotencyKey }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: FieldErrors<BrandEnquiryInput>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error || 'We could not submit your enquiry right now. Please try again.',
        );
        return;
      }

      setSubmittedRef(payload.referenceId || 'received');
    } catch {
      setSubmitError('Network error while sending your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-[12px] bg-[var(--color-blue-mist)] p-7 sm:p-9 space-y-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[var(--color-cobalt)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
              Enquiry received
            </h3>
            <p className="text-[0.95rem] leading-relaxed text-[var(--color-ink)]">
              Thank you for sharing your campaign brief with BrandBramble. Your submission has been saved for review by our partnerships team.
            </p>
            <p className="text-[0.8125rem] text-[var(--color-slate-blue)] tabular-nums">
              Reference ID: {submittedRef}
            </p>
          </div>
        </div>
        <div className="pt-2">
          <button
            type="button"
            className="bb-btn-secondary"
            onClick={() => {
              setForm({ ...INITIAL_FORM, industry: defaultIndustry || 'technology' });
              setSubmittedRef(null);
              setErrors({});
            }}
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot field hidden from assistive tech and human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="brand-website-hp">Leave this field empty</label>
        <input
          id="brand-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.websiteHoneypot}
          onChange={(e) => updateField('websiteHoneypot', e.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[10px] border border-[#9B2C2C]/35 bg-[#FDF4F4] px-4 py-3 text-sm text-[#7A2020]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="brand-name" className="block text-sm font-medium text-[var(--color-ink)]">
            Your name <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <input
            id="brand-name"
            type="text"
            className="bb-input"
            value={form.contactName}
            onChange={(e) => updateField('contactName', e.target.value)}
            aria-invalid={Boolean(errors.contactName)}
            aria-describedby={errors.contactName ? 'brand-name-err' : undefined}
            placeholder="Alex Rivera"
            required
          />
          {errors.contactName && (
            <p id="brand-name-err" className="text-xs text-[#9B2C2C]">{errors.contactName}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="brand-email" className="block text-sm font-medium text-[var(--color-ink)]">
            Work email <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <input
            id="brand-email"
            type="email"
            className="bb-input"
            value={form.workEmail}
            onChange={(e) => updateField('workEmail', e.target.value)}
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? 'brand-email-err' : undefined}
            placeholder="alex@company.com"
            required
          />
          {errors.workEmail && (
            <p id="brand-email-err" className="text-xs text-[#9B2C2C]">{errors.workEmail}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="brand-company" className="block text-sm font-medium text-[var(--color-ink)]">
            Company <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <input
            id="brand-company"
            type="text"
            className="bb-input"
            value={form.companyName}
            onChange={(e) => updateField('companyName', e.target.value)}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? 'brand-company-err' : undefined}
            placeholder="Company name"
            required
          />
          {errors.companyName && (
            <p id="brand-company-err" className="text-xs text-[#9B2C2C]">{errors.companyName}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="brand-website" className="block text-sm font-medium text-[var(--color-ink)]">
            Company website <span className="text-[var(--color-slate-blue)] font-normal">(optional)</span>
          </label>
          <input
            id="brand-website"
            type="url"
            className="bb-input"
            value={form.companyWebsite}
            onChange={(e) => updateField('companyWebsite', e.target.value)}
            aria-invalid={Boolean(errors.companyWebsite)}
            aria-describedby={errors.companyWebsite ? 'brand-website-err' : undefined}
            placeholder="https://company.com"
          />
          {errors.companyWebsite && (
            <p id="brand-website-err" className="text-xs text-[#9B2C2C]">{errors.companyWebsite}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="brand-role" className="block text-sm font-medium text-[var(--color-ink)]">
            Role <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <input
            id="brand-role"
            type="text"
            className="bb-input"
            value={form.role}
            onChange={(e) => updateField('role', e.target.value)}
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? 'brand-role-err' : undefined}
            placeholder="Head of Growth, Marketing Lead..."
            required
          />
          {errors.role && (
            <p id="brand-role-err" className="text-xs text-[#9B2C2C]">{errors.role}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="brand-industry" className="block text-sm font-medium text-[var(--color-ink)]">
            Industry <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <select
            id="brand-industry"
            className="bb-input"
            value={form.industry}
            onChange={(e) => updateField('industry', e.target.value)}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? 'brand-industry-err' : undefined}
            required
          >
            {INDUSTRIES.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name}
              </option>
            ))}
            <option value="other">Other industry (future fit)</option>
          </select>
          {errors.industry && (
            <p id="brand-industry-err" className="text-xs text-[#9B2C2C]">{errors.industry}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="brand-objective" className="block text-sm font-medium text-[var(--color-ink)]">
            Primary campaign objective <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <select
            id="brand-objective"
            className="bb-input"
            value={form.campaignObjective}
            onChange={(e) => updateField('campaignObjective', e.target.value)}
            aria-invalid={Boolean(errors.campaignObjective)}
            aria-describedby={errors.campaignObjective ? 'brand-objective-err' : undefined}
            required
          >
            <option value="">Select an objective</option>
            {CAMPAIGN_OBJECTIVES.map((obj) => (
              <option key={obj.id} value={obj.id}>
                {obj.name}
              </option>
            ))}
          </select>
          {errors.campaignObjective && (
            <p id="brand-objective-err" className="text-xs text-[#9B2C2C]">{errors.campaignObjective}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="brand-budget" className="block text-sm font-medium text-[var(--color-ink)]">
            Estimated budget range <span className="text-[var(--color-slate-blue)] font-normal">(optional)</span>
          </label>
          <select
            id="brand-budget"
            className="bb-input"
            value={form.budgetRange}
            onChange={(e) => updateField('budgetRange', e.target.value)}
          >
            <option value="">Select a range</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="brand-market" className="block text-sm font-medium text-[var(--color-ink)]">
            Target market or region <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <input
            id="brand-market"
            type="text"
            className="bb-input"
            value={form.targetMarket}
            onChange={(e) => updateField('targetMarket', e.target.value)}
            aria-invalid={Boolean(errors.targetMarket)}
            aria-describedby={errors.targetMarket ? 'brand-market-err' : undefined}
            placeholder="e.g. UK, North America, Europe"
            required
          />
          {errors.targetMarket && (
            <p id="brand-market-err" className="text-xs text-[#9B2C2C]">{errors.targetMarket}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="brand-timeline" className="block text-sm font-medium text-[var(--color-ink)]">
            Target timeline <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <select
            id="brand-timeline"
            className="bb-input"
            value={form.timeline}
            onChange={(e) => updateField('timeline', e.target.value)}
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={errors.timeline ? 'brand-timeline-err' : undefined}
            required
          >
            <option value="">Select a timeline</option>
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p id="brand-timeline-err" className="text-xs text-[#9B2C2C]">{errors.timeline}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="brand-message" className="block text-sm font-medium text-[var(--color-ink)]">
          Campaign overview <span className="text-[var(--color-cobalt)]">*</span>
        </label>
        <textarea
          id="brand-message"
          rows={4}
          className="bb-input resize-y"
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'brand-message-err' : undefined}
          placeholder="Tell us about the product or launch, who you want to reach, and what a useful creator collaboration looks like."
          required
        />
        {errors.message && (
          <p id="brand-message-err" className="text-xs text-[#9B2C2C]">{errors.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            id="brand-consent"
            type="checkbox"
            checked={form.consent}
            onChange={(e) => updateField('consent', e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'brand-consent-err' : undefined}
            className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--color-cobalt)] shrink-0"
          />
          <span className="text-[0.875rem] leading-snug text-[var(--color-slate-blue)]">
            I agree that BrandBramble may store and review these details to respond to my enquiry, in line with the{' '}
            <Link to="/privacy" className="underline text-[var(--color-ink)] hover:text-[var(--color-cobalt)]">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="brand-consent-err" className="text-xs text-[#9B2C2C] pl-7">{errors.consent}</p>
        )}
      </div>

      <div className="pt-2">
        <button type="submit" disabled={submitting} className="bb-btn-primary">
          <span>{submitting ? 'Submitting enquiry…' : 'Send campaign enquiry'}</span>
          {!submitting && <ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}
