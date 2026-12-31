export interface BrandEnquiryInput {
  contactName: string;
  workEmail: string;
  companyName: string;
  companyWebsite?: string;
  role: string;
  industry: string;
  campaignObjective: string;
  budgetRange?: string;
  targetMarket: string;
  timeline: string;
  message: string;
  consent: boolean;
  websiteHoneypot?: string;
  idempotencyKey?: string;
}

export interface CreatorApplicationInput {
  name: string;
  email: string;
  primaryPlatform: string;
  profileUrl: string;
  archetypeId: string;
  nicheDescription: string;
  audienceGeography?: string;
  portfolioUrl?: string;
  consent: boolean;
  websiteHoneypot?: string;
  idempotencyKey?: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(candidate);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizeHttpUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function validateBrandEnquiry(input: BrandEnquiryInput): {
  valid: boolean;
  errors: FieldErrors<BrandEnquiryInput>;
} {
  const errors: FieldErrors<BrandEnquiryInput> = {};

  if (!input.contactName || input.contactName.trim().length < 2) {
    errors.contactName = 'Please enter your name.';
  } else if (input.contactName.trim().length > 120) {
    errors.contactName = 'Name must be 120 characters or fewer.';
  }

  if (!input.workEmail || !EMAIL_RE.test(normalizeEmail(input.workEmail))) {
    errors.workEmail = 'Please enter a valid work email address.';
  }

  if (!input.companyName || input.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company name.';
  } else if (input.companyName.trim().length > 140) {
    errors.companyName = 'Company name must be 140 characters or fewer.';
  }

  if (input.companyWebsite && input.companyWebsite.trim() && !isSafeHttpUrl(input.companyWebsite)) {
    errors.companyWebsite = 'Please enter a valid website URL (e.g. https://example.com).';
  }

  if (!input.role || input.role.trim().length < 2) {
    errors.role = 'Please enter your role or title.';
  }

  if (!input.industry || !input.industry.trim()) {
    errors.industry = 'Please select an industry focus.';
  }

  if (!input.campaignObjective || !input.campaignObjective.trim()) {
    errors.campaignObjective = 'Please choose a primary campaign objective.';
  }

  if (!input.targetMarket || input.targetMarket.trim().length < 2) {
    errors.targetMarket = 'Please indicate your target market or region.';
  }

  if (!input.timeline || !input.timeline.trim()) {
    errors.timeline = 'Please choose an approximate timeline.';
  }

  if (!input.message || input.message.trim().length < 20) {
    errors.message = 'Please share a brief overview (at least 20 characters).';
  } else if (input.message.trim().length > 2500) {
    errors.message = 'Message must be 2,500 characters or fewer.';
  }

  if (!input.consent) {
    errors.consent = 'Please confirm consent so we can review and respond to your enquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCreatorApplication(input: CreatorApplicationInput): {
  valid: boolean;
  errors: FieldErrors<CreatorApplicationInput>;
} {
  const errors: FieldErrors<CreatorApplicationInput> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your name or channel name.';
  } else if (input.name.trim().length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  if (!input.email || !EMAIL_RE.test(normalizeEmail(input.email))) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.primaryPlatform || !input.primaryPlatform.trim()) {
    errors.primaryPlatform = 'Please choose your primary platform.';
  }

  if (!input.profileUrl || !isSafeHttpUrl(input.profileUrl)) {
    errors.profileUrl = 'Please enter a valid profile or channel URL.';
  }

  if (!input.archetypeId || !input.archetypeId.trim()) {
    errors.archetypeId = 'Please select the archetype that best fits your work.';
  }

  if (!input.nicheDescription || input.nicheDescription.trim().length < 20) {
    errors.nicheDescription = 'Please briefly describe your content focus and audience (at least 20 characters).';
  } else if (input.nicheDescription.trim().length > 1800) {
    errors.nicheDescription = 'Description must be 1,800 characters or fewer.';
  }

  if (input.portfolioUrl && input.portfolioUrl.trim() && !isSafeHttpUrl(input.portfolioUrl)) {
    errors.portfolioUrl = 'Please enter a valid portfolio or media-kit URL.';
  }

  if (!input.consent) {
    errors.consent = 'Please confirm consent to review your application.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
