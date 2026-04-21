# Implementation Plan: Creative & Animation Elevation

**Branch**: `001-navara-frontend` | **Date**: 2026-04-18 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `specs/003-creative-elevation/spec.md`  
**Implementation reference**: `specs/002-creative-elevation/spec.md` (detailed component guide)

---

## Summary

Elevate the Navara homepage from a functional but visually flat React site to a premium, animation-rich experience matching the client reference (digitalgravity.ae). The work breaks into four new content-capable components (LogosMarquee, CaseStudyCard, VideoTestimonialCard + VideoLightbox), four new animation utilities (RevealText, MagneticHover, CountUp, ParallaxSection), one layout utility (SectionDivider), and targeted enhancement of existing components (Navbar, ServiceCard, ProcessStep, Footer). All content flows from the existing `mockDashboard.js` data layer — no backend changes.

---

## Technical Context

**Language/Version**: JavaScript ES2022+ (no TypeScript). Node 20+ for build only.  
**Primary Dependencies**: React 18, Vite 5, Tailwind CSS v4, Framer Motion 11, i18next, react-i18next, Lucide React  
**Storage**: `src/data/mockDashboard.js` — in-memory mock with base64 support for image/video blobs  
**Testing**: Visual regression via manual LTR/RTL review at 375px / 768px / 1280px (per constitution)  
**Target Platform**: Browser (SPA), deployed on Vercel  
**Project Type**: Frontend-only SPA (marketing site + admin dashboard)  
**Performance Goals**: Hero renders with animation within 500ms; no new blocking third-party scripts  
**Constraints**: All animations must respect `prefers-reduced-motion`. No new design tokens. Fully responsive ≥320px.  
**Scale/Scope**: 10 sections on Home.jsx, 5 inner pages unchanged, 1 admin dashboard with 3 updated modules

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Design System Fidelity | ✅ PASS | No new tokens introduced. Opacity modifiers (`/20`, `/15`) are Tailwind utilities on existing tokens, not new variables. All clamp() font sizes follow spec pattern. |
| II. Component-First Architecture | ✅ PASS | All new patterns go into dedicated components. No repeated inline patterns. |
| III. Animation Discipline | ⚠️ JUSTIFIED DEVIATION | Two CSS `@keyframes` added (`marqueeScroll`, `shimmer`). Framer Motion is not architecturally suited for infinite CSS translate loops (requires JS timers, causes jank). Shimmer is a decorative skeleton state. Both are documented in Complexity Tracking below. All other animations use Framer Motion. `prefers-reduced-motion` disables both via CSS media query. |
| IV. Frontend-Only Scope | ✅ PASS | No server code. File uploads stored as base64/blob URL in mockDashboard.js. |
| V. Bilingual-First | ✅ PASS | All new JSX strings use `t()`. New `home.hero.*`, `home.stats.*` keys added to both `en.json` and `ar.json`. RTL layout verified in responsive spec. |

---

## Project Structure

### Documentation (this feature)

```text
specs/003-creative-elevation/
├── plan.md              ← this file
├── research.md          ← Phase 0 output
├── data-model.md        ← Phase 1 output
├── quickstart.md        ← Phase 1 output
├── contracts/
│   ├── component-props.md
│   └── dashboard-data.md
└── tasks.md             ← Phase 2 output (/speckit.tasks)
```

### Source Code (affected paths)

```text
frontend/src/
├── components/
│   ├── animations/
│   │   ├── FadeUp.jsx                  (existing — unchanged)
│   │   ├── RevealText.jsx              (NEW)
│   │   ├── MagneticHover.jsx           (NEW)
│   │   ├── CountUp.jsx                 (NEW)
│   │   └── ParallaxSection.jsx         (NEW)
│   ├── layout/
│   │   ├── Navbar.jsx                  (MODIFIED — glassmorphism, mobile slide-in)
│   │   ├── Footer.jsx                  (MODIFIED — watermark, social icons)
│   │   ├── Section.jsx                 (existing — unchanged)
│   │   └── SectionDivider.jsx          (NEW)
│   └── ui/
│       ├── Button.jsx                  (existing — unchanged)
│       ├── ServiceCard.jsx             (MODIFIED — bg icon, number badge, accent border)
│       ├── ProcessStep.jsx             (MODIFIED — animated connector, mobile timeline)
│       ├── StatCounter.jsx             (MODIFIED — replaced with CountUp logic)
│       ├── TestimonialCard.jsx         (existing — superseded by VideoTestimonialCard)
│       ├── LogosMarquee.jsx            (NEW)
│       ├── CaseStudyCard.jsx           (NEW)
│       ├── VideoTestimonialCard.jsx    (NEW)
│       └── VideoLightbox.jsx           (NEW)
├── pages/
│   ├── Home.jsx                        (MODIFIED — hero, stats section, all new components)
│   └── dashboard/
│       ├── DashboardLogos.jsx          (MODIFIED — image upload)
│       ├── DashboardCaseStudies.jsx    (MODIFIED — image upload, accentColor)
│       └── DashboardTestimonials.jsx   (MODIFIED — videoUrl, thumbnailUrl, new fields)
├── data/
│   └── mockDashboard.js               (MODIFIED — TESTIMONIALS + CASE_STUDIES schema)
├── locales/
│   ├── en.json                         (MODIFIED — hero copy, stats keys)
│   └── ar.json                         (MODIFIED — mirror)
└── styles/
    └── globals.css                     (MODIFIED — marqueeScroll, shimmer keyframes)
```

**Structure Decision**: Single frontend SPA, no backend. All data flows through `mockDashboard.js`. No new packages required — existing Framer Motion + Lucide React + Tailwind handle all new patterns.

---

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|--------------------------------------|
| CSS `@keyframes marqueeScroll` (deviates from Constitution III) | Infinite seamless marquee loop requires continuous CSS `translateX(-50%)`. Framer Motion's animation system uses JS RAF loops and can't guarantee gapless seamless repeat without visible seam on loop reset. | Framer Motion `animate={{ x: [0, -containerWidth] }}` repeat causes a 1–2 frame flash on loop restart when container width is dynamic. CSS is the correct tool here. |
| CSS `@keyframes shimmer` (deviates from Constitution III) | Shimmer is a purely decorative loading state with no interaction semantics. Using Framer Motion for a gradient background sweep is significantly heavier. | Framer Motion `animate={{ backgroundPosition }}` on a gradient doesn't work directly; would require inline style changes on every frame. CSS is cleaner and cheaper. |
