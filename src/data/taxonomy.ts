export interface CreatorArchetype {
  id: string;
  name: string;
  shortDescription: string;
  detail: string;
  formats: string[];
  active: boolean;
}

export interface CampaignObjective {
  id: string;
  name: string;
  description: string;
  active: boolean;
}

export interface IndustryVertical {
  id: string;
  slug: 'technology' | 'gaming';
  name: string;
  headline: string;
  summary: string;
  subsectors: string[];
  active: boolean;
}

export interface AgencyService {
  id: string;
  number: string;
  slug: string;
  title: string;
  summary: string;
  process: string[];
  deliverables: string[];
  bestFit: string;
  scopeNote: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  metaDescription: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedRoutes: { label: string; to: string }[];
}

/**
 * Nine confirmed creator archetypes.
 * Archetypes classify creators; campaign objectives classify what a brand wants to achieve.
 * These concepts remain deliberately separate.
 */
export const CREATOR_ARCHETYPES: CreatorArchetype[] = [
  {
    id: 'reviewer',
    name: 'Reviewer',
    shortDescription: 'Product reviews and comparisons.',
    detail: 'Structured evaluation of hardware, software, or games—focusing on trade-offs, durability, real usage, and clear buyer guidance.',
    formats: ['Long-form reviews', 'Head-to-head comparisons', 'First-impression breakdowns'],
    active: true,
  },
  {
    id: 'educator',
    name: 'Educator',
    shortDescription: 'Tutorials and explainers.',
    detail: 'Clear step-by-step instruction that helps audiences understand complex products, workflows, mechanics, or concepts.',
    formats: ['Guided tutorials', 'Concept explainers', 'Workflow walkthroughs'],
    active: true,
  },
  {
    id: 'entertainer',
    name: 'Entertainer',
    shortDescription: 'Technology-related entertainment.',
    detail: 'High-retention storytelling, challenges, sketches, and creative experiments anchored in tech or gaming culture.',
    formats: ['Challenge formats', 'Narrative videos', 'Short-form series'],
    active: true,
  },
  {
    id: 'builder',
    name: 'Builder',
    shortDescription: 'PC builds, setups and projects.',
    detail: 'Hands-on makers documenting desk setups, custom rigs, hardware mods, prototypes, and end-to-end builds.',
    formats: ['Build logs', 'Desk setup tours', 'Hardware modding'],
    active: true,
  },
  {
    id: 'news-commentator',
    name: 'News commentator',
    shortDescription: 'Technology news and updates.',
    detail: 'Timely interpretation of product announcements, platform shifts, industry releases, and policy updates.',
    formats: ['Weekly roundups', 'Launch reaction essays', 'Newsletter commentary'],
    active: true,
  },
  {
    id: 'professional',
    name: 'Professional',
    shortDescription: 'Industry expertise and insights.',
    detail: 'Practitioners—designers, engineers, marketers, security leads, and producers—sharing applied perspective from their craft.',
    formats: ['Case teardowns', 'Written essays', 'Advisory discussions'],
    active: true,
  },
  {
    id: 'developer',
    name: 'Developer',
    shortDescription: 'Coding, APIs and technical demonstrations.',
    detail: 'Builders writing real code, benchmarking SDKs, exploring infrastructure, and showing how tools behave in practice.',
    formats: ['Live-coding demos', 'Repository walkthroughs', 'Architecture deep dives'],
    active: true,
  },
  {
    id: 'lifestyle-tech',
    name: 'Lifestyle tech',
    shortDescription: 'Everyday technology integration.',
    detail: 'Creators showing how devices, apps, and gear fit calmly into travel, home studios, workdays, and daily routines.',
    formats: ['Day-in-the-life features', 'Carry essentials', 'Space design'],
    active: true,
  },
  {
    id: 'deal-hunter',
    name: 'Deal hunter',
    shortDescription: 'Discounts, launches and recommendations.',
    detail: 'Value-focused curators highlighting seasonal launches, bundles, pricing drops, and high-utility recommendations.',
    formats: ['Launch watchlists', 'Seasonal guides', 'Value roundups'],
    active: true,
  },
];

/**
 * Campaign objectives classify what a brand wants to achieve.
 * Multiple creator archetypes may support a single objective, and vice versa.
 */
