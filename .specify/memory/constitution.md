<!--
SYNC IMPACT REPORT
==================
Version change: 1.0.0 → 2.0.0
Modified principles:
  - IV. Frontend-Only Scope → IV. Frontend / Backend Separation (REDEFINED — MAJOR)
    Reason: Feature 007-navara-backend introduces a first-party Node.js/Express + MySQL
    backend to power admin-managed content, lead capture with email notification,
    geo-aware market routing, and translation editing. Every prohibition in the original
    Principle IV is now intentionally lifted; the new principle defines the boundary
    between the React SPA and the Node API and lists the prohibitions that REMAIN in force.
  - V. Bilingual-First (PATCH) — extended to cover backend-served translation payloads;
    no behavior change to existing frontend rules.
Added sections: none
Removed sections: none
Templates updated:
  - .specify/templates/plan-template.md ✅ aligned (Constitution Check gates remain
    principle-by-principle and continue to function under the new IV)
  - .specify/templates/spec-template.md ✅ aligned (no scope-specific assertions)
  - .specify/templates/tasks-template.md ✅ aligned (phase structure unaffected)
Follow-up TODOs:
  - On feature 007 plan re-run, verify Principle IV.b (no secrets in client bundle) is
    enforced by the upcoming useApi.js / GeoContext.jsx wiring.
  - Confirm test framework choice for the backend (currently NEEDS CLARIFICATION in plan.md).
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

### IV. Frontend / Backend Separation

The project is a two-tier system: a public React SPA (`frontend/`) and a first-party
Node.js + Express + MySQL backend (`backend/`). Each tier has a strict boundary that MUST
be honored.

**a. Frontend (React SPA) prohibitions**:
- MUST NOT embed server secrets in the client bundle. Any value sourced from `process.env`
  at build time MUST be safe to publish (e.g., the public API base URL). Database
  credentials, JWT secrets, SMTP passwords, and Cloudinary `api_secret` MUST never be
  imported into client code.
- MUST NOT hold business logic that the API is the source of truth for. Lead validation,
  authorization decisions, and content publishing rules live on the backend; the SPA only
  renders and submits.
- MUST NOT render admin UI on public routes. The admin dashboard MUST live behind a
  protected route guard (`/dashboard/*`) and MUST NOT be discoverable from public navigation.
- The contact form MUST submit to the first-party `POST /api/leads` endpoint. Use of
  Formspree, EmailJS, or any other third-party form handler is OUT of scope for v2 and
  MUST NOT be reintroduced.

**b. Backend (Node/Express + MySQL) prohibitions**:
- MUST NOT concatenate raw SQL strings. All database access MUST go through Sequelize
  models or parameterized queries via the `mysql2` driver.
- MUST NOT log secrets (JWT secret, SMTP password, Cloudinary `api_secret`) or full lead
  PII (email, phone) at default log levels. Sensitive fields MUST be redacted or excluded.
- MUST NOT serve admin endpoints without authentication middleware. Every route under
  `/api/*/admin` and every write route on a content module MUST require a valid JWT.
- MUST NOT write user uploads to the application server's local disk. All media MUST stream
  to Cloudinary (or the project's approved object store) and only the resulting URL +
  opaque identifier MUST be persisted in MySQL.
- MUST NOT accept cross-origin requests from any origin other than the configured
  `FRONTEND_ORIGIN`. CORS is enforced by whitelist, not wildcard.

**c. Boundary discipline**:
- The contract between the two tiers is the REST API surface documented in each feature's
  `spec.md` (or `contracts/` once `/speckit.plan` Phase 1 is complete). Breaking changes to
  the API contract MUST be flagged in the PR description.
- The frontend MAY cache API responses in React context for the session (e.g., geo,
  translations) but MUST NOT cache authenticated admin payloads in `localStorage` beyond
  the JWT itself.

**d. Authentication scope**:
- Authentication is permitted for the **single agency admin only**. No multi-tenant, no
  per-user roles, no public sign-up — these remain out of scope. If multi-user access
  becomes a requirement, it requires a further constitutional amendment.

**Rationale**: The product has outgrown a frontend-only build. Admin-managed content,
first-party lead capture, geo-aware routing, and live translation edits all require a
backend. This principle preserves the safety properties of the original Principle IV (no
secret leakage, no SQL injection, no third-party form data leakage, no public admin
surface) while permitting the architecture the product now needs. The boundary is enforced
by Constitution Check on every plan and by code review on every PR.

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
- When the backend serves translations via `GET /api/translations/:lang`, both `en` and
  `ar` rows MUST exist; partial-language deploys are PROHIBITED. Admin edits MAY use
  partial payloads (deep-merged server-side) but MUST NOT delete keys without explicit
  intent.
- Admin-only surfaces (dashboard UI, admin-bound emails like new-lead notifications) are
  EXEMPT from the i18n requirement and MAY be English-only.

**Rationale**: Egypt and KSA are both Arabic-speaking markets. Retrofitting RTL support
after component development is extremely costly; it MUST be built in from the start. The
backend now controls translation delivery, so the bilingual contract extends to the API.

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

**Backend performance baselines** (introduced in v2.0.0):
- Public read endpoints SHOULD respond in < 300 ms p95 on warm cache.
- Lead capture (`POST /api/leads`) MUST return success within 1 s; email dispatch is
  asynchronous to the response and MUST NOT block it.
- Geo lookup endpoint SHOULD return a usable response (including fallback) in < 800 ms
  including the upstream third-party call.

## Development Workflow

- **Branching**: Each feature MUST be developed on a dedicated branch created by
  `/speckit.git.feature`.
- **Commits**: Atomic commits after each logical unit of work; no "WIP" commits on
  feature branches.
- **Linting**: ESLint + Prettier MUST pass (`npm run lint`) before any commit. CI
  violations block merge. Backend code MUST be linted with the same tooling extended for
  Node globals.
- **Dev server testing**: All UI changes MUST be visually verified in both `ltr` (EN) and
  `rtl` (AR) modes, and at mobile (375px), tablet (768px), and desktop (1280px)
  breakpoints before marking a task complete.
- **Backend testing**: All new API endpoints MUST have at least one integration test
  exercising the happy path and one exercising the primary failure mode (auth failure for
  protected routes; validation failure for write routes).
- **Migrations**: Sequelize migrations MUST be run in CI on a fresh database before merge
  to main, to catch broken or out-of-order migrations.
- **Secrets**: No `.env` file MUST ever be committed. `.env.example` MUST list every
  required key with a safe placeholder.
- **No pricing, no package names**: A pre-commit or PR review MUST check that no strings
  matching service tiers or price figures appear in rendered output.

## Governance

This constitution supersedes all other practice documents and verbal agreements for the
Navara project. Amendments require:

1. A documented rationale explaining why the change is necessary.
2. An updated version number following semantic versioning (MAJOR: principle removal or
   redefinition; MINOR: new principle or material expansion; PATCH: clarifications).
3. An updated `Last Amended` date.
4. A review of dependent templates (plan, spec, tasks) to propagate any impact.

All implementation plans (`/speckit.plan`) MUST include a **Constitution Check** gate that
verifies compliance with all five principles before Phase 0 research begins. Plans that
violate Principle IV (Frontend / Backend Separation) — for example, by leaking secrets
into the client bundle, bypassing the auth middleware on an admin route, or writing user
uploads to local disk — or that skip bilingual wiring (Principle V) MUST be rejected.

**Version**: 2.0.0 | **Ratified**: 2026-04-13 | **Last Amended**: 2026-04-30
