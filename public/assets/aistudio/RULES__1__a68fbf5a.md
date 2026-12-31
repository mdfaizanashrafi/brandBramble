# BrandBramble — Rules (RULES)

**Version:** 1.0  
**Status:** Mandatory project rules  
**Date:** 31 December 2026

These rules apply to product decisions, code, content, integrations and production changes.

## 1. Business and product rules

1. BrandBramble launches as a creator partnerships agency.
2. The public website sells agency services; it is not a public SaaS product or creator marketplace at launch.
3. BrandBramble Intelligence is internal-first and supports research, discovery, qualification, matching, outreach and reporting.
4. Brands are the primary paying customers. Creators form the network; selective representation is a distinct relationship with explicit terms.
5. Technology and gaming are the initial verticals, not permanent restrictions in the data model or brand identity.
6. Initial ICP: growth-stage and established mid-market brands, with selective startups; pursue enterprise where fit and capability justify it.
7. Never claim global offices, client results, creator relationships, partnerships or capabilities that cannot be evidenced.
8. Never fabricate testimonials, case studies, metrics, audience data, awards, logos or outcomes.
9. Never guarantee campaign performance, revenue, virality, reach or search rankings.
10. Distinguish network membership from exclusive representation. Agreements must explain exclusivity, commission, term, termination, rights and conflicts.

## 2. Architecture rules

1. **Serverless-first is mandatory from launch.** Do not introduce a self-managed VM, always-on application server or Kubernetes cluster for the public website.
2. Prefer managed, usage-based services with clear purpose and cost implications.
3. Public content must use SSR, SSG or ISR as appropriate. Core content must exist in rendered HTML.
4. Begin with a modular monolith, not microservices.
5. Keep presentation, domain logic and infrastructure adapters separate.
6. Privileged operations execute server-side only.
7. Database access goes through a controlled data-access layer.
8. Validate typed contracts at API boundaries.
9. Keep serverless application execution stateless; do not rely on local filesystem persistence or in-memory state between invocations.
10. Use managed database connection pooling and serverless-compatible connection patterns.
11. Store media in object storage, not relational database blobs.
12. External integrations need timeouts, error handling, monitoring and documented failure modes.
13. Isolate provider-specific code where practical.
14. Every infrastructure service must have a documented purpose and owner.

## 3. Technology baseline

| Concern | Baseline |
|---|---|
| Hosting, CDN and serverless functions | Vercel |
| Database | Neon Postgres |
| Cache and rate limiting | Upstash |
| Internal/admin authentication | Clerk |
| Media/object storage | Cloudflare R2 |
| Error monitoring | Sentry |
| Product analytics | PostHog |
| Search monitoring | Google Search Console |
| Transactional email | Resend |

Confirm current provider limits, pricing, data residency and terms before production. These choices are a baseline, not a reason to ignore better evidence.

## 4. Code quality rules

1. Use clear names, cohesive modules and small focused functions.
2. Centralise business rules; avoid duplicated logic.
3. Prefer composition over unnecessary inheritance or abstraction.
4. Validate untrusted data at boundaries.
5. Do not suppress compiler, type or lint errors merely to pass a build.
6. Do not commit secrets, tokens, personal data or production data dumps.
7. Use separate environment configuration and credentials for preview and production.
8. Pin dependencies with a lockfile and review security advisories.
9. Remove dead code and abandoned flags.
10. Document material architectural changes.

## 5. API and data rules

1. APIs must evolve compatibly or be versioned.
2. Validate body, query, headers and upload metadata server-side.
3. Use consistent safe error responses; never leak stack traces, SQL or secrets.
4. Rate-limit public forms, authentication-sensitive endpoints and expensive operations.
5. Use idempotency where retries could duplicate records or notifications.
6. Use least-privilege database credentials and parameterised queries.
7. Define data ownership, retention and deletion for personal data.
8. Store only information needed to operate the agency.
9. Keep private creator data out of public endpoints.
10. Use migrations for schema changes and document recovery plans.

## 6. Security and privacy rules

1. HTTPS is mandatory.
2. Secrets belong in encrypted server-side environment variables or an approved secret manager.
3. Never expose server secrets through client-prefixed environment variables or frontend bundles.
4. Every admin operation must perform server-side authentication and authorization; hiding a UI control is not authorization.
5. Apply CSRF protections where the session model requires them.
6. Use secure cookie settings and sensible session expiry.
7. Protect forms with rate limits and suitable bot mitigation.
8. Safely render user-submitted text; avoid unsafe HTML injection.
9. Validate uploads by content type, size and file content—not extension alone.
10. Do not log passwords, tokens, full form payloads or unnecessary personal information.
11. Document data processors and keep privacy disclosures current.
12. Provide processes for applicable access, correction and deletion requests.
13. Obtain consent for non-essential tracking where required.
14. Run dependency and configuration security checks.

