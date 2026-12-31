import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { CREATOR_ARCHETYPES } from '../data/taxonomy';
import {
  validateCreatorApplication,
  type CreatorApplicationInput,
  type FieldErrors,
} from '../lib/validation';
import { Link } from './RouterLink';

const INITIAL_FORM: CreatorApplicationInput = {
  name: '',
  email: '',
  primaryPlatform: '',
  profileUrl: '',
  archetypeId: '',
  nicheDescription: '',
  audienceGeography: '',
  portfolioUrl: '',
  consent: false,
  websiteHoneypot: '',
};

const PLATFORM_OPTIONS = [
  'YouTube',
  'TikTok',
  'Instagram',
  'Twitch',
  'Newsletter / Blog',
  'Podcast',
  'X / LinkedIn',
  'GitHub / Technical docs',
];

export function CreatorApplicationForm({ defaultArchetype }: { defaultArchetype?: string }) {
  const [form, setForm] = useState<CreatorApplicationInput>({
    ...INITIAL_FORM,
    archetypeId: defaultArchetype || '',
  });
  const [errors, setErrors] = useState<FieldErrors<CreatorApplicationInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [idempotencyKey] = useState(() =>
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `creator-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  );

  const updateField = <K extends keyof CreatorApplicationInput>(
    field: K,
    value: CreatorApplicationInput[K],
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
    const validation = validateCreatorApplication(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitError('Please review the highlighted fields before submitting.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch('/api/creator-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, idempotencyKey }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: FieldErrors<CreatorApplicationInput>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error || 'We could not submit your application right now. Please try again.',
        );
        return;
      }

      setSubmittedRef(payload.referenceId || 'received');
    } catch {
      setSubmitError('Network error while sending your application. Please try again.');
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
              Application received
            </h3>
            <p className="text-[0.95rem] leading-relaxed text-[var(--color-ink)]">
              Thank you for introducing your work to BrandBramble. Submitting an application does not automatically publish your profile or establish exclusive representation.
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
              setForm({ ...INITIAL_FORM, archetypeId: defaultArchetype || '' });
              setSubmittedRef(null);
              setErrors({});
            }}
          >
            Submit another application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="creator-website-hp">Leave this field empty</label>
        <input
          id="creator-website-hp"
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
          <label htmlFor="creator-name" className="block text-sm font-medium text-[var(--color-ink)]">
            Name or channel <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <input
            id="creator-name"
            type="text"
            className="bb-input"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'creator-name-err' : undefined}
            placeholder="Your name or channel name"
            required
          />
          {errors.name && (
            <p id="creator-name-err" className="text-xs text-[#9B2C2C]">{errors.name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="creator-email" className="block text-sm font-medium text-[var(--color-ink)]">
            Contact email <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <input
            id="creator-email"
            type="email"
            className="bb-input"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'creator-email-err' : undefined}
            placeholder="you@example.com"
            required
          />
          {errors.email && (
            <p id="creator-email-err" className="text-xs text-[#9B2C2C]">{errors.email}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="creator-platform" className="block text-sm font-medium text-[var(--color-ink)]">
            Primary platform <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <select
            id="creator-platform"
            className="bb-input"
            value={form.primaryPlatform}
            onChange={(e) => updateField('primaryPlatform', e.target.value)}
            aria-invalid={Boolean(errors.primaryPlatform)}
            aria-describedby={errors.primaryPlatform ? 'creator-platform-err' : undefined}
            required
          >
            <option value="">Select a platform</option>
            {PLATFORM_OPTIONS.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
          {errors.primaryPlatform && (
            <p id="creator-platform-err" className="text-xs text-[#9B2C2C]">{errors.primaryPlatform}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="creator-url" className="block text-sm font-medium text-[var(--color-ink)]">
            Primary profile or channel URL <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <input
            id="creator-url"
            type="url"
            className="bb-input"
            value={form.profileUrl}
            onChange={(e) => updateField('profileUrl', e.target.value)}
            aria-invalid={Boolean(errors.profileUrl)}
            aria-describedby={errors.profileUrl ? 'creator-url-err' : undefined}
            placeholder="https://youtube.com/@yourchannel"
            required
          />
          {errors.profileUrl && (
            <p id="creator-url-err" className="text-xs text-[#9B2C2C]">{errors.profileUrl}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="creator-archetype" className="block text-sm font-medium text-[var(--color-ink)]">
            Closest creator archetype <span className="text-[var(--color-cobalt)]">*</span>
          </label>
          <select
            id="creator-archetype"
            className="bb-input"
            value={form.archetypeId}
            onChange={(e) => updateField('archetypeId', e.target.value)}
            aria-invalid={Boolean(errors.archetypeId)}
            aria-describedby={errors.archetypeId ? 'creator-archetype-err' : undefined}
            required
          >
            <option value="">Select an archetype</option>
            {CREATOR_ARCHETYPES.map((arch) => (
              <option key={arch.id} value={arch.id}>
                {arch.name} — {arch.shortDescription}
              </option>
            ))}
          </select>
          {errors.archetypeId && (
            <p id="creator-archetype-err" className="text-xs text-[#9B2C2C]">{errors.archetypeId}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="creator-geo" className="block text-sm font-medium text-[var(--color-ink)]">
            Primary audience geography <span className="text-[var(--color-slate-blue)] font-normal">(optional)</span>
          </label>
          <input
            id="creator-geo"
            type="text"
            className="bb-input"
            value={form.audienceGeography}
            onChange={(e) => updateField('audienceGeography', e.target.value)}
            placeholder="e.g. UK, US, Canada, Global English"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="creator-portfolio" className="block text-sm font-medium text-[var(--color-ink)]">
          Portfolio, media kit, or second link <span className="text-[var(--color-slate-blue)] font-normal">(optional)</span>
        </label>
        <input
          id="creator-portfolio"
          type="url"
          className="bb-input"
          value={form.portfolioUrl}
          onChange={(e) => updateField('portfolioUrl', e.target.value)}
          aria-invalid={Boolean(errors.portfolioUrl)}
          aria-describedby={errors.portfolioUrl ? 'creator-portfolio-err' : undefined}
          placeholder="https://..."
        />
        {errors.portfolioUrl && (
          <p id="creator-portfolio-err" className="text-xs text-[#9B2C2C]">{errors.portfolioUrl}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="creator-niche" className="block text-sm font-medium text-[var(--color-ink)]">
          What do you create and who watches? <span className="text-[var(--color-cobalt)]">*</span>
        </label>
        <textarea
          id="creator-niche"
          rows={4}
          className="bb-input resize-y"
          value={form.nicheDescription}
          onChange={(e) => updateField('nicheDescription', e.target.value)}
          aria-invalid={Boolean(errors.nicheDescription)}
          aria-describedby={errors.nicheDescription ? 'creator-niche-err' : undefined}
          placeholder="Briefly describe your topics, formats, and the types of brands or products you genuinely enjoy collaborating with."
          required
        />
        {errors.nicheDescription && (
          <p id="creator-niche-err" className="text-xs text-[#9B2C2C]">{errors.nicheDescription}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            id="creator-consent"
            type="checkbox"
            checked={form.consent}
            onChange={(e) => updateField('consent', e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'creator-consent-err' : undefined}
            className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--color-cobalt)] shrink-0"
          />
          <span className="text-[0.875rem] leading-snug text-[var(--color-slate-blue)]">
            I agree that BrandBramble may store and review this application internally in accordance with the{' '}
            <Link to="/privacy" className="underline text-[var(--color-ink)] hover:text-[var(--color-cobalt)]">
              privacy policy
            </Link>
            . I understand that joining the creator network does not imply exclusive representation.
          </span>
        </label>
        {errors.consent && (
          <p id="creator-consent-err" className="text-xs text-[#9B2C2C] pl-7">{errors.consent}</p>
        )}
      </div>

      <div className="pt-2">
        <button type="submit" disabled={submitting} className="bb-btn-primary">
          <span>{submitting ? 'Submitting application…' : 'Apply to creator network'}</span>
          {!submitting && <ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}
