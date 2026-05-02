# Implementation Plan: Navara Homepage v2 Complete Redesign

**Branch**: `006-navara-homepage-v2` | **Date**: 2026-04-24 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/006-navara-homepage-v2/spec.md`

## Summary

Rebuild the Navara homepage (`frontend/src/pages/Home.jsx`) with a new design system — new color tokens, new fonts (The Year of Handicrafts, Somar Sans, Palestine), new background images, and new section structure as defined in `docs/navara-homepage-speckit-v2-FINAL.md`. The redesign replaces the existing Home page content and styling while leaving all other pages and the shared Navbar/Footer to be updated in a coordinated pass. New design tokens are added to `globals.css` alongside the existing tokens (which other pages still depend on).

## Technical Context

**Language/Version**: JavaScript ES2022+, React 19.2 (no TypeScript)
**Primary Dependencies**: Vite 8, Tailwind CSS v4 (CSS-first), Framer Motion 12.38, i18next 26, react-i18next 17, react-router-dom 7, lucide-react 1.8
**Storage**: N/A — static data only; testimonials and FAQs served from `mockDashboard.js` or inline translation keys
**Testing**: Visual regression via dev server; lint via `npm run lint`
**Target Platform**: Web browser — desktop 1280px+, tablet 768px, mobile 375px; bilingual LTR/RTL
**Project Type**: Frontend marketing website (single-page section redesign within multi-page React SPA)
**Performance Goals**: Lighthouse Performance ≥ 90, TTI < 3s on 4G, 60fps animations
**Constraints**: Frontend-only (no backend, no API routes); all fonts must load from `frontend/src/assets/fonts/`; all images from `frontend/public/brand/` or `frontend/public/images/`
**Scale/Scope**: One page redesign (~9 sections, ~7 new components, ~40 new translation keys per locale)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Design System Fidelity | ⚠️ JUSTIFIED DEVIATION | v2 introduces new tokens (`--color-primary-dark-blue`, `--color-primary-cyan`, new fonts). This feature IS the design system upgrade for the homepage. Old tokens preserved for other pages. |
| II. Component-First Architecture | ✅ PASS | All new sections extracted as named components. No hardcoded copy inside components. |
| III. Animation Discipline | ✅ PASS | Framer Motion throughout; `useReducedMotion` check required on all variants; `whileInView` with `viewport: { once: true, amount: 0.2 }`. |
| IV. Frontend-Only Scope | ✅ PASS | No server-side code. Contact form links to existing Contact page. |
| V. Bilingual-First | ✅ PASS | All copy lives in `en.json` / `ar.json`. Arabic RTL layout tested before task completion. |

**Deviation justification (Principle I)**: The 006 feature IS the new design system for the homepage. Existing tokens (`--color-navara-blue`, `--color-navara-orange`, Glancyr, Sherika) are NOT removed — they remain for other pages. The new tokens are additive in the `@theme` block.

## Project Structure

### Documentation (this feature)

```text
specs/006-navara-homepage-v2/
├── plan.md              ← this file
├── research.md          ← Phase 0 output
├── data-model.md        ← Phase 1 output
├── quickstart.md        ← Phase 1 output
├── contracts/
│   ├── HeroSection.md
│   ├── PlatformLogos.md
│   ├── WhoWeAreSection.md
│   ├── ServicesCards.md
│   ├── ProcessTimeline.md
│   ├── TestimonialsCarousel.md
│   └── RiskReversal.md
└── tasks.md             ← Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
frontend/
├── public/
│   └── brand/
│       ├── bg-blue-wave.jpg          ← NEW (client-provided)
│       ├── bg-crystal-water.jpg      ← NEW (client-provided)
│       └── bg-dark-picton.jpg        ← NEW (client-provided)
└── src/
    ├── assets/
    │   └── fonts/
    │       ├── TheYearofHandicrafts-Bold.ttf     ← NEW (client-provided)
    │       ├── TheYearofHandicrafts-SemiBold.ttf ← NEW (client-provided)
    │       ├── TheYearofHandicrafts-Black.ttf    ← NEW (client-provided)
    │       ├── SomarSans-Regular.ttf             ← NEW (client-provided)
    │       ├── SomarSans-Medium.ttf              ← NEW (client-provided)
    │       ├── SomarSans-SemiBold.ttf            ← NEW (client-provided)
    │       ├── SomarSans-Bold.ttf                ← NEW (client-provided)
    │       └── Palestine-Regular.ttf             ← NEW (client-provided)
    ├── styles/
    │   └── globals.css               ← EXTEND: add v2 tokens + @font-face
    ├── locales/
    │   ├── en.json                   ← EXTEND: add homeV2.* keys
    │   └── ar.json                   ← EXTEND: add homeV2.* Arabic keys
    ├── components/
    │   └── ui/
    │       ├── HeroSection.jsx       ← NEW
    │       ├── PlatformLogos.jsx     ← NEW (replaces LogosMarquee for this page)
    │       ├── WhoWeAreSection.jsx   ← NEW
    │       ├── ServicesCards.jsx     ← NEW
    │       ├── ProcessTimeline.jsx   ← NEW (replaces ProcessStep for this page)
    │       ├── TestimonialsCarousel.jsx ← NEW
    │       └── RiskReversal.jsx      ← NEW
    └── pages/
        └── Home.jsx                  ← REWRITE: replace all section content
```

**Structure Decision**: Single-project web app. New components are added to `src/components/ui/`. Home.jsx is fully rewritten. No other pages or shared layout components are changed in this feature.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|--------------------------------------|
| Principle I — new design tokens + fonts | Feature IS the homepage design upgrade. New brand identity requires new color system and typography. | Reusing old tokens (navara-blue, Glancyr) would produce the wrong visual output and defeat the purpose of the redesign. |