## 7. SEO rules — mandatory

### Search intent and keyword mapping
1. Every indexable page must target a clear, distinct search intent.
2. Assign a primary topic and a small set of naturally related secondary terms to each page.
3. Do not create separate pages for near-identical keyword variants unless intent and content genuinely differ.
4. Do not keyword-stuff titles, headings, body copy, URLs or alt text.
5. Validate search demand, competition, geography and intent; never invent search-volume claims.
6. Prioritise qualified commercial intent and topical authority over vanity traffic.
7. Use “creator partnerships” as the core brand concept; use “influencer marketing” where it accurately matches user language and service scope.

### Crawlability and rendering
1. Main copy, H1, links and CTA must be available in server-rendered or statically generated HTML.
2. Use stable, readable, lowercase, hyphenated URLs.
3. Every indexable page must return the intended successful status and have unique metadata.
4. Use self-referencing canonicals unless a deliberate canonical target is required.
5. Noindex preview, internal, duplicate and low-value pages where appropriate.
6. Do not block important pages or assets in robots.txt.
7. Sitemap includes only canonical, indexable URLs that return successful responses.
8. Use 301 redirects for permanent URL changes; avoid chains and loops.
9. Keep staging and preview deployments out of search indexes.
10. Keep canonical, robots and sitemap logic consistent.

### On-page content
1. Use one clear H1 and a logical heading hierarchy.
2. Titles and descriptions must be unique, accurate and useful.
3. Opening content must quickly explain who the page serves and what it offers.
4. Service pages explain process, deliverables, fit, limitations and next steps.
5. Industry pages must contain genuine industry-specific insight—not a find-and-replace template.
6. Insights must answer the reader's question with original value and reliable evidence.
7. Show author and reviewer information when expertise is relevant and real.
8. Do not fake freshness by changing dates without meaningful updates.
9. Link related pages contextually with descriptive anchor text.
10. Alt text describes meaningful image content; it is not a keyword list.

### Structured data
1. Use only schema types that accurately describe visible content.
2. Validate structured data before release.
3. Never add fake ratings, reviews, prices, locations, awards or client claims.
4. Organization information must match verified public information.
5. Structured data does not guarantee rich results.

### Content quality
1. No mass-produced doorway pages, spun content or thin programmatic SEO pages.
2. Do not scrape and lightly rewrite competitor content.
3. Cite reliable sources for platform, market, statistics and regulatory claims.
4. Add original analysis, practical frameworks, real experience or useful examples.
5. Disclose commercial relationships where legally or ethically required.
6. Correct or remove inaccurate content promptly.
7. AI may assist research and drafting, but a human must fact-check and approve publication.

### SEO publishing checklist
- [ ] Distinct search intent and primary topic defined.
- [ ] Content is useful, accurate and materially distinct.
- [ ] Title, description, H1 and canonical checked.
- [ ] Relevant internal links included.
- [ ] Images optimised and accessible.
- [ ] Structured data is truthful and valid where used.
- [ ] Indexability and status code are correct.
- [ ] Mobile rendering and performance checked.
- [ ] Sitemap and Search Console reflect the change.

## 8. UX and accessibility rules

1. Build mobile-first and responsive.
2. Use semantic HTML and native controls where possible.
3. Label every form field and provide accessible validation messages.
4. Ensure keyboard access and visible focus.
5. Do not use colour alone to communicate status.
6. Respect reduced-motion preferences.
7. Avoid intrusive popups and deceptive CTA patterns.
8. Keep the primary action clear.
9. Target WCAG 2.2 AA practices.
10. Detailed visual styling is decided in the dedicated UI/UX phase.

## 9. Testing and release rules

1. Test domain logic and validation with unit tests.
2. Integration-test database, email and third-party boundaries.
3. End-to-end test brand enquiry, creator application, admin review and content publishing.
4. Test SEO output: rendered HTML, metadata, canonical, robots, sitemap and status codes.
5. Run accessibility checks and manual keyboard tests.
6. CI must run formatting, linting, type checking and tests.
7. Production release requires review and rollback plan.
8. Use preview deployments; do not casually use production data in previews.
9. Monitor errors and conversion events after deployment.

## 10. Observability and cost rules

1. Monitor serverless invocation volume, duration, failures and provider limits.
2. Monitor database connections, latency, storage and backups.
3. Monitor email delivery and form failures.
4. Configure billing alerts where supported.
5. Review third-party scripts for privacy and performance impact.
6. Remove unused services.
7. Prefer the simplest architecture that meets validated needs.

## 11. Change control

Changes to positioning, public SaaS scope, core stack, data model, authentication, URL structure or personal-data collection require a documented decision before implementation. Update PRD, RULES and ARCH together when a decision affects all three.
