# BrandBramble --- Visual Identity & Design System

## Master Prompt Addendum

Use this document as the authoritative visual identity specification for
the BrandBramble website. It supersedes any earlier or conflicting
colour-palette and typography recommendations in the master prompt.

The desired identity is a **sober, contemporary creative partnership
agency**: credible to brand decision-makers, relevant to creators, and
confident without looking corporate, fashionable, overly decorative, or
like a generic influencer-marketing platform.

------------------------------------------------------------------------

## 1. Brand personality and visual principles

**Personality** - Premium, contemporary, composed and creative. - Human
and approachable, while remaining commercially credible. - Collaborative
rather than transactional. - Confident but never loud, flashy or
self-important.

**Visual principles** 1. Use generous whitespace and clear visual
hierarchy. 2. Let typography, real people and strong photography do most
of the work. 3. Keep the warm ivory and soft ink foundation dominant. 4.
Use cobalt blue as a recognisable accent, not as a page-wide decoration.
5. Give brands and creators equal visual importance. 6. Prefer
restrained layouts, fine borders and subtle transitions over excessive
cards, gradients, shadows or animations. 7. Avoid the visual language of
a SaaS dashboard, open creator marketplace, fashion magazine or generic
influencer agency.

The site should feel like a well-considered creative partnership agency,
not a self-service platform.

------------------------------------------------------------------------

## 2. Locked colour palette

Use these exact colour values consistently across the website,
components, forms, buttons, navigation, cards and responsive layouts.

### Core colours

  Token             HEX         Primary use
  ----------------- ----------- ----------------------------------------
  Warm Ivory        `#F5F2EC`   Main page background
  Soft Ink          `#191A18`   Primary text, dark sections
  Linen             `#DAD4CA`   Secondary surfaces and subtle dividers
  Stone             `#B7B1A6`   Borders and quiet decorative details
  Creative Cobalt   `#3157C9`   Primary accent and calls to action
  Deep Cobalt       `#2444A5`   Hover, active and emphasis states
  Blue Mist         `#E8EDFF`   Soft accent backgrounds
  Slate Blue        `#596783`   Secondary text on light backgrounds

### CSS design tokens

``` css
:root {
  /* Brand palette */
  --color-ivory: #F5F2EC;
  --color-ink: #191A18;
  --color-linen: #DAD4CA;
  --color-stone: #B7B1A6;
  --color-cobalt: #3157C9;
  --color-cobalt-deep: #2444A5;
  --color-blue-mist: #E8EDFF;
  --color-slate-blue: #596783;

  /* Semantic tokens */
  --background-primary: var(--color-ivory);
  --background-secondary: var(--color-linen);
  --background-dark: var(--color-ink);
  --background-accent: var(--color-blue-mist);

  --text-primary: var(--color-ink);
  --text-secondary: var(--color-slate-blue);
  --text-inverse: var(--color-ivory);

  --accent-primary: var(--color-cobalt);
  --accent-hover: var(--color-cobalt-deep);
  --accent-soft: var(--color-blue-mist);

  --border-subtle: var(--color-linen);
  --border-strong: var(--color-stone);
  --focus-ring: var(--color-cobalt);
}
```

### Colour balance

Use the following proportions as a visual guideline, not a rigid rule:

-   Warm Ivory: approximately 55%
-   Soft Ink: approximately 20%
-   Linen: approximately 8%
-   Stone: approximately 4%
-   Creative Cobalt: approximately 7%
-   Blue Mist: approximately 6%

Slate Blue is primarily a text colour and Deep Cobalt is primarily an
interaction state; they do not need separate area allocations.

### Colour usage rules

-   Use Warm Ivory as the primary background for most pages.
-   Use Soft Ink for headlines, body text, navigation and occasional
    full-width dark sections.
-   Use Linen to distinguish sections or surfaces without introducing
    harsh contrast.
-   Use Stone mainly for borders, dividers and non-essential details. Do
    not use it for small text on Warm Ivory.
-   Use Creative Cobalt for primary CTAs, links, selected words, small
    graphic details and occasional highlighted sections.
-   Use Deep Cobalt for hover, pressed and active states.
-   Use Blue Mist for subtle feature panels, callouts and selected
    backgrounds.
-   Use Slate Blue for secondary text on light backgrounds.
-   On cobalt buttons, use white text.
-   On Blue Mist backgrounds, use Soft Ink text.
-   On dark backgrounds, use Warm Ivory or white text. Do not use
    Creative Cobalt as small text on Soft Ink.
-   Do not introduce extra accent colours unless there is a clear
    functional reason.

### Accessibility

Maintain readable contrast for all text and interactive elements. The
chosen combinations include: - Soft Ink on Warm Ivory: approximately
15.6:1. - Creative Cobalt on Warm Ivory: approximately 5.6:1. - Deep
Cobalt on Warm Ivory: approximately 7.7:1. - White on Creative Cobalt:
approximately 6.3:1. - Slate Blue on Warm Ivory: approximately 5.1:1.

