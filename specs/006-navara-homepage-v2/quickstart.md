# Quickstart: Navara Homepage v2

**Branch**: `006-navara-homepage-v2`

## Prerequisites

All critical assets are present. See `research.md` for verified paths.

**Fonts** ✅ — in `frontend/src/assets/fonts/`:
- `TheYearofHandicrafts-{Regular|Medium|SemiBold|Bold|Black}.otf`
- `somar-sans which will be used frequently under the headlines/SomarSans-{Weight}.otf`
- `ALFONT_COM_PALESTINE-REGULAR (2).TTF`

**Background images** ✅ — in `frontend/public/brand/`:
- `blue-background-with-light-blue-background.jpg.jpeg`
- `view-transparent-crystal-water.jpg.jpeg`
- `dark-picton-blue-abstract-creative-background-design.jpg.jpeg`

**Still needed** (third-party, non-blocking for layout work):
- [ ] Platform logo files (SVG/PNG) in `frontend/public/brand/logos/`:
  `shopify.svg`, `woocommerce.svg`, `meta.svg`, `google.svg`, `instagram.svg`, `tiktok.svg`

---

## Dev Environment

```bash
cd frontend
npm install       # already done — no new dependencies
npm run dev       # http://localhost:5173
```

---

## Step 1: Add v2 Design Tokens to globals.css

In `frontend/src/styles/globals.css`, inside the `@theme { }` block, ADD (do not remove existing tokens):

```css
/* v2 Brand Colors */
--color-primary-dark-blue: #060078;
--color-primary-cyan: #03c9e0;
--color-secondary-purple: #52379f;
--color-gradient-pink: #ffa5cd;
--color-gradient-light-blue: #c6cbe1;
--color-bg-light: #f8f9fa;
--color-text-dark: #1a1a1a;
--color-text-gray: #6b7280;

/* v2 Font families */
--font-handicrafts: 'The Year of Handicrafts', serif;
--font-somar: 'Somar Sans', sans-serif;
--font-palestine: 'Palestine', 'Somar Sans', sans-serif;
```

Then ADD @font-face declarations AFTER the existing Sherika declarations:

```css
/* The Year of Handicrafts */
@font-face {
  font-family: 'The Year of Handicrafts';
  src: url('../assets/fonts/TheYearofHandicrafts-Regular.otf') format('opentype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'The Year of Handicrafts';
  src: url('../assets/fonts/TheYearofHandicrafts-Medium.otf') format('opentype');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'The Year of Handicrafts';
  src: url('../assets/fonts/TheYearofHandicrafts-SemiBold.otf') format('opentype');
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'The Year of Handicrafts';
  src: url('../assets/fonts/TheYearofHandicrafts-Bold.otf') format('opentype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'The Year of Handicrafts';
  src: url('../assets/fonts/TheYearofHandicrafts-Black.otf') format('opentype');
  font-weight: 900;
  font-style: normal;
  font-display: swap;
}

/* Somar Sans — note the subfolder name with spaces, keep quoted */
@font-face {
  font-family: 'Somar Sans';
  src: url('../assets/fonts/somar-sans which will be used frequently under the headlines/SomarSans-Regular.otf') format('opentype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Somar Sans';
  src: url('../assets/fonts/somar-sans which will be used frequently under the headlines/SomarSans-Medium.otf') format('opentype');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Somar Sans';
  src: url('../assets/fonts/somar-sans which will be used frequently under the headlines/SomarSans-SemiBold.otf') format('opentype');
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Somar Sans';
  src: url('../assets/fonts/somar-sans which will be used frequently under the headlines/SomarSans-Bold.otf') format('opentype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

/* Palestine — note the filename has parentheses and space, keep quoted */
@font-face {
  font-family: 'Palestine';
  src: url('../assets/fonts/ALFONT_COM_PALESTINE-REGULAR (2).TTF') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

**Verify**: Open `http://localhost:5173/` and inspect — `--color-primary-dark-blue` should resolve in DevTools.

---

## Step 2: Add homeV2 Translation Keys

Add a `homeV2` key to BOTH `frontend/src/locales/en.json` and `frontend/src/locales/ar.json`.

