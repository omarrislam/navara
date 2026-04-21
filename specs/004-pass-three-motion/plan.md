# Implementation Plan: Creative Elevation Pass Three — Motion & Aliveness Overhaul

**Branch**: `004-pass-three-motion` | **Date**: 2026-04-19 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/004-pass-three-motion/spec.md`

## Summary

Pass three is a motion-layer overhaul of the Navara home page in response to client feedback that passes 001–003 delivered structure but not perceived polish. The plan introduces four new components — `HeroWaveBackdrop`, `ServicesSlider`, `LineShadeWrapper`, and a page-local scroll-progress accent — and rewrites two existing ones (`Button`, `Navbar`) to add layered hover choreography (sweep-fill buttons, label-swap + underline-wipe nav links). The hero flat-orb backdrop is replaced with a layered wave composition built from the existing brand asset set (`back.png`, `wave_pattern_01/02.png`) copied into `frontend/public/images/`. The static services grid becomes a horizontally-paged auto-advancing slider (3-up desktop / 2-up tablet / native snap-scroll mobile). A reusable thin-gradient-line decoration layers inside four specific sections. The wave motif recurs in a mid-page section and as a footer watermark. Every home-page `<h2>` is wrapped in the existing `RevealText` clip-path animation, and every primary/secondary CTA on the page is wrapped in `MagneticHover`. All work sits on the home page and its direct dependencies — inner pages, the dashboard, data, and locale JSON files are not touched. Every new behaviour has a `prefers-reduced-motion` fallback and RTL mirroring path, and existing i18n keys are preserved. No new runtime dependencies are added.

## Technical Context

**Language/Version**: JavaScript ES2022+ (no TypeScript). Node 20+ for build only.
**Primary Dependencies**: React 19.2, Vite 8, Tailwind CSS v4, Framer Motion 12.38, i18next 26, react-i18next 17, lucide-react 1.8, react-router-dom 7, react-helmet-async 3. No new runtime dependency introduced by this feature.
**Storage**: N/A — no persisted state added. Slider index is component-local in-memory state; scroll-progress is derived from `useScroll`.
**Testing**: Visual verification in Chrome, Firefox, and Safari on LTR and RTL locales, across 320px / 375px / 768px / 1024px / 1440px / 1920px viewports, with `prefers-reduced-motion` both on and off. `npm run lint` and `npm run build` gate merge. No new unit test harness introduced (codebase currently has none).
**Target Platform**: Evergreen browsers (Chrome, Firefox, Safari — current stable), desktop and mobile. Deployed as a static SPA via Vite build output.
**Project Type**: Single-workspace SPA (`frontend/` directory).
**Performance Goals**: First-viewport motion visibly active within 1s of hero rendering; slider auto-advance and hover pause respond within one animation frame; no motion animates layout-triggering properties (only `transform` and `opacity`); mobile Lighthouse performance score regression ≤ 3 points vs. pre-pass baseline; combined new asset weight target ≤ 1 050KB across seven image files (three wave PNGs + four new creative assets, each ≤ 150KB after optimisation — the 4× artboard source files are 1.6–8 MB raw and must be downscaled to ≤ 800px wide before copy), staying within the spec's 30KB-gzipped-code regression budget.
**Constraints**: No new animation library (Framer Motion + CSS only); no TypeScript; no new i18n keys; no existing component API breakage; full `prefers-reduced-motion` and RTL support on every new behaviour; no horizontal overflow at viewport widths ≥ 320px; pointer-reactive decorations gated to `(pointer: fine)`; scope is home page and its direct dependencies only.
**Scale/Scope**: 1 page surface (Home), 5 modified or new component files, 3 copied image assets, 0 locale file changes, ~10 hours estimated focused implementation time per the source brief's rollout order.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Principle | Pass? | Notes |
|---|-----------|-------|-------|
| I | Design System Fidelity | PASS | All new decorative colouring routes through brand tokens (`navara-blue`, `navara-orange`, `navara-turquoise`). The `#25D366` / `#128C7E` WhatsApp colours were already allow-listed in the existing `Button.jsx`; the sweep fill merely swaps between the same two. Wave PNGs are pre-existing brand assets — their reuse is on-brand, not new art. Fonts and spacing rules are untouched. No public pricing or package names are added. |
| II | Component-First Architecture | PASS | Every repeated new pattern is extracted: `HeroWaveBackdrop`, `ServicesSlider`, `LineShadeWrapper`, and an in-file but single-consumer `ScrollProgressAccent` sub-component. Button and Navbar link remain single sources of their respective hover choreography (variants folded in, no per-call-site duplication). PropTypes are declared on every new component matching existing house style. Inline `style={{}}` use is confined to dynamic values Tailwind cannot express (line-shade `top` positions, wave transform origins, layered opacity) — this is the same carve-out already used in `Home.jsx` for `clamp()` font sizes. |
| III | Animation Discipline | PASS | All new motion uses Framer Motion. Entrance animations continue to use `whileInView` with `viewport: { once: true, amount: 0.2 }` where applicable (headings, line-shade scroll-linking). Every new animated path is gated by `useReducedMotion()`; the hero backdrop, slider auto-advance, line-shade drift, magnetic CTAs, clip-path reveal, and scroll-progress accent all degrade to static presentations when reduced motion is requested. No scroll hijacking or full-page takeovers. Parallax is constrained to gentle horizontal drift inside the hero and diagonal line-shade layers — the spirit of "wave-pattern drift" is preserved. `AnimatePresence` continues to wrap route transitions (existing, not changed). |
| IV | Frontend-Only Scope | PASS | No server, API, database, or auth work. No new `process.env` usage. No portfolio/CMS/auth additions. All additions are client-side rendering and composited transforms. |
| V | Bilingual-First | PASS | No new user-facing strings → no new i18n keys required (FR-019). All new components consume existing keys via `useTranslation`. RTL is a hard requirement on every new behaviour and is handled via Tailwind logical properties (`start-*`, `end-*`, `origin-start`), `i18n.language === 'ar'` checks for direction inversion (sweep, slider advance direction), and the existing document-direction mechanism. Language toggle continues to function unchanged. |

