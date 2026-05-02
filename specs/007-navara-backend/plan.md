# Implementation Plan: Navara Backend API

**Branch**: `007-navara-backend` | **Date**: 2026-04-30 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/007-navara-backend/spec.md`

> **STATUS: PASSING.** Constitution v2.0.0 amendment ratified 2026-04-30 redefines Principle IV as "Frontend / Backend Separation"; this feature complies. Phase 0 (research.md) and Phase 1 (data-model.md, contracts/, quickstart.md) generated.

## Summary

Replace the static `mockDashboard.js` with a real REST API on Node.js 20 + Express 4 + Sequelize/MySQL 8, hosted on Hostinger Business. The backend powers (a) admin dashboard CRUD over leads, case studies, testimonials, logos, FAQ, site config, translations, and email config; (b) public read endpoints consumed by the existing React frontend; (c) contact-form lead capture with Nodemailer email alerts; and (d) IP-based geo detection (Egypt vs. KSA) via `ip-api.com`. JWT-protected admin routes, Cloudinary for media uploads, CORS whitelist for the frontend origin.

The technical approach is fully prescribed in spec sections 1–15: Express app structure, Sequelize CLI migrations, singleton config tables via `upsert()`, multer-storage-cloudinary streaming, geo fallback to Egypt, partial-update support for site config, and a one-shot seed script that hydrates initial content from the existing `mockDashboard.js` fixtures.

## Technical Context

**Language/Version**: Node.js 20 LTS (backend); JavaScript ES2022+ (no TypeScript) — matches existing frontend convention.
**Primary Dependencies**: Express 4, Sequelize 6 + mysql2, jsonwebtoken, bcrypt, Nodemailer, Cloudinary SDK, multer + multer-storage-cloudinary, cors, dotenv, express-rate-limit.
**Storage**: MySQL 8 (Hostinger hPanel-managed) for all relational data. Cloudinary (free tier) for image/video assets — only URLs and `public_id` strings persisted in MySQL.
**Testing**: Jest + Supertest for route/integration tests; Sequelize with `sqlite::memory:` dialect for fast unit-test data isolation (production runs against MySQL — schema parity verified by running migrations on a real MySQL instance in CI).
**Target Platform**: Hostinger Business shared hosting — Node.js app via hPanel, PM2 process manager, MySQL on `localhost`, behind Hostinger's reverse proxy (`trust proxy` enabled).
**Project Type**: Web application — adds a `backend/` workspace alongside existing `frontend/` (Vite/React 19.2). No monorepo tooling assumed.
**Performance Goals**: Lead capture and admin endpoints < 300 ms p95 on warm cache; geo endpoint < 800 ms including upstream `ip-api.com` lookup; notification email dispatch ≤ 5 s after lead capture (per SC-002).
**Constraints**: Single admin only; SMTP password stored plaintext in DB (HTTPS-protected); geo lookup uses unauthenticated free third-party (`ip-api.com`) with Egypt fallback; no temp disk writes for uploads (stream directly to Cloudinary); `trust proxy` MUST be enabled to read real visitor IPs through Hostinger's proxy.
**Scale/Scope**: Single-tenant agency site. Expected lead volume ≤ 100/month near-term. Admin user count = 1. Content modules: 6 (leads, case studies, testimonials, logos, FAQ, translations) plus 2 singletons (site config, email config). API surface: ~40 endpoints across 11 route files.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution version: **2.0.0** (ratified 2026-04-13, amended 2026-04-30).

### Principle-by-principle evaluation (initial — pre-Phase 0)

| # | Principle | Status | Notes |
|---|-----------|--------|-------|
| I | Design System Fidelity | N/A | Backend feature; no UI rendered in this spec's scope. |
| II | Component-First Architecture | N/A | Backend feature; no React components introduced. |
| III | Animation Discipline | N/A | Backend feature; no animation surface. |
| IV | Frontend / Backend Separation | ✅ PASS | (a) No secrets in client bundle — frontend reads only `VITE_API_BASE_URL`; JWT/SMTP/Cloudinary secrets stay server-side. (b) Sequelize parameterized queries only; no raw SQL concat. (c) Auth middleware on every `/api/*/admin` and write route. (d) Multer + multer-storage-cloudinary stream uploads — no local disk. (e) CORS whitelist `FRONTEND_ORIGIN` only. (f) Single agency admin only — matches Principle IV.d scope. |
| V | Bilingual-First | ✅ PASS | Backend serves both `en` and `ar` translation rows via `GET /api/translations/:lang`; seed script populates both at first deploy. Admin dashboard UI and new-lead notification emails are admin-facing and exempt per Principle V. |

### Re-check (post-Phase 1)

After data-model.md and contracts/ are generated, re-evaluating the same gates:

| # | Principle | Status | Post-Design Notes |
|---|-----------|--------|-------------------|
| IV.a | No client secrets | ✅ PASS | `contracts/openapi.yaml` confirms no admin secrets are returned in any public endpoint payload. `GET /api/email-config` masks `smtpPass` to `"••••••••"` per FR-022. |
| IV.b | No raw SQL | ✅ PASS | `data-model.md` defines all access via Sequelize models; no raw query usage proposed. |
| IV.c | Admin auth on every admin route | ✅ PASS | OpenAPI spec marks every non-public route with the `bearerAuth` security requirement. |
| IV.d | No local-disk uploads | ✅ PASS | `POST /api/upload` contract documents `multer-storage-cloudinary` stream-only behavior. |
| IV.e | CORS whitelist | ✅ PASS | `app.js` design in research.md uses single-origin whitelist sourced from `FRONTEND_ORIGIN`. |
| V | Bilingual delivery | ✅ PASS | Seed script in research.md hydrates both `en` and `ar` rows; `PUT /api/translations/:lang` deep-merges (does not delete keys). |

**Result**: Both gates PASS. No Complexity Tracking entry required.

## Project Structure

### Documentation (this feature)

```text
specs/007-navara-backend/
├── plan.md                  # This file
├── spec.md                  # Feature specification (complete)
├── checklists/
│   └── requirements.md      # Spec quality checklist (passing)
├── research.md              # Phase 0 — generated
├── data-model.md            # Phase 1 — generated
├── quickstart.md            # Phase 1 — generated
├── contracts/               # Phase 1 — generated (OpenAPI)
└── tasks.md                 # Phase 2 output (requires /speckit.tasks)
```

### Source Code (repository root) — proposed once gate is resolved

```text
backend/
├── src/
│   ├── config/
│   │   ├── db.js              # Sequelize instance (mysql2 dialect) + connection test
│   │   └── cloudinary.js      # Cloudinary SDK init
│   ├── middleware/
│   │   ├── auth.js            # JWT verify → req.admin = true
│   │   └── errorHandler.js    # Global error → JSON response
│   ├── models/
│   │   ├── index.js           # Sequelize model registry
│   │   ├── Lead.js
│   │   ├── CaseStudy.js
│   │   ├── Testimonial.js
│   │   ├── Logo.js
│   │   ├── FaqItem.js
│   │   ├── SiteConfig.js      # singleton (id = 1)
│   │   ├── EmailConfig.js     # singleton (id = 1)
│   │   └── Translation.js
│   ├── migrations/            # Sequelize CLI migrations (001…008)
│   ├── routes/
│   │   ├── auth.js
│   │   ├── leads.js
│   │   ├── caseStudies.js
│   │   ├── testimonials.js
│   │   ├── logos.js
│   │   ├── faq.js
│   │   ├── siteConfig.js
│   │   ├── translations.js
│   │   ├── emailConfig.js
│   │   ├── upload.js
│   │   └── geo.js
│   ├── services/
│   │   ├── email.js           # Nodemailer factory; reads from email_config table
│   │   └── geo.js             # ip-api.com lookup + country → market mapping
│   ├── scripts/
│   │   └── seed.js            # One-shot fixture seeder
│   └── app.js                 # Express setup, route registration, CORS
├── tests/                     # NEEDS CLARIFICATION — framework choice
│   ├── contract/              # Per-endpoint request/response shape tests
│   ├── integration/           # Multi-route flows (login → create → list → delete)
│   └── unit/                  # Service-level (geo mapper, email config resolver)
├── .sequelizerc
├── server.js                  # Entry point; db.authenticate() + app.listen()
├── .env.example
├── .gitignore
└── package.json

frontend/                       # Existing — minor additions (out of this spec's primary scope)
└── src/
    ├── pages/dashboard/
    │   └── DashboardLogin.jsx  # New — login page (US1)
    ├── contexts/
    │   └── GeoContext.jsx      # New — wraps GET /api/geo (US3)
    ├── hooks/
    │   └── useApi.js           # New — JWT-attached fetch wrapper
    └── i18n.js                 # Modified — switch to i18next-http-backend reading /api/translations
```

**Structure Decision**: Web application split — new `backend/` workspace alongside existing `frontend/`. Frontend additions are listed for completeness but are flagged in spec section 8 (Auth Flow) as "not in this spec's scope" and SHOULD be tracked as a follow-up feature (e.g., 008-dashboard-auth-frontend).

## Complexity Tracking

No constitutional violations to track. Both gates PASS under v2.0.0.