Do not reduce contrast through opacity when it makes text difficult to
read. Provide visible keyboard focus states using the cobalt focus
token.

------------------------------------------------------------------------

## 3. Locked typography

### Primary typeface: Instrument Sans

Use **Instrument Sans** as the primary and default typeface throughout
the website.

Use it for: - Hero headlines - Page headings and section headings - Body
copy - Navigation - Buttons and links - Forms and labels - Captions,
metadata and footer content

Use a unified type family rather than mixing several unrelated fonts.
The result should feel cohesive, modern, clear and human.

Load only the weights that are actually needed: - 400 --- Regular: body
copy and standard text. - 500 --- Medium: headlines, navigation and
emphasis. - 600 --- SemiBold: buttons, labels and stronger emphasis. -
700 --- Bold: rare, high-emphasis moments only.

Do not use extremely thin weights. Avoid excessive bold text.

### Font loading

Prefer the official Google Fonts source or a properly licensed,
self-hosted font file. Ensure the font loads efficiently and define a
robust fallback stack.

``` html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link
  href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
>
```

``` css
:root {
  --font-primary: "Instrument Sans", sans-serif;
  --font-display: var(--font-primary);
  --font-body: var(--font-primary);
}
```

### Type scale

Use responsive sizing with `clamp()` where appropriate. These values are
starting points and should be adjusted to preserve the visual hierarchy
at every viewport.

  Element              Desktop     Mobile
  ----------------- ---------- ----------
  Hero headline       68--76px   42--48px
  H1                  56--64px   38--44px
  H2                  44--52px   32--38px
  H3                  28--32px   24--28px
  H4                  22--24px   20--22px
  Large body              18px       17px
  Body                    16px       16px
  Small text              13px       13px
  Navigation              14px       14px
  Eyebrow / label         12px       12px

### Weight, line-height and letter-spacing

  Element            Weight   Line height   Letter spacing
  ---------------- -------- ------------- ----------------
  Hero headline         500          1.08          -0.04em
  H1 / H2               500          1.12         -0.035em
  H3                    600          1.20         -0.025em
  H4                    600          1.25         -0.015em
  Body                  400          1.65                0
  Navigation            500          1.30                0
  Buttons               600          1.00                0
  Eyebrow labels        600          1.30           0.08em

### CSS typography tokens

``` css
:root {
  --font-primary: "Instrument Sans", sans-serif;

  --text-hero: clamp(2.625rem, 5.5vw, 4.75rem);
  --text-h1: clamp(2.375rem, 4.8vw, 4rem);
  --text-h2: clamp(2rem, 3.8vw, 3.25rem);
  --text-h3: clamp(1.5rem, 2.5vw, 2rem);
  --text-h4: clamp(1.25rem, 1.8vw, 1.5rem);
  --text-body-lg: 1.125rem;
  --text-body: 1rem;
  --text-small: 0.8125rem;
  --text-label: 0.75rem;

  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;
}

html {
  font-family: var(--font-primary);
}

body {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  font-weight: var(--weight-regular);
  line-height: 1.65;
  color: var(--text-primary);
  background: var(--background-primary);
}

h1,
h2 {
  font-weight: var(--weight-medium);
  line-height: 1.12;
  letter-spacing: -0.035em;
}

h3,
h4 {
  font-weight: var(--weight-semibold);
  line-height: 1.2;
  letter-spacing: -0.025em;
}

button,
.button {
  font: inherit;
  font-weight: var(--weight-semibold);
}
```

Do not apply the exact same tracking to every heading if the rendered
font size requires optical adjustment. Review line breaks and text
wrapping manually, especially in the hero.

------------------------------------------------------------------------

## 4. Layout and component styling

### General layout

-   Use a centred content container with a consistent maximum width,
    approximately 1280--1440px depending on the design.
-   Use generous horizontal padding on desktop and comfortable,
    consistent padding on mobile.
-   Maintain a clear spacing scale based on 4px or 8px increments.
-   Use whitespace to separate sections instead of enclosing everything
    in cards.
-   Keep layouts aligned to a consistent grid.
-   Use asymmetry selectively to make editorial sections feel designed
    rather than templated.
-   Avoid cramped text columns and excessively long line lengths.

### Buttons

**Primary button** - Background: Creative Cobalt `#3157C9` - Text:
white - Hover: Deep Cobalt `#2444A5` - Weight: 600 - Radius: restrained,
approximately 8--12px - Use concise, action-oriented labels.

**Secondary button** - Background: transparent or Warm Ivory - Text:
Soft Ink - Border: Stone or Soft Ink - Hover: subtle Linen background

