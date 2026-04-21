<!--
SYNC IMPACT REPORT
==================
Version change: (template) → 1.0.0
Modified principles: N/A (initial fill)
Added sections:
  - Core Principles (5 principles)
  - Performance & SEO Standards
  - Development Workflow
  - Governance
Removed sections: N/A (no prior content)
Templates updated:
  - .specify/templates/plan-template.md ✅ aligned (Constitution Check gates match)
  - .specify/templates/spec-template.md ✅ aligned (FR/SC format preserved)
  - .specify/templates/tasks-template.md ✅ aligned (phase structure compatible)
Follow-up TODOs: none — all placeholders resolved
-->

# Navara Constitution

## Core Principles

### I. Design System Fidelity

All UI components and page layouts MUST strictly follow the Navara design system as defined in
`docs/navara_frontend_spec.md`. This covers:

- **Colors**: Only the eight canonical tokens (`--navara-blue`, `--navara-orange`,
  `--navara-turquoise`, `--navara-white`, `--navara-dark`, `--navara-light`,
  `--navara-gradient`, `--navara-gradient-warm`) — no ad-hoc hex values in components.
- **Typography**: Glancyr for headings/buttons, Sherika for body/captions. Sizes MUST use
  the `clamp()` values from the spec. No substitution of system fonts.
- **Spacing**: Tailwind defaults with section `py-24`, container max-width `1200px`.
- **Components**: `rounded-xl` cards with `border-t-4 border-navara-turquoise`,
  `rounded-md` buttons and inputs as specified. Card hover MUST lift `translateY(-8px)`.
- **No public pricing or package names** MUST ever appear in any rendered output.

**Rationale**: Visual consistency is a non-negotiable trust signal for the premium brand
positioning Navara targets in Egypt and KSA. Drift from the design system degrades perceived
quality and undermines the marketing goal.

### II. Component-First Architecture

Every repeated UI pattern MUST be extracted into a reusable React component before being
used in more than one location. Specifically:

- Global components (`Navbar`, `Footer`, `CTABanner`, `SectionWrapper`) MUST live in
  `src/components/` and MUST accept typed props — no hard-coded copy inside them.
- Page-level sections that share structure across pages (e.g., cards, chips) MUST be
  componentized.
- Inline one-off styles (`style={{...}}`) are PROHIBITED except for dynamic values that
  cannot be expressed in Tailwind (e.g., `clamp()` font sizes). All others MUST use
  Tailwind utility classes.
- Props MUST be documented with PropTypes or TypeScript interfaces.

**Rationale**: The 6-page site shares extensive repeated patterns (CTABanner appears on 5
pages, SectionWrapper on every section). Component-first prevents style drift and reduces
maintenance cost.

### III. Animation Discipline

All animations MUST use **Framer Motion** (no CSS `animation` except the wave-pattern
keyframe specifically noted in the spec). Rules:

- All scroll-triggered animations MUST use `whileInView` with
  `viewport: { once: true, amount: 0.2 }`.
- Default entrance: `opacity: 0, y: 30` → `opacity: 1, y: 0`, duration `0.6s`, ease
  `easeOut`. Deviations require explicit spec reference.
- `prefers-reduced-motion` MUST be respected: wrap all Framer motion variants in a
  conditional that disables transitions when the user has requested reduced motion.
- No scroll hijacking, no full-page takeover effects, no parallax beyond the wave-pattern
  drift.
- Page transitions MUST use `AnimatePresence` wrapping `<Routes>` with the exit/enter
  values from the spec.

**Rationale**: Animation is set to 50–60% intensity of the reference site. Over-animation
damages the premium feel. The `prefers-reduced-motion` gate is a hard accessibility
requirement.

### IV. Frontend-Only Scope

This project is a frontend-only application. The following are PROHIBITED:

- Any server-side runtime code, API routes, or database connections.
- Storing or processing form submissions outside of the approved third-party handler
  (Formspree or EmailJS — decision TBD, either is acceptable).
- Any direct use of `process.env` secrets beyond the build-time variables required by the
  form handler SDK.
- No portfolio page, no CMS integration, no authentication — these are explicitly out of
  scope.

**Rationale**: Scope creep into backend concerns would introduce accidental complexity and
security surface area. The contact form handler choice is intentionally deferred to
implementation but MUST be a third-party service, not a custom endpoint.

### V. Bilingual-First

Every user-facing string MUST be wired to i18next before the feature is considered
complete. Specifically:

- No hardcoded English or Arabic copy in JSX — all strings MUST reference translation
  keys.
- The `<html>` element MUST receive `dir="rtl"` when Arabic is active; all layout MUST
  be tested in RTL mode.
- Translation files MUST be maintained in both `en` and `ar` locales from the start —
  `ar` entries may use placeholder copy initially but MUST not be omitted.
- The language toggle (`EN | AR`) MUST be present and functional in the Navbar.

**Rationale**: Egypt and KSA are both Arabic-speaking markets. Retrofitting RTL support
after component development is extremely costly; it MUST be built in from the start.

## Performance & SEO Standards

Each page MUST include a React Helmet Async `<Helmet>` tag with:
- A unique `<title>` and `<meta name="description">` per the spec.
- Canonical `lang` attribute on `<html>` matching the active locale.

Font loading MUST use `@font-face` with `.woff2` variants for production. `.otf`/`.ttf`
source files in `/navara_assets/Fonts/` MUST be converted before deployment. Fallback
MUST be `sans-serif`.

Images MUST use lazy loading (`loading="lazy"`) except above-the-fold hero images.

No third-party script MUST block the main thread — analytics and chat widgets (if added
later) MUST be deferred.

## Development Workflow

- **Branching**: Each feature MUST be developed on a dedicated branch created by
  `/speckit.git.feature`.
- **Commits**: Atomic commits after each logical unit of work; no "WIP" commits on
  feature branches.
- **Linting**: ESLint + Prettier MUST pass (`npm run lint`) before any commit. CI
  violations block merge.
- **Dev server testing**: All UI changes MUST be visually verified in both `ltr` (EN) and
  `rtl` (AR) modes, and at mobile (375px), tablet (768px), and desktop (1280px)
  breakpoints before marking a task complete.
- **No pricing, no package names**: A pre-commit or PR review MUST check that no strings
  matching service tiers or price figures appear in rendered output.

## Governance

This constitution supersedes all other practice documents and verbal agreements for the
Navara frontend project. Amendments require:

1. A documented rationale explaining why the change is necessary.
2. An updated version number following semantic versioning (MAJOR: principle removal or
   redefinition; MINOR: new principle or material expansion; PATCH: clarifications).
3. An updated `Last Amended` date.
4. A review of dependent templates (plan, spec, tasks) to propagate any impact.

All implementation plans (`/speckit.plan`) MUST include a **Constitution Check** gate that
verifies compliance with all five principles before Phase 0 research begins. Plans that
violate scope (Principle IV) or skip bilingual wiring (Principle V) MUST be rejected.

**Version**: 1.0.0 | **Ratified**: 2026-04-13 | **Last Amended**: 2026-04-13
