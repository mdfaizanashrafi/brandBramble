# BrandBramble — Architecture Document (ARCH)

**Version:** 1.0  
**Status:** Baseline architecture  
**Date:** 31 December 2026

## 1. Architecture summary

BrandBramble launches as a public creator partnerships agency website with lead capture, creator applications, editorial publishing and a small protected administration area.

The system is **serverless-first**:
- Static generation and server-side rendering for public pages.
- Serverless functions for form processing and privileged operations.
- Managed Postgres for persistent data.
- Managed object storage for media.
- Managed identity for internal administration.
- Managed analytics, error monitoring and email.

Start with a modular monolith, not microservices. The website is not a SaaS marketplace. BrandBramble Intelligence remains an internal system and may integrate later through controlled interfaces.

## 2. Principles

1. Serverless and managed infrastructure by default.
2. SEO-first rendering: meaningful public content exists in HTML before hydration.
3. Separate presentation, domain logic and infrastructure adapters.
4. Modular monolith with explicit domain boundaries.
5. Stateless serverless execution.
6. Least privilege and secure-by-default configuration.
7. Human approval for consequential actions and published claims.
8. Evidence before confidence; never fabricate intelligence or metrics.
9. Cost-aware and observable infrastructure.
10. Avoid premature microservices, public SaaS and operational complexity.

## 3. Logical system context

```mermaid
flowchart TD
    V[Brand and creator visitors] --> CDN[CDN / Edge]
    CDN --> WEB[Public website: SSR / SSG / ISR]
    WEB --> API[Serverless application endpoints]
    API --> DB[(Neon Postgres)]
    API --> MAIL[Resend]
    API --> CACHE[Upstash]
    API --> AUTH[Clerk: protected admin]
    WEB --> R2[Cloudflare R2: media]
    WEB --> ANALYTICS[PostHog]
    API --> SENTRY[Sentry]
    ADMIN[Internal team] --> AUTH
    AUTH --> WEB
    GSC[Google Search Console] -. Search monitoring .-> WEB
```

Search Console is an external monitoring tool, not a runtime dependency.

## 4. Technology baseline

| Layer | Technology | Responsibility |
|---|---|---|
| Hosting, CDN, serverless | Vercel | Web delivery, preview deployments, serverless functions |
| Frontend | Next.js + TypeScript | SSR, SSG, ISR, routing and UI |
| Database | Neon Postgres | Leads, creator applications, content metadata and taxonomies |
| Data access | Typed ORM/query layer, e.g. Drizzle | Migrations and safe typed access |
| Cache/rate limits | Upstash | Rate limiting and ephemeral coordination |
| Admin identity | Clerk | Internal authentication |
| Object storage | Cloudflare R2 | Images and approved media |
| Transactional email | Resend | Notifications and confirmations |
| Error monitoring | Sentry | Runtime errors and diagnostics |
| Product analytics | PostHog | Funnels and conversion analysis |
| SEO monitoring | Google Search Console | Indexing and query performance |

Confirm current provider limits, pricing, data residency and terms before production. Pin exact framework and library versions during implementation.

## 5. Application structure

### 5.1 Modular monolith domains
- **Content:** pages, articles, FAQs, publishing states and SEO metadata.
- **Taxonomy:** industries, services, creator archetypes and campaign objectives.
- **Brand enquiries:** submissions, qualification status and attribution.
- **Creator applications:** submissions, profile links, consent and review status.
- **Identity/access:** admin authentication, roles and authorization.
- **Notifications:** email templates and delivery.
- **Analytics:** event definitions and attribution.
- **SEO:** metadata, canonicals, sitemap, robots and structured data.
- **Media:** image metadata and object storage references.
- **Integrations:** adapters for email, analytics, monitoring and future internal intelligence workflows.

Modules may share domain types through explicit contracts; they must not reach into each other's persistence internals.

### 5.2 Suggested source layout

```text
src/
  app/
    (marketing)/
    (admin)/
    api/
  modules/
    content/
    taxonomy/
    brand-enquiries/
    creator-applications/
    identity/
    notifications/
    analytics/
    seo/
    media/
  components/
    ui/
    layout/
    forms/
  lib/
    db/
    env/
    validation/
    security/
    observability/
  server/
    services/
    repositories/
    integrations/
  styles/
  types/
  tests/
```

Adapt to framework conventions while preserving domain boundaries.

## 6. Rendering and SEO architecture