Avoid pill-shaped buttons everywhere. Use rounded corners consistently
but with restraint.

### Cards and surfaces

-   Prefer open layouts and image-led sections over a grid of identical
    cards.
-   Use Warm Ivory, Linen and Blue Mist for surface differentiation.
-   Use subtle borders rather than heavy shadows.
-   Keep corner radii consistent, generally 8--16px.
-   Reserve dark panels for meaningful moments such as a closing CTA or
    a strong brand statement.

### Navigation

-   Use a clean, restrained navigation bar.
-   Keep navigation typography at approximately 14px, weight 500.
-   Maintain equal prominence for the **For Brands** and **For
    Creators** pathways.
-   The main CTA should be visually clear but not oversized.
-   Ensure the mobile navigation remains accessible and easy to operate.

------------------------------------------------------------------------

## 5. Photography and art direction

Photography is essential to making the brand feel like a partnership
agency rather than a software platform.

### What to show

Prioritise authentic, human, collaboration-led imagery: - Creators
producing, presenting or discussing their work. - Brand teams and
creators working together. - Behind-the-scenes campaign production. -
Portraits that show individual creator personality. - Real campaign
environments, products and visual storytelling. - A considered mix of
different creative disciplines and content formats.

### Visual treatment

-   Natural or considered studio lighting.
-   Warm, neutral environments that complement the ivory palette.
-   Confident compositions with clear subjects.
-   A mix of portrait, landscape and environmental photography.
-   Editorial cropping and intentional image placement.
-   Consistent colour grading without making every image look identical.

### Avoid

-   Generic corporate stock photography.
-   Handshake clichés and staged boardroom imagery.
-   Excessive luxury product still lifes that make the agency look like
    a fashion label.
-   Generic influencer selfies as the sole representation of creators.
-   Artificial-looking AI-generated people presented as real clients or
    creators.
-   Fake campaign results, client logos, testimonials or case studies.

Use genuine client, creator and campaign assets only when authorised. If
real assets are not available, use clearly illustrative imagery and
never imply that it represents an actual partnership.

**Important:** People and their creative collaborations should be the
visual centre of BrandBramble.

------------------------------------------------------------------------

## 6. Brand and creator experience

The visual system must serve both audiences equally.

### For brands

The experience should communicate: - Strategic creator selection. -
Audience and brand alignment. - Quality and brand safety. - Campaign
planning and coordination. - Meaningful creative outcomes. -
Professional communication and accountability.

Use structured layouts, clear explanations, strong hierarchy and
credible imagery.

### For creators

The experience should communicate: - Respect for creative identity. -
Relevant opportunities. - Meaningful brand relationships. - Professional
collaboration. - Clear expectations and communication. - Room for
creators to bring their own voice and ideas.

Use human photography, creator-led stories and inviting language without
making the site look like an open sign-up marketplace.

### Shared identity

Neither audience should feel secondary. Use balanced navigation, equally
considered landing-page pathways and consistent visual quality across
both sections.

------------------------------------------------------------------------

## 7. Motion and interaction

-   Keep transitions smooth, restrained and purposeful.
-   Use subtle hover states for buttons, links and image-led elements.
-   Use motion to clarify navigation or reveal content, not to entertain
    at the expense of usability.
-   Avoid excessive parallax, scroll-jacking, constant movement and
    distracting animations.
-   Respect `prefers-reduced-motion`.
-   Ensure interactive states are clear for mouse, keyboard and touch
    users.

Suggested transition range: 180--280ms with a restrained easing curve.

------------------------------------------------------------------------

## 8. Implementation and quality requirements

1.  Inspect the existing project and preserve working functionality
    before making changes.
2.  Apply these design tokens centrally rather than scattering raw HEX
    values throughout the codebase.
3.  Build reusable typography, button, navigation, form and surface
    styles.
4.  Ensure responsive layouts work at mobile, tablet, laptop and large
    desktop sizes.
5.  Test the actual font loading and fallback behaviour.
6.  Check text wrapping, especially hero headlines, buttons and
    navigation.
7.  Verify contrast, keyboard focus, accessible labels and touch target
    sizes.
8.  Optimise images and font loading for performance.
9.  Do not invent backend endpoints, credentials, client relationships,
    campaign statistics or testimonials.
10. Do not copy another agency's proprietary website layout, copy,
    imagery, identity or assets.

### Final visual acceptance criteria

The finished website should feel: - Premium but not pretentious. -
Creative but not chaotic. - Professional but not corporate. - Human but
not casual. - Modern but not trend-dependent. - Equally welcoming to
brands and creators.

**Final design decision:** Warm Ivory + Soft Ink + restrained Creative
Cobalt, with Instrument Sans as the single primary typeface. Use real
people and collaboration-led imagery to provide the human,
creator-driven dimension of the identity.
