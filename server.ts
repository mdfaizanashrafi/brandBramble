import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import dotenv from 'dotenv';
import {
  CREATOR_ARCHETYPES,
  CAMPAIGN_OBJECTIVES,
  INDUSTRIES,
  SITE_ROUTES,
} from './src/data/taxonomy.ts';
import {
  validateBrandEnquiry,
  validateCreatorApplication,
  normalizeEmail,
  normalizeHttpUrl,
} from './src/lib/validation.ts';
import type {
  BrandEnquiryInput,
  CreatorApplicationInput,
} from './src/lib/validation.ts';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

app.set('trust proxy', true);
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

// Security headers baseline
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// Simple per-IP sliding window rate limiter for public submission endpoints
const rateBucket = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBucket.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBucket.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBucket.set(ip, recent);
  return false;
}

// Local development/preview persistence (never logs personal messages or emails)
const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'submissions.json');

interface StoredSubmissions {
  brandEnquiries: Record<string, unknown>[];
  creatorApplications: Record<string, unknown>[];
}

function readSubmissions(): StoredSubmissions {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return { brandEnquiries: [], creatorApplications: [] };
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoredSubmissions>;
    return {
      brandEnquiries: Array.isArray(parsed.brandEnquiries) ? parsed.brandEnquiries : [],
      creatorApplications: Array.isArray(parsed.creatorApplications) ? parsed.creatorApplications : [],
    };
  } catch {
    return { brandEnquiries: [], creatorApplications: [] };
  }
}

function writeSubmissions(data: StoredSubmissions): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function getBaseUrl(req: express.Request): string {
  const envUrl = process.env.APP_URL;
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/$/, '');
  }
  const proto = req.protocol || 'https';
  const host = req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/taxonomy', (_req, res) => {
  res.json({
    industries: INDUSTRIES.filter((item) => item.active),
    creatorArchetypes: CREATOR_ARCHETYPES.filter((item) => item.active),
    campaignObjectives: CAMPAIGN_OBJECTIVES.filter((item) => item.active),
  });
});

app.post('/api/brand-enquiries', (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (isRateLimited(`brand:${clientIp}`)) {
    res.status(429).json({
      error: 'Too many submissions from this connection. Please wait a few minutes before trying again.',
    });
    return;
  }

  const body = (req.body || {}) as BrandEnquiryInput;

  // Honeypot silent drop
  if (typeof body.websiteHoneypot === 'string' && body.websiteHoneypot.trim().length > 0) {
    res.status(201).json({
      ok: true,
      referenceId: crypto.randomUUID(),
      message: 'Thank you. Your campaign enquiry has been received for review.',
    });
    return;
  }

  const result = validateBrandEnquiry(body);
  if (!result.valid) {
    res.status(400).json({
      error: 'Please review the highlighted fields and try again.',
      fieldErrors: result.errors,
    });
    return;
  }

  try {
    const store = readSubmissions();
    const idempotencyKey =
      typeof body.idempotencyKey === 'string' && body.idempotencyKey.trim()
        ? body.idempotencyKey.trim().slice(0, 80)
        : '';

    if (idempotencyKey) {
      const existing = store.brandEnquiries.find(
        (entry) => entry.idempotencyKey === idempotencyKey,
      );
      if (existing && typeof existing.id === 'string') {
        res.status(200).json({
          ok: true,
          referenceId: existing.id,
          message: 'Your campaign enquiry has already been received for review.',
        });
        return;
      }
    }

    const recordId = crypto.randomUUID();
    const now = new Date().toISOString();
    const newRecord = {
      id: recordId,
      contactName: body.contactName.trim(),
      workEmail: normalizeEmail(body.workEmail),
      companyName: body.companyName.trim(),
      companyWebsite: body.companyWebsite ? normalizeHttpUrl(body.companyWebsite) : '',
      role: body.role.trim(),
      industry: body.industry.trim(),
      campaignObjective: body.campaignObjective.trim(),
      budgetRange: body.budgetRange ? body.budgetRange.trim() : '',
      targetMarket: body.targetMarket.trim(),
      timeline: body.timeline.trim(),
      message: body.message.trim(),
      consent: true,
      consentRecordedAt: now,
      status: 'received',
      idempotencyKey: idempotencyKey || null,
      createdAt: now,
      updatedAt: now,
    };

    store.brandEnquiries.push(newRecord);
    writeSubmissions(store);

    res.status(201).json({
      ok: true,
      referenceId: recordId,
      message: 'Thank you. Your campaign enquiry has been saved for review by the BrandBramble team.',
    });
  } catch {
    res.status(500).json({
      error: 'We could not save your enquiry right now. Please try again shortly.',
    });
  }
});

app.post('/api/creator-applications', (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (isRateLimited(`creator:${clientIp}`)) {
    res.status(429).json({
      error: 'Too many submissions from this connection. Please wait a few minutes before trying again.',
    });
    return;
  }

  const body = (req.body || {}) as CreatorApplicationInput;

  // Honeypot silent drop
  if (typeof body.websiteHoneypot === 'string' && body.websiteHoneypot.trim().length > 0) {
    res.status(201).json({
      ok: true,
      referenceId: crypto.randomUUID(),
      message: 'Thank you. Your creator application has been received for review.',
    });
    return;
  }

  const result = validateCreatorApplication(body);
  if (!result.valid) {
    res.status(400).json({
      error: 'Please review the highlighted fields and try again.',
      fieldErrors: result.errors,
    });
    return;
  }

  try {
    const store = readSubmissions();
    const idempotencyKey =
      typeof body.idempotencyKey === 'string' && body.idempotencyKey.trim()
        ? body.idempotencyKey.trim().slice(0, 80)
        : '';

    if (idempotencyKey) {
      const existing = store.creatorApplications.find(
        (entry) => entry.idempotencyKey === idempotencyKey,
      );
      if (existing && typeof existing.id === 'string') {
        res.status(200).json({
          ok: true,
          referenceId: existing.id,
          message: 'Your creator application has already been received for review.',
        });
        return;
      }
    }

    const recordId = crypto.randomUUID();
    const now = new Date().toISOString();
    const newRecord = {
      id: recordId,
      name: body.name.trim(),
      email: normalizeEmail(body.email),
      primaryPlatform: body.primaryPlatform.trim(),
      profileUrl: normalizeHttpUrl(body.profileUrl),
      archetypeId: body.archetypeId.trim(),
      nicheDescription: body.nicheDescription.trim(),
      audienceGeography: body.audienceGeography ? body.audienceGeography.trim() : '',
      portfolioUrl: body.portfolioUrl ? normalizeHttpUrl(body.portfolioUrl) : '',
      consent: true,
      consentRecordedAt: now,
      status: 'received',
      idempotencyKey: idempotencyKey || null,
      createdAt: now,
      updatedAt: now,
    };

    store.creatorApplications.push(newRecord);
    writeSubmissions(store);

    res.status(201).json({
      ok: true,
      referenceId: recordId,
      message: 'Thank you. Your creator application has been saved for review by our partnerships team.',
    });
  } catch {
    res.status(500).json({
      error: 'We could not save your application right now. Please try again shortly.',
    });
  }
});

// Technical SEO routes
app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  res.type('text/plain');
  res.send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n'),
  );
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const urls = SITE_ROUTES.map(
    (route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n  </url>`,
  ).join('\n');

  res.type('application/xml');
  res.send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
  );
});

async function startServer(): Promise<void> {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BrandBramble server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start BrandBramble server:', err instanceof Error ? err.message : err);
  process.exit(1);
});