English seed (from spec):
```json
"homeV2": {
  "hero": {
    "eyebrow": "For Ecommerce & Service Businesses in Egypt & Saudi Arabia",
    "h1": "Turn Your Marketing Spend Into +30% More Revenue in 90 Days with our Completely Done-For-You Growth System",
    "subheadline": "More orders, more customers, more revenue, without risking your budget or time on guesswork",
    "cta": "Book Your Free Discovery Call",
    "ctaSubtext": "We'll show you exactly what's holding your growth back"
  },
  "logos": {
    "heading": "We work with the following platforms"
  },
  "whoWeAre": {
    "sectionHeading": "Who are we?",
    "mainHeadline": "The Marketing Partner That Grows Your Business\nNot Just Your Engagement numbers",
    "blocks": [
      { "title": "We don't \"run your ads,\" we build your growth system", "body": "Every creative, every campaign, every strategy decision connects back to one goal: More customers, more revenue. Not more impressions on a report." },
      { "title": "You get one partner who sees the whole picture", "body": "Not a content team, a media buyer, and an account manager who never talk to each other. One Project Manager. One unified strategy. Every part of your marketing working as one system." },
      { "title": "We don't start with execution, we start with diagnosis", "body": "Before we build anything, we map exactly where your growth is stuck and why. Then we build the system that fixes it specific to your business, not copy-pasted from someone else's." },
      { "title": "We only win when you win", "body": "No long contracts that trap you. No vague KPIs. One clear revenue target, agreed on day one, and we work until we hit it." }
    ]
  },
  "services": {
    "sectionHeading": "Three Ways We Grow Your Revenue",
    "cards": [
      { "title": "Brand Presence Management", "body": "For businesses building a brand that earns trust before the sale. Monthly content strategy, design, motion, and social presence, planned around your business goals and delivered consistently, every single month." },
      { "title": "Performance Marketing", "body": "For businesses that need paying customers immediately. Meta and Google campaigns built around your offer, launched in 14 days, optimized weekly until the numbers move. Strategy, creative coordination, and performance reporting, all handled." },
      { "title": "Integrated Growth Management", "body": "For businesses that want everything running as one system. Brand, content, paid ads, and strategy, managed by one team, coordinated by one PM, accountable to one revenue target. This is the full partnership." }
    ],
    "ctaText": "Still can't decide? Let's chat and help you pick",
    "ctaButton": "Book Your Free Discovery Call"
  },
  "process": {
    "sectionHeading": "From First Call to First Results",
    "sectionSubheading": "Here's Exactly What Happens…",
    "steps": [
      { "title": "Discovery", "description": "We start with your business not your ad account. Where you are, where you want to go, and what's actually blocking your growth right now." },
      { "title": "Recommendation", "description": "We tell you exactly which package fits your situation and why. No upselling. No guesswork. Just the right system for where you are." },
      { "title": "Planning", "description": "Your full growth plan — built, reviewed, and approved before anything goes live. You see every move before it's made." },
      { "title": "Execution", "description": "We execute. You run your business. Campaigns go live, content ships, and your PM keeps everything moving, full visibility the entire way." },
      { "title": "Reporting & Optimization", "description": "Every month we review what worked, what didn't, and what gets sharper next cycle. The system compounds. Results improve." }
    ],
    "ctaButton": "Book Your Free Discovery Call"
  },
  "testimonials": {
    "sectionHeading": "This Is What Growth Looks Like",
    "sectionSubheading": "What Our Clients Actually Say"
  },
  "riskReversal": {
    "sectionHeading": "The Risk Is Ours, The Growth Is Yours",
    "primary": {
      "body": "We'll map exactly where your business is leaking revenue and build your growth plan on the spot. Keep the plan. Use it yourself if you want. No commitment, no pressure, no awkward follow-up. Walk away whenever you want, no questions asked.",
      "cta": "Book a free consultation call"
    },
    "guarantee": {
      "heading": "And to make it even safer for you",
      "body": "If you work with us and don't see measurable revenue growth within 90 days, we work an additional month completely free until you hit your goals. No clauses. No fine print. We don't stop until the system works. We only make money when you grow. That's not a slogan, it's how we operate.",
      "badge": "90-Day Guarantee"
    }
  }
}
```

Arabic keys: populate with the Arabic copy from `docs/navara-homepage-speckit-v2-FINAL.md`.

---

## Step 3: Build Components (one at a time)

Build in this order (each is independently testable):

1. `HeroSection` — visual proof of concept for new design system
2. `PlatformLogos` — simple static grid
3. `ServicesCards` — gradient number badge validation
4. `WhoWeAreSection` — alternating layout + RTL test
5. `ProcessTimeline` — most complex layout; do desktop first then mobile
6. `TestimonialsCarousel` — animation + state logic
7. `RiskReversal` — dark section + emphasis styling

---

## Step 4: Assemble Home.jsx

Replace the content of `frontend/src/pages/Home.jsx` sections with the new components, keeping the same `<Helmet>`, `<PageWrapper>`, and section `id` attributes for anchor navigation.

---

## Step 5: Visual QA Checklist (before marking done)

Run on `http://localhost:5173` with dev tools:

- [ ] English LTR at 1280px — full visual walkthrough
- [ ] Arabic RTL at 1280px — `localStorage.setItem('i18nextLng', 'ar')` and reload
- [ ] Mobile 375px English
- [ ] Mobile 375px Arabic
- [ ] `prefers-reduced-motion: reduce` in DevTools — no animations, layout intact
- [ ] `npm run lint` passes
- [ ] No console errors