### Rendering strategy
- **SSG/ISR:** stable marketing pages, services, industry pages and approved evergreen insights.
- **SSR:** only for pages that genuinely require request-time data.
- **Client components:** limited to interactions requiring browser state.
- **Server functions/API routes:** forms, admin actions and integrations.

Main copy, headings, links and CTAs must be present in rendered HTML.

### Shared SEO utilities
Implement tested utilities for:
- Title and meta description.
- Canonical URL.
- Open Graph/social metadata.
- Robots directives.
- XML sitemap and robots.txt.
- Breadcrumbs and structured data.
- Redirects and internal linking.

Do not generate metadata from untrusted input without validation.

### Proposed URL patterns

```text
/
/about
/services
/services/creator-strategy
/services/creator-discovery
/services/campaign-management
/industries/technology
/industries/gaming
/for-brands
/for-creators
/insights
/insights/[article-slug]
/contact
```

These are patterns, not a requirement to publish every route immediately. Publish only pages with unique, useful content.

## 7. Data architecture

### Core entities

**BrandEnquiry**
- id, contact_name, work_email, company_name, company_website, role
- industry_id (nullable), campaign_objective, budget_range (optional)
- target_market, timeline, message
- source/medium/campaign (where permitted), status
- consent metadata, created_at, updated_at

**CreatorApplication**
- id, name, email, primary_platform, profile_url
- archetype_id, niche/description, audience_geography (optional)
- portfolio_url (optional), status, consent metadata
- created_at, updated_at

**CreatorArchetype**
- id, name, description, active

Seed the nine confirmed values: Reviewer, Educator, Entertainer, Builder, News commentator, Professional, Developer, Lifestyle tech and Deal hunter.

**CampaignObjective**
- id, name, description, active

Keep campaign objectives separate from creator archetypes. A creator may suit multiple objectives; an objective may be served by multiple creator archetypes.

**Industry**
- id, name, slug, description, active

Initial values include Technology and Gaming; schema must support future industries.

**ContentPage / Article**
- id, slug, content_type, title, body/blocks
- SEO fields, status, author, published_at, updated_at

**AdminProfile / Role**
Use Clerk as identity provider; store only the local role/profile mapping required. Enforce authorization server-side.

### Relationships

```mermaid
erDiagram
    INDUSTRY ||--o{ BRAND_ENQUIRY : classifies
    CREATOR_ARCHETYPE ||--o{ CREATOR_APPLICATION : classifies
    CAMPAIGN_OBJECTIVE }o--o{ CREATOR_ARCHETYPE : may_match
    ADMIN_PROFILE ||--o{ CONTENT_PAGE : authors
    ADMIN_PROFILE ||--o{ ARTICLE : authors
```

Represent campaign-objective/archetype matching through a join table only when matching functionality is implemented.

### Data handling
- Use migrations for schema changes.
- Store timestamps in UTC.
- Normalise email addresses for matching.
- Index common admin filters and unique slugs.
- Do not store payment details.
- Avoid unnecessary sensitive creator audience data.
- Define retention and deletion processes before production.

## 8. Serverless request flows

### Brand enquiry
1. Browser submits to a server-side endpoint/action.
2. Server validates schema and consent.
3. Rate limiter checks abuse signals.
4. Application service stores the enquiry in Neon.
5. Notification service sends a team email through Resend.
6. Optional acknowledgement email is sent.
7. Analytics event is recorded without exposing message contents or sensitive data.
8. Endpoint returns a safe confirmation.

If email fails after database persistence, preserve the enquiry and report delivery failure. If persistence fails, do not claim success. Use idempotency to avoid duplicates where practical.

### Creator application
Use the same pattern with creator-specific validation, consent and review workflow. Never publish creator information automatically.

### Content publishing
1. Authenticated editor creates or updates a draft.
2. Server checks role and validates fields.
3. Editorial review approves content.
4. Publish action updates status and timestamps.
5. Cache/ISR revalidation makes content available.
6. Sitemap/navigation update.
7. Monitoring checks response and metadata.

## 9. Authentication and authorization

- Public visitors need no account.
- Brand enquiries and creator applications need no account.
- Clerk is for internal/admin authentication.
- Start with minimal roles such as Admin, Editor and Reviewer.
- Every admin endpoint checks authorization server-side.
- Use least privilege and periodically review access.
- Do not build public creator dashboards or brand portals in release 1.

## 10. Caching, rate limiting and background work

