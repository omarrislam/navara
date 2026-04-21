# Implementation Plan: Navara Frontend Website

**Branch**: `001-navara-frontend` | **Date**: 2026-04-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-navara-frontend/spec.md`

## Summary

Build a 6-page React SPA marketing website for Navara — an integrated growth marketing
agency serving Egypt and KSA. The site is frontend-only (no backend) with full bilingual
EN/AR support (RTL), Framer Motion animations at 50–60% intensity, a contact form
submitted to a third-party handler, and a strict no-pricing-display rule throughout. The
stack is Vite + React 18 + React Router v6 + Tailwind CSS + Framer Motion + i18next.

## Technical Context

**Language/Version**: JavaScript ES2022+ (no TypeScript for MVP); Node 20+ (build only)
**Primary Dependencies**:
- React 18 + Vite 5 (bundler/dev server)
- React Router v6 (client-side routing + AnimatePresence transitions)
- Tailwind CSS v3 with custom design tokens
- Framer Motion v11 (scroll animations, page transitions, accordions)
- Lucide React (icon set)
- React Hook Form v7 (contact form validation)
- Formspree SDK or EmailJS v4 (third-party form submission — Formspree preferred)
- i18next + react-i18next v13 (EN/AR bilingual + RTL)
- React Helmet Async v2 (per-page SEO meta tags)

**Storage**: N/A — frontend-only; no persistence layer

**Testing**: Manual visual verification at three breakpoints (375px, 768px, 1280px) in
both LTR and RTL modes; no automated test framework in MVP scope

**Target Platform**: Modern browsers — Chrome 120+, Firefox 121+, Safari 17+, Edge 120+;
responsive from 375px to 1920px

**Project Type**: Single-page web application (client-side routing, static deployment)

**Performance Goals**:
- First Contentful Paint < 2s on simulated 4G
- Route code-split via React.lazy + Suspense; each route bundle < 100KB gzipped
- woff2 font files loaded only for weights in use; wave pattern images < 150KB each

**Constraints**:
- No backend, no server-side rendering, no CMS, no authentication
- Contact form MUST use a third-party handler (Formspree or EmailJS) — no custom endpoint
- No pricing figures or package tier names in any rendered output — ever
- All animation MUST degrade to instant state when prefers-reduced-motion is active

**Scale/Scope**: 6 pages, ~22 reusable components, 2 locales (en.json + ar.json),
~10 page-level section groupings per page on average

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Check | Status |
|---|---|---|
| I. Design System Fidelity | Spec defines all 8 color tokens, exact typography scale (clamp values), spacing, card anatomy, and button variants. No ad-hoc values permitted. | ✅ Pass |
| II. Component-First Architecture | Spec §11 defines a full component tree. CTABanner, SectionWrapper, Navbar, Footer, ServiceCard, IndustryCard, ProcessStep, FAQAccordion, StatCounter, TestimonialCard, Button, LanguageToggle, FadeUp are all pre-identified for extraction. | ✅ Pass |
| III. Animation Discipline | All animations use Framer Motion. `prefers-reduced-motion` wrap is mandatory. No scroll hijacking. Wave pattern uses CSS keyframes (explicitly permitted by spec). | ✅ Pass |
| IV. Frontend-Only Scope | No backend, no API routes, no database. Contact form uses Formspree (third-party). Booking links out to Calendly. WhatsApp is a deep link. | ✅ Pass |
| V. Bilingual-First | i18next configured from project init. All strings go through translation keys from day one. RTL layout (`dir="rtl"` on `<html>`) is wired before any page content is built. | ✅ Pass |

**Gate result: ALL PASS — proceed to Phase 0.**

## Project Structure

### Documentation (this feature)

```text
specs/001-navara-frontend/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output — component prop contracts
│   ├── Navbar.md
│   ├── Footer.md
│   ├── CTABanner.md
│   ├── SectionWrapper.md
│   ├── Button.md
│   ├── ServiceCard.md
│   ├── IndustryCard.md
│   ├── ProcessStep.md
│   ├── FAQAccordion.md
│   └── ContactForm.md
└── tasks.md             # Phase 2 output (/speckit.tasks — NOT created here)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── Section.jsx
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── IndustryCard.jsx
│   │   ├── ProcessStep.jsx
│   │   ├── StatCounter.jsx
│   │   ├── FAQAccordion.jsx
│   │   ├── TestimonialCard.jsx
│   │   ├── CTABanner.jsx
│   │   └── LanguageToggle.jsx
│   └── animations/
│       └── FadeUp.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Industries.jsx
│   ├── HowWeWork.jsx
│   └── Contact.jsx
├── locales/
│   ├── en.json
│   └── ar.json
├── assets/
│   ├── fonts/
│   ├── images/
│   └── icons/
├── styles/
│   └── globals.css
├── App.jsx
└── main.jsx

public/
└── (static assets)

navara_assets/            # Source assets — NOT bundled directly
├── Fonts/
└── web-ready/
```

**Structure Decision**: Single-project frontend SPA. No backend directory. All source
under `src/`. Source brand assets remain in `navara_assets/` (not committed to dist);
processed fonts and optimized images copied to `src/assets/` during setup.

## Complexity Tracking

> No constitution violations — this section is not applicable.