**Verdict**: All five principles pass. No Complexity Tracking entries required.

Re-check after Phase 1: see "Post-Design Constitution Check" section below.

## Project Structure

### Documentation (this feature)

```text
specs/004-pass-three-motion/
├── plan.md              # This file
├── research.md          # Phase 0 output (motion & slider research)
├── data-model.md        # Phase 1 output (shapes for slider, wave layer, line-shade config)
├── quickstart.md        # Phase 1 output (implementation walkthrough)
├── contracts/           # Phase 1 output (component prop contracts)
│   ├── HeroWaveBackdrop.md
│   ├── ServicesSlider.md
│   ├── LineShadeWrapper.md
│   └── Button.md
├── checklists/
│   └── requirements.md  # Written during /speckit.specify
└── tasks.md             # Phase 2 output (/speckit.tasks — NOT created here)
```

### Source Code (repository root)

```text
frontend/
├── public/
│   └── images/                               # NEW directory; Vite-served brand assets
│       ├── hero-wave-back.png                # copied from navara_assets/Links/back.png
│       ├── wave-pattern-01.png               # copied from navara_assets/patterns/wave_pattern_01.png
│       ├── wave-pattern-02.png               # copied from navara_assets/patterns/wave_pattern_02.png
│       ├── creative-poster-halftone.png      # NEW — from navara_assets/Links/New Graphic Poster 1.png; halftone navy circle; used in HeroWaveBackdrop (z-40, bottom-start floating layer)
│       ├── creative-artboard-01.png          # NEW — from navara_assets/Links/Artboard 1@4x.png; navy RGBA illustration; used in How We Work summary section
│       ├── creative-artboard-05.png          # NEW — from navara_assets/Links/Artboard 5@4x.png; light-blue RGBA illustration; used in Why Navara section
│       └── creative-artboard-10.png          # NEW — from navara_assets/Links/Artboard 10@4x.png; teal RGBA illustration; used in stats band section
│       # Artboards 2, 4, 11, 12, 13 deferred — Artboards 11 & 13 are 7–8 MB raw (need asset-prep pass); 2, 4, 12 are redundant or off-palette for this pass
└── src/
    ├── components/
    │   ├── animations/                       # EXISTING — no changes this pass
    │   │   ├── FadeUp.jsx
    │   │   ├── CountUp.jsx
    │   │   ├── RevealText.jsx                # consumed by Home h2s; no edit
    │   │   ├── MagneticHover.jsx             # consumed by all home CTAs; no edit
    │   │   └── ParallaxSection.jsx
    │   ├── layout/
    │   │   ├── Navbar.jsx                    # MODIFIED — add NavLinkAnimated sub-component
    │   │   ├── Footer.jsx                    # MODIFIED — add wave watermark overlay
    │   │   ├── Section.jsx                   # no change
    │   │   ├── SectionDivider.jsx            # no change (still used)
    │   │   └── LineShadeWrapper.jsx          # NEW
    │   └── ui/
    │       ├── Button.jsx                    # REWRITTEN — sweep + label-lift + trailing arrow
    │       ├── ServiceCard.jsx               # no change (consumed inside new slider)
    │       ├── ServicesSlider.jsx            # NEW
    │       ├── HeroWaveBackdrop.jsx          # NEW
    │       ├── CaseStudyCard.jsx             # no change
    │       ├── VideoTestimonialCard.jsx      # no change
    │       ├── LogosMarquee.jsx              # no change
    │       ├── CTABanner.jsx                 # no change (its internal CTAs still use Button — inherit the new motion)
    │       ├── FAQAccordion.jsx              # no change
    │       ├── ProcessStep.jsx               # no change
    │       ├── StatCounter.jsx               # no change
    │       ├── IndustryCard.jsx              # no change
    │       ├── TestimonialCard.jsx           # no change
    │       ├── VideoLightbox.jsx             # no change
    │       └── StickyBooking.jsx             # no change
    ├── pages/
    │   ├── Home.jsx                          # MODIFIED — orbs → HeroWaveBackdrop, grid → slider, 4×line-shade, h2→RevealText, CTA→Magnetic, scroll progress accent
    │   ├── Services.jsx                      # NOT TOUCHED
    │   ├── About.jsx                         # NOT TOUCHED
    │   ├── Industries.jsx                    # NOT TOUCHED
    │   ├── HowWeWork.jsx                     # NOT TOUCHED
    │   ├── Contact.jsx                       # NOT TOUCHED
    │   └── dashboard/                        # NOT TOUCHED (entire subtree)
    ├── styles/                               # potentially MODIFIED only if a keyframe is required (likely no change — all motion via Framer Motion)
    ├── locales/                              # NOT TOUCHED (en.json, ar.json)
    ├── data/                                 # NOT TOUCHED (mockDashboard.js)
    └── config/                               # NOT TOUCHED (links.js)
```

