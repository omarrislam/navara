# Research: Navara Homepage v2

**Branch**: `006-navara-homepage-v2` | **Date**: 2026-04-24

---

## R-001: Font Availability

**Status**: ✅ RESOLVED — all fonts present in repository.

**Actual file locations**:

| Font | Weights available | Path |
|---|---|---|
| The Year of Handicrafts | Regular, Medium, SemiBold, Bold, Black (.otf) | `frontend/src/assets/fonts/TheYearofHandicrafts-{Weight}.otf` |
| Somar Sans | Full family — Regular, Medium, SemiBold, Bold, ExtraBold, Light, Thin, Black + Condensed/Expanded/Italic (.otf) | `frontend/src/assets/fonts/somar-sans which will be used frequently under the headlines/SomarSans-{Weight}.otf` |
| Palestine | Regular (.TTF) | `frontend/src/assets/fonts/ALFONT_COM_PALESTINE-REGULAR (2).TTF` |

**⚠️ Path issues for @font-face declarations**:
1. Somar Sans subfolder has a long name with spaces — URL must be quoted and spaces encoded or use relative path with quotes
2. Palestine filename has parentheses and a space — URL must be quoted: `url('../assets/fonts/ALFONT_COM_PALESTINE-REGULAR (2).TTF')`

**@font-face URL examples**:
```css
src: url('../assets/fonts/somar-sans which will be used frequently under the headlines/SomarSans-Regular.otf') format('opentype');
src: url('../assets/fonts/ALFONT_COM_PALESTINE-REGULAR (2).TTF') format('truetype');
```

---

## R-002: Background Image Availability

**Status**: ✅ RESOLVED — all three background images present in `frontend/public/brand/`.

**Actual filenames** (double extension is intentional — use as-is):

| Section | Actual path |
|---|---|
| Hero | `frontend/public/brand/blue-background-with-light-blue-background.jpg.jpeg` |
| Who We Are | `frontend/public/brand/view-transparent-crystal-water.jpg.jpeg` |
| Risk Reversal | `frontend/public/brand/dark-picton-blue-abstract-creative-background-design.jpg.jpeg` |

**Reference in components**: Use `/brand/blue-background-with-light-blue-background.jpg.jpeg` (absolute public path from root).

**Additional assets available** in `frontend/public/brand/`:
- `Artboard 2@4x.png`, `Artboard 4@4x.png`, `Artboard 13@4x.png` — available for section graphics
- `Layer 0.png` — decorative element
- `New Graphic Poster 1.png` — marketing graphic

---

## R-003: Design Token Strategy

**Decision**: ADD new v2 design tokens to the `@theme` block in `globals.css` ALONGSIDE existing tokens. Do NOT remove existing tokens.

**Rationale**: Other pages (About, Services, HowWeWork, etc.) still use old tokens (`--color-navara-blue`, Glancyr, Sherika). Only the Home page is being upgraded in this feature. Removing old tokens would break other pages.

**New tokens to add**:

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

**Tailwind utility class naming** (auto-generated from `@theme` tokens):
- `text-primary-dark-blue`, `bg-primary-dark-blue`
- `text-primary-cyan`, `bg-primary-cyan`
- `text-secondary-purple`, `bg-secondary-purple`
- `font-handicrafts`, `font-somar`, `font-palestine`

**Alternatives considered**:
- Separate CSS file for v2 tokens: Rejected — Tailwind v4 requires tokens in `@theme` to generate utility classes
- CSS variables only (no Tailwind tokens): Rejected — inconsistent with the rest of the project which uses Tailwind utilities

---

## R-004: Component Reuse Strategy

**Decision**: Build 7 new section components from scratch; reuse/adapt 3 existing UI components with new styles; do NOT modify existing components (style isolation).

**Rationale**: The new design system is visually incompatible with the old one. Trying to extend existing components with conditional v2 styles would create unmanageable prop-drilling. New components named with explicit "v2" context are cleaner and won't break existing pages.

| Component | Decision | Notes |
|---|---|---|
| `FAQAccordion` | REUSE unchanged | Already accepts translation keys; no visual change needed per spec |
| `LogosMarquee` | NEW `PlatformLogos` | v2 uses a static grid (not marquee) with grayscale-to-color hover |
| `ProcessStep` | NEW `ProcessTimeline` | v2 has different layout (numbered circles + gradient connectors) |
| `Navbar` | PARTIAL RESTYLE | Color/font tokens only; transparent-to-dark logic unchanged |
| `Footer` | PARTIAL RESTYLE | Dark blue background, white text — same structure |
| `TestimonialCard` | NEW `TestimonialsCarousel` | v2 needs carousel with dots, arrows, auto-play |
| `CTABanner` | NOT USED on Home v2 | Home v2 uses inline CTA buttons in Risk Reversal section |

**New components**:
1. `HeroSection` — full-viewport, background image + gradient overlay, animated content entrance
2. `PlatformLogos` — static logo grid, grayscale → color on hover
3. `WhoWeAreSection` — 4 alternating content blocks with cyan left-border accent
4. `ServicesCards` — 3-column card grid with gradient number badges
5. `ProcessTimeline` — 5-step timeline with gradient connectors, sequential scroll animation
6. `TestimonialsCarousel` — carousel with arrow/dot controls, auto-play, results badge
7. `RiskReversal` — dark background section with 2-column guarantee layout

---

## R-005: Bilingual Translation Key Strategy

**Decision**: Add all new v2 copy under the namespace prefix `homeV2` in both `en.json` and `ar.json`. Do NOT modify existing `home.*` keys.

**Rationale**: Prevents conflicts with the current Home.jsx during transition. After the v2 Home.jsx is live, the old `home.*` keys can be cleaned up in a follow-up.

**Key structure preview**:
```json
{
  "homeV2": {
    "hero": {
      "eyebrow": "For Ecommerce & Service Businesses in Egypt & Saudi Arabia",
      "h1": "Turn Your Marketing Spend Into +30% More Revenue...",
      "subheadline": "More orders, more customers, more revenue...",
      "cta": "Book Your Free Discovery Call",
      "ctaSubtext": "We'll show you exactly what's holding your growth back"
    },
    "logos": { "heading": "We work with the following platforms" },
    "whoWeAre": { ... },
    "services": { ... },
    "process": { ... },
    "testimonials": { ... },
    "riskReversal": { ... }
  }
}
```

**Alternatives considered**:
- Reusing `home.*` namespace and overwriting keys: Rejected — would break the in-flight non-v2 Home.jsx during development
- Separate locale files (`homeV2.en.json`): Rejected — i18next is configured for single namespace; adding new namespace requires config change

---

## R-006: Platform Logo Files

**Decision**: Platform logos (Shopify, WooCommerce, Meta, Google, Instagram, TikTok) must be sourced from official brand kits and placed in `frontend/public/brand/logos/`.

**Rationale**: These are third-party brand assets. They are not provided by Navara.

**Sources**:
- Shopify: https://www.shopify.com/brand (official brand kit)
- WooCommerce: https://woocommerce.com/brand-and-logo-guidelines/
- Meta: https://about.meta.com/brand/resources/
- Google: https://about.google/brand-resource-center/
- Instagram: https://about.meta.com/brand/resources/instagram/
- TikTok: https://newsroom.tiktok.com/en-us/brand-guidelines

**Action required**: Download SVG or PNG versions; use transparent-background files for grayscale filter to work correctly.

**Alternatives considered**:
- Simple-icons (npm package): Acceptable fallback — provides consistent SVG icons for all needed brands