- Use CDN/framework cache for public pages and static assets.
- Use ISR/revalidation after content updates.
- Use Upstash for rate limiting and short-lived coordination where required.
- Do not add a queue until asynchronous workloads justify it.
- If background processing becomes necessary, choose a managed serverless job/queue service after defining retries, idempotency and observability.
- Never rely on a serverless function continuing after its response has returned.

## 11. Media architecture

- Store approved public media in Cloudflare R2.
- Store object keys and metadata in Postgres, not binary files.
- Validate MIME type, file size and image dimensions.
- Strip unnecessary metadata from uploads where appropriate.
- Serve responsive, optimised images.
- Keep private uploads out of public buckets.

## 12. Observability

- Sentry for frontend and serverless exceptions.
- Structured logs with request/correlation IDs.
- Never log secrets, full form messages or unnecessary personal data.
- Monitor API failures, function duration and database latency.
- Monitor email delivery, rate-limit triggers and failed submissions.
- PostHog events: page view, CTA click, form start, form submit and enquiry success.
- Search Console: indexing, crawl issues, query impressions/clicks and organic landing pages.
- Establish alert thresholds after baseline usage is known.

## 13. CI/CD and environments

### Environments
- Local development.
- Preview/staging via Vercel preview deployments.
- Production.

### CI pipeline
1. Install from lockfile.
2. Format and lint.
3. Type-check.
4. Run unit tests.
5. Run integration tests against isolated resources.
6. Build.
7. Run SEO output checks.
8. Run security/dependency checks.
9. Deploy preview.
10. Human review and production promotion.

Use separate credentials and databases for preview and production. Never seed production with test data.

### Database deployment
Apply migrations as a controlled step. Prefer additive, backward-compatible changes. Verify recovery capability before risky migrations and document rollback/recovery.

## 14. Performance and accessibility

- Keep the critical rendering path small.
- Prefer server components/static output for content pages.
- Load third-party scripts only when necessary and privacy-compliant.
- Optimise images and use responsive formats.
- Avoid large client-side state libraries unless justified.
- Use semantic landmarks, accessible names, keyboard operation and visible focus.
- Respect reduced motion.
- Measure Core Web Vitals after launch.

## 15. Security checklist

- [ ] HTTPS and secure headers configured.
- [ ] Secrets are server-only and environment-scoped.
- [ ] Admin routes protected by server-side authorization.
- [ ] Input validation and safe output rendering implemented.
- [ ] Rate limiting on public submission endpoints.
- [ ] Upload validation implemented if uploads are enabled.
- [ ] Database access uses least privilege and safe queries.
- [ ] Error responses do not leak internals.
- [ ] Privacy and retention practices documented.
- [ ] Dependency and secret scanning enabled.
- [ ] Backups and restore process verified.

## 16. Cost and scaling

Keep fixed monthly costs low and let usage drive spend:
- Start on suitable managed tiers after checking current limits and production suitability.
- Set billing alerts and monitor functions, database, storage, analytics and email.
- Avoid always-on compute.
- Optimise queries and cache based on measurement.
- Upgrade tiers based on real traffic, reliability or collaboration needs.
- Do not split into microservices to solve hypothetical scale.
- Review vendor terms, pricing and data residency before storing material customer data.

## 17. Future BrandBramble Intelligence integration

BrandBramble Intelligence is not a public website feature at launch. Future integration should use authenticated service-to-service APIs or controlled internal workflows.

The website must not expose internal research, lead scoring, private creator data, data sources or internal prompts. AI-assisted recommendations affecting a brand or creator relationship require human review before external action.

Keep the initial model compatible with future links between brand leads, internal qualification records, creator applications, creator intelligence profiles, industries, campaign objectives, campaigns and approved performance evidence. Do not build these modules until validated by agency operations.

## 18. Architecture decision records

Maintain decision records for:
- Framework and rendering approach.
- ORM/data-access layer.
- Content authoring/CMS approach.
- Admin roles and authorization.
- Form spam protection.
- Analytics consent implementation.
- Media delivery and image optimisation.
- Background job provider, if introduced.
- Any departure from the serverless baseline.

## 19. Launch acceptance criteria

- Public content is SSR/SSG and crawlable.
- Core pages and forms work without user accounts.
- Admin access is protected by Clerk and server-side authorization.
- Form data persists in Neon; email failures do not lose submissions.
- Validation and rate limits are active.
- Media uses managed object storage/CDN.
- Sentry, PostHog and Search Console are configured appropriately.
- Sitemap, robots.txt, canonicals and structured data are validated.
- CI, preview deployment and production rollback are documented.
- No self-managed server or unnecessary microservice is required.