**Structure Decision**: Feature work is isolated inside the existing `frontend/` single-SPA workspace. All new components follow the established three-bucket convention (`components/layout/` for structural helpers and the line-shade layer, `components/ui/` for user-visible widgets like the slider and wave backdrop, `components/animations/` left untouched as additive-utility surface). No new top-level directory is introduced. The only new directory outside source is `frontend/public/images/` for the three brand PNGs that need Vite's public-folder URL rewriting. This matches the spec's explicit asset-copy step.

## Complexity Tracking

No Constitution Check violations to track. This pass is entirely additive motion plus two component rewrites whose public APIs preserve existing call-site shapes (`Button` props, `NavLink` usage). No architectural departures justify a row here.

## Post-Design Constitution Check

After Phase 0 and Phase 1 artifact generation, re-evaluated against the five principles:

| # | Principle | Pass? | Design-phase notes |
|---|-----------|-------|--------------------|
| I | Design System Fidelity | PASS | `research.md` confirms colour palette use is limited to existing brand tokens plus the already-allow-listed WhatsApp green pair. `data-model.md` enumerates `LineShadeConfig.color` with `navara-blue` / `navara-orange` / `navara-turquoise` as canonical values, and keeps `WaveLayerConfig.src` tied to the three public-folder PNGs. |
| II | Component-First Architecture | PASS | `contracts/` documents four explicit component APIs (HeroWaveBackdrop, ServicesSlider, LineShadeWrapper, Button). Each has PropTypes declared in the contract. `ScrollProgressAccent` is small enough to live inline in `Home.jsx` without violating DRY (one consumer, no reuse site). `Button` API preserves existing props (`variant`, `size`, `href`, `calLink`, `external`, `onClick`, `disabled`, `children`, `className`, `ariaLabel`) — no call-site edits required. |
| III | Animation Discipline | PASS | `research.md` captures the decision that `ServicesSlider` uses Framer Motion `drag="x"` rather than a third-party carousel library, keeping the single-library rule. `shouldReduceMotion` guards are enumerated per component contract. No new CSS keyframes required. |
| IV | Frontend-Only Scope | PASS | All artifacts confirm pure client-side work. No server integration. No `process.env`. No new third-party service calls. |
| V | Bilingual-First | PASS | `quickstart.md` step 9 enforces an RTL smoke-test pass before task closure. Every contract section labelled "RTL handling" specifies the directional inversion path. No new translation keys are introduced. |

**Verdict**: No regressions introduced during design. Plan is cleared to proceed to `/speckit.tasks`.