export const CAMPAIGN_OBJECTIVES: CampaignObjective[] = [
  {
    id: 'awareness',
    name: 'Category & launch awareness',
    description: 'Introduce a new product, release, or point of view to relevant audiences with credible cultural context.',
    active: true,
  },
  {
    id: 'education',
    name: 'Product education & adoption',
    description: 'Help buyers and practitioners understand how a product actually works inside real workflows.',
    active: true,
  },
  {
    id: 'trust-consideration',
    name: 'Trust & buyer consideration',
    description: 'Support high-consideration decisions with honest evaluations, technical validation, and peer commentary.',
    active: true,
  },
  {
    id: 'community-growth',
    name: 'Community & wishlist momentum',
    description: 'Build sustained conversation around a game, developer platform, or hardware ecosystem over time.',
    active: true,
  },
  {
    id: 'conversion-testing',
    name: 'Conversion & launch promotion',
    description: 'Pair timely offers, launches, or trials with transparent tracking and clear attribution windows.',
    active: true,
  },
  {
    id: 'always-on',
    name: 'Ongoing creator partnerships',
    description: 'Move beyond isolated sponsored slots toward repeatable multi-quarter relationships with high-fit voices.',
    active: true,
  },
];

export const INDUSTRIES: IndustryVertical[] = [
  {
    id: 'technology',
    slug: 'technology',
    name: 'Technology',
    headline: 'Credible partnerships for products that need to be understood, not shouted.',
    summary: 'We work across software, SaaS, developer tools, infrastructure, AI-enabled products, and consumer hardware—matching technical nuance with audiences that care.',
    subsectors: ['SaaS & B2B software', 'Developer tools & APIs', 'Consumer hardware & audio', 'Productivity & creative tools', 'Cloud & security'],
    active: true,
  },
  {
    id: 'gaming',
    slug: 'gaming',
    name: 'Gaming',
    headline: 'Authentic collaborations built around play, setups, and community respect.',
    summary: 'From launch windows and ongoing title support to peripherals and custom PC hardware, we connect studios and hardware brands with creators players genuinely trust.',
    subsectors: ['Publishers & studios', 'Gaming hardware & rigs', 'Peripherals & displays', 'PC building & modding', 'Gaming software & platforms'],
    active: true,
  },
];

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: 'strategy',
    number: '01',
    slug: 'creator-strategy',
    title: 'Creator strategy & campaign planning',
    summary: 'Turn business objectives into a clear partnership thesis, creator mix, creative angle, and realistic measurement framework before outreach begins.',
    process: [
      'Clarify target audience, product maturity, and commercial objective.',
      'Separate campaign objectives from creator archetypes to build a balanced slate.',
      'Define creative guardrails, disclosure standards, and practical reporting milestones.',
    ],
    deliverables: [
      'Campaign strategy brief',
      'Creator archetype mix & rationale',
      'Messaging guardrails that preserve creator voice',
      'Budget allocation guidance and launch calendar',
    ],
    bestFit: 'Growth-stage and mid-market technology or gaming teams planning a product launch, market entry, or structured creator program.',
    scopeNote: 'Strategy engagements do not promise specific view counts, virality, or guaranteed revenue outcomes.',
  },
  {
    id: 'discovery',
    number: '02',
    slug: 'creator-discovery',
    title: 'Creator discovery, research & vetting',
    summary: 'Identify creators whose content craft, audience composition, tone, and brand history genuinely align—supported by BrandBramble Intelligence internally.',
    process: [
      'Longlist candidates by topical authority, archetype, format, and market relevance.',
      'Review recent content quality, audience dialogue, and competitive sponsorship load.',
      'Perform brand-suitability checks and present a curated shortlist with clear rationale.',
    ],
    deliverables: [
      'Curated creator shortlist with fit rationale',
      'Qualitative content and audience-context notes',
      'Brand-suitability and potential-conflict flags',
      'Recommended format and collaboration concept per creator',
    ],
    bestFit: 'Teams tired of generic database exports who need human judgment applied alongside structured internal research.',
    scopeNote: 'BrandBramble Intelligence is an internal agency workflow. We do not sell self-serve database access at launch.',
  },
  {
    id: 'negotiation',
    number: '03',
    slug: 'partnerships-negotiation',
    title: 'Outreach, negotiation & contracting support',
    summary: 'Handle creator communications professionally with clear briefs, fair commercial terms, usage rights clarity, and respectful timelines.',
    process: [
      'Initiate tailored outreach grounded in each creator’s actual work.',
      'Align deliverables, revision limits, timelines, exclusivity, and paid usage rights.',
      'Coordinate scope summaries and partner onboarding before production starts.',
    ],
    deliverables: [
      'Tailored outreach and response management',
      'Commercial negotiation summary',
      'Deliverable, usage-rights, and exclusivity checklist',
      'Confirmed creator roster and production schedule',
    ],
    bestFit: 'Brands that want transparent, commercially sound agreements without burning goodwill through rigid templates or hidden expectations.',
    scopeNote: 'Contracts should always be reviewed by the participating parties’ legal counsel before execution.',
  },
  {
    id: 'management',
    number: '04',
    slug: 'campaign-management',
    title: 'Campaign management & coordination',
    summary: 'Guide partnerships smoothly from kickoff to publication—keeping feedback constructive, product seeding organized, and launches on schedule.',
    process: [
      'Distribute concise creative briefs and coordinate product access or build keys.',
      'Track concept checks, drafts, brand-accuracy feedback, and disclosure placement.',
      'Verify live links, asset archival, and smooth wrap-up communications.',
    ],
    deliverables: [
      'Shared production tracker and milestone schedule',
      'Briefing and product-seeding coordination',
      'Draft review notes protecting both accuracy and voice',
      'Live-campaign verification log',
    ],
    bestFit: 'Lean marketing teams running multi-creator launches across YouTube, newsletters, short-form video, podcasts, or developer communities.',
    scopeNote: 'Every consequential creative approval or external claim requires human sign-off.',
  },
  {
    id: 'measurement',
    number: '05',
    slug: 'measurement-reporting',
    title: 'Measurement, reporting & optimisation',
    summary: 'Evaluate partnerships honestly against the objective they were hired to support—distinguishing signal from vanity impressions.',
    process: [
      'Establish realistic tracking methods (UTMs, dedicated links, codes, or qualitative signals) upfront.',
      'Compile campaign performance alongside audience sentiment and creative learnings.',
      'Recommend which creator formats and relationships deserve renewal or adjustment.',
    ],
    deliverables: [
      'Pre-campaign measurement plan',
      'Post-campaign summary with observed performance and caveats',
      'Audience comment and sentiment themes',
      'Next-cycle recommendations for iteration or renewal',
    ],
    bestFit: 'Teams accountable to leadership who prefer transparent evidence over inflated vanity decks.',
    scopeNote: 'We report observed metrics and clear attribution limits; we do not fabricate benchmarks or guarantee future performance.',
  },
  {
    id: 'representation',
    number: '06',
    slug: 'creator-representation',
    title: 'Selective creator representation',
    summary: 'Dedicated partnership management for a small group of creators under explicit written terms—kept strictly separate from open network membership.',
    process: [
      'Assess mutual fit, commercial readiness, and potential brand or roster conflicts.',
      'Clarify representation scope, exclusivity, commission, term, termination, and rights.',
      'Manage inbound enquiries, proactive brand positioning, and contract coordination.',
    ],
    deliverables: [
      'Dedicated partnership point of contact',
      'Media-kit positioning and rate-card guidance',
      'Conflict-checked brand outreach and inbound triage',
      'Structured agreement review coordination',
    ],
    bestFit: 'Established technology and gaming creators seeking thoughtful commercial representation without mass-roster anonymity.',
    scopeNote: 'Joining the BrandBramble creator network does not imply exclusive representation. Representation requires a separate, signed agreement.',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'creator-archetypes-vs-campaign-objectives',
    title: 'Why creator archetypes and campaign objectives must never be blurred',
    category: 'Strategy',
    publishedAt: 'December 2026',
    readTime: '5 min read',
    author: 'BrandBramble Editorial',
    excerpt: 'Hiring a reviewer to execute a hype launch—or an entertainer to walk through an enterprise API—fails both the brand and the audience. Here is how to separate who a creator is from what your campaign needs.',
    metaDescription: 'A practical framework for separating creator archetypes from brand campaign objectives in technology and gaming partnerships.',
    sections: [
      {
        heading: 'The hidden mismatch inside most creator briefs',
        paragraphs: [
          'When a campaign underperforms, teams frequently blame the creator or the channel. More often, the mismatch happened earlier—inside the briefing spreadsheet—when the brand treated creator format as a proxy for campaign goal.',
          'Creator archetypes describe how someone naturally earns trust with an audience. Campaign objectives describe what your business needs that collaboration to accomplish. Keeping those two taxonomies separate prevents you from forcing great creators into awkward creative formats.',
        ],
      },
      {
        heading: 'Nine ways tech and gaming creators earn attention',
        paragraphs: [
          'Across technology and gaming, BrandBramble organises creator discovery around nine working archetypes: Reviewer, Educator, Entertainer, Builder, News commentator, Professional, Developer, Lifestyle tech, and Deal hunter.',
          'Each archetype carries an unwritten contract with its audience. A Developer audience expects runnable clarity and honest caveats; a Builder audience cares about craft, thermals, aesthetics, and process; a Deal hunter audience values crisp timing and practical value.',
        ],
      },
      {
        heading: 'Pairing objectives with a deliberate mix',
        paragraphs: [
          'A single product launch rarely relies on just one archetype. Awareness might combine an Entertainer concept with timely News commentator context, while buyer consideration leans heavily on Reviewers, Educators, or Developers.',
        ],
        bullets: [
          'Start every brief by writing down one primary campaign objective—and at most one secondary objective.',
          'Ask which creator archetypes genuinely solve that job without breaking character.',
          'Give each archetype room to deliver in their native format rather than shipping identical talking points to everyone.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Explore creator strategy', to: '/services#creator-strategy' },
      { label: 'See all nine archetypes', to: '/for-creators#archetypes' },
    ],
  },
  {
    slug: 'evaluating-developer-and-technical-creators',
    title: 'How to evaluate technical and developer creators beyond subscriber counts',
    category: 'Discovery & Vetting',
    publishedAt: 'December 2026',
    readTime: '6 min read',
    author: 'BrandBramble Editorial',
    excerpt: 'In developer tools, SaaS, and technical hardware, reach without credibility creates skepticism fast. Look for these practical signals when vetting creators.',
    metaDescription: 'Practical vetting criteria for evaluating technical, SaaS, and developer-focused creators before committing campaign budget.',
    sections: [
      {
        heading: 'Why scale can mislead in technical categories',
        paragraphs: [
          'Technical audiences are remarkably sensitive to sponsored fluff. A smaller channel maintained by a working engineer or hands-on systems architect can often drive far more meaningful evaluation than a broad entertainment channel with ten times the views.',
          'Before looking at topline reach, examine how a creator frames trade-offs when they are not being paid. Credibility is built when a creator says what a tool is not good for.',
        ],
      },
      {
        heading: 'Five qualitative checks worth doing by hand',
        paragraphs: [
          'Automated discovery exports help map the landscape, but judgment still happens when you watch the work and read the room.',
        ],
        bullets: [
          'Comment depth: Do viewers ask specific implementation questions, share edge cases, or debate architecture?',
          'Sponsored integration craft: Does the creator smoothly connect the partner product to a real workflow, or cut away to a stiff script?',
          'Technical accuracy: Are repositories, benchmarks, or setup steps reproducible and free of hand-waving?',
          'Category saturation: Has the same channel promoted three direct competitors in the past quarter?',
          'Production reliability: Do recent uploads demonstrate consistent pacing, sound clarity, and thoughtful editing?',
        ],
      },
      {
        heading: 'Protect trust with better briefs',
        paragraphs: [
          'Once you find a credible technical voice, resist sending a rigid marketing script. Share the problem your product solves, early sandbox access, known limitations, and clear disclosure expectations—then let the creator demonstrate it honestly.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Technology vertical', to: '/industries/technology' },
      { label: 'Discovery & vetting service', to: '/services#creator-discovery' },
    ],
  },
  {
    slug: 'building-trust-with-gaming-creators-and-studios',
    title: 'What gaming brands get wrong about creator briefs and launch timing',
    category: 'Gaming',
    publishedAt: 'December 2026',
    readTime: '5 min read',
    author: 'BrandBramble Editorial',
    excerpt: 'Players spot forced enthusiasm instantly. Thoughtful lead times, realistic access windows, and clear disclosure turn one-off launch pushes into lasting relationships.',
    metaDescription: 'How gaming studios, publishers, and hardware brands can run respectful, effective creator campaigns with realistic timelines.',
    sections: [
      {
        heading: 'Rushed keys produce shallow coverage',
        paragraphs: [
          'The single most common mistake in gaming creator partnerships is compressing discovery and delivery into the final week before launch. Creators need time to play, test hardware on their own rigs, capture authentic moments, and plan edits alongside their existing calendars.',
          'Giving partners honest lead time is also the easiest way to stand out in a crowded inbox filled with urgent, low-context pitch emails.',
        ],
      },
      {
        heading: 'Match the creator’s actual relationship to play',
        paragraphs: [
          'Not every gaming creator is a fit for every title or peripheral. Builders shine when testing cooling, acoustics, or desk integration; Reviewers help undecided players weigh mechanics and price; Entertainers thrive when given space to find emergent stories with friends or their community.',
        ],
      },
      {
        heading: 'Be transparent about terms and expectations',
        paragraphs: [
          'Clear written expectations protect everyone involved: embargo timing, platform disclosure requirements, whether paid amplification or whitelisting is requested, and how long exclusivity applies. Fairness during a launch campaign is what makes great creators eager to collaborate again on the next update.',
        ],
      },
    ],
    relatedRoutes: [
      { label: 'Gaming vertical', to: '/industries/gaming' },
      { label: 'Submit a campaign brief', to: '/contact' },
    ],
  },
];

export const SITE_ROUTES = [
  '/',
  '/for-brands',
  '/for-creators',
  '/services',
  '/industries/technology',
  '/industries/gaming',
  '/insights',
  '/insights/creator-archetypes-vs-campaign-objectives',
  '/insights/evaluating-developer-and-technical-creators',
  '/insights/building-trust-with-gaming-creators-and-studios',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
] as const;
