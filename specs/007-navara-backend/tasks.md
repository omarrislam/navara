---
description: "Task breakdown for the Navara Backend API (007-navara-backend)"
---

# Tasks: Navara Backend API

**Input**: Design documents from `/specs/007-navara-backend/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/openapi.yaml, quickstart.md

**Tests**: INCLUDED. Constitution v2.0.0 Development Workflow mandates ≥1 happy-path + ≥1 failure-mode test per endpoint. Each user-story phase contains a Tests subsection that MUST be written first and confirmed failing before the implementation tasks in that phase begin.

**Organization**: Tasks are grouped by user story (US1–US8) so each story can be implemented, tested, and demoed independently after Phases 1–2 complete.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Different files, no dependency on incomplete tasks — safe to run in parallel
- **[Story]**: User-story label (US1…US8). Setup, Foundational, and Polish tasks have no story label.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialise the new `backend/` workspace, install dependencies, and add baseline tooling. No application code yet.

- [X] T001 Create `backend/` workspace skeleton at repo root with `src/{config,middleware,models,migrations,routes,services,scripts}` and `tests/{contract,integration,unit}` directories per `plan.md` Project Structure
- [X] T002 Initialise `backend/package.json` (npm init -y) and install runtime deps: `express sequelize mysql2 jsonwebtoken bcrypt nodemailer cloudinary multer multer-storage-cloudinary cors dotenv express-rate-limit lru-cache pino pino-pretty validator lodash.merge` per `quickstart.md` §2
- [X] T003 Install dev deps in `backend/`: `jest supertest sequelize-cli sqlite3 nodemon eslint` per `quickstart.md` §2
- [X] T004 [P] Add `backend/.gitignore` (node_modules/, .env, .env.local, coverage/, *.log) and `backend/.env.example` populated with the variables listed in `spec.md` §4 / `quickstart.md` §3
- [X] T005 [P] Add `backend/.sequelizerc` pointing to `src/config/sequelize.js`, `src/models`, `src/migrations`, `src/seeders` per `quickstart.md` §2
- [X] T006 [P] Add `backend/jest.config.js` with `testEnvironment: 'node'`, `testMatch: ['**/tests/**/*.test.js']`, and a `setupFiles` entry that loads `.env.test` so SQLite-in-memory dialect (R1) is used during tests
- [X] T007 [P] Add `backend/.eslintrc.cjs` (Node + ES2022, no semi/style opinions beyond defaults) and wire scripts in `backend/package.json`: `dev`, `start`, `test`, `test:watch`, `test:integration`, `lint`, `migrate`, `migrate:undo`, `seed`, `check:secrets` per `quickstart.md` §5
- [X] T008 [P] Add `scripts/check-secrets.js` at repo root that greps `frontend/dist/` for `JWT_SECRET`, `MYSQL_PASSWORD`, `SMTP_PASS`, `CLOUDINARY_API_SECRET` and exits non-zero on any match (R15 — Principle IV.a verification)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Stand up the Express app, Sequelize connection, all 8 migrations, auth middleware, error handler, logger, Cloudinary config, and a runnable `server.js`. No user-facing routes yet — but every later phase depends on this scaffolding.

⚠️ **CRITICAL**: No US phase may begin until every task in Phase 2 is checked off.

### App bootstrap

- [X] T009 Create `backend/src/config/sequelize.js` exporting environment-aware Sequelize config: production/development use `mysql2` against `MYSQL_*` env vars; test uses `dialect: 'sqlite', storage: ':memory:'` (R1)
- [X] T010 Create `backend/src/config/db.js` instantiating Sequelize from `sequelize.js`, exporting both the instance and an `authenticate()` helper used by `server.js`
- [X] T011 Create `backend/src/config/cloudinary.js` initialising the Cloudinary SDK from `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` and exporting the configured `cloudinary` and a `multer-storage-cloudinary` factory keyed by upload type (R5)
- [X] T012 Create `backend/src/config/logger.js` exporting a `pino` instance with a custom serializer that redacts `email`, `phone`, `note` on any object keyed `lead` at INFO level (R12; FR-032)
- [X] T013 [P] Create `backend/src/middleware/auth.js` exporting `requireAuth` that validates `Authorization: Bearer <jwt>` with `JWT_SECRET`, sets `req.admin = true`, and returns 401 on missing/malformed/expired tokens (FR-003)
- [X] T014 [P] Create `backend/src/middleware/errorHandler.js` — global Express error handler that returns JSON `{ error: message }` with the correct status (default 500), logs full error via `logger.error`, never leaks stack traces in production
- [X] T015 Create `backend/src/app.js` wiring: `app.set('trust proxy', 1)` (R14), `express.json({ limit: '1mb' })`, `cors({ origin: FRONTEND_ORIGIN, credentials: false, methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'], allowedHeaders: ['Content-Type','Authorization'] })` (R9), route imports placeholder, and `errorHandler` last
- [X] T016 Create `backend/server.js` entry point: load dotenv, import `app`, call `db.authenticate()` then `app.listen(PORT)` with structured startup log; handle `unhandledRejection`/`uncaughtException` via logger

### Sequelize models + migrations

- [X] T017 [P] Add `backend/src/models/Lead.js` per `data-model.md` Entity 1 (fields, ENUMs, validators including `isEmail`, indexes, redacting toJSON if not handled at logger layer)
- [X] T018 [P] Add `backend/src/models/CaseStudy.js` per `data-model.md` Entity 2 (slug regex + UNIQUE, status ENUM, paired media validator)
- [X] T019 [P] Add `backend/src/models/Testimonial.js` per `data-model.md` Entity 3 (rating range 1–5, photo pair, video triple)
- [X] T020 [P] Add `backend/src/models/Logo.js` per `data-model.md` Entity 4
- [X] T021 [P] Add `backend/src/models/FaqItem.js` per `data-model.md` Entity 5 (all four bilingual text fields `notEmpty`)
- [X] T022 [P] Add `backend/src/models/SiteConfig.js` per `data-model.md` Entity 6 — singleton, `id` default 1
- [X] T023 [P] Add `backend/src/models/EmailConfig.js` per `data-model.md` Entity 7 — singleton, `id` default 1, plaintext `smtp_pass` column
- [X] T024 [P] Add `backend/src/models/Translation.js` per `data-model.md` Entity 8 — `lang` ENUM('en','ar') UNIQUE, `keys_json` JSON with non-array-object validator
- [X] T025 Add `backend/src/models/index.js` auto-loader using `fs.readdirSync` to register every model on the shared `sequelize` instance (R2)
- [X] T026 [P] Write migration `backend/src/migrations/001-create-leads.js` matching the Lead schema + indexes `idx_leads_status`, `idx_leads_market`, `idx_leads_submitted_at`
- [X] T027 [P] Write migration `backend/src/migrations/002-create-case-studies.js` with UNIQUE on `slug` and composite index `(status, sort_order)`
- [X] T028 [P] Write migration `backend/src/migrations/003-create-testimonials.js` with composite index `(status, sort_order)`
- [X] T029 [P] Write migration `backend/src/migrations/004-create-logos.js` with composite index `(type, sort_order)`
- [X] T030 [P] Write migration `backend/src/migrations/005-create-faq-items.js` with composite index `(enabled, sort_order)`
- [X] T031 [P] Write migration `backend/src/migrations/006-create-site-config.js` — creates table AND inserts the singleton `id=1` row with the column defaults from `data-model.md` Entity 6
- [X] T032 [P] Write migration `backend/src/migrations/007-create-email-config.js` — creates table AND inserts singleton `id=1` row populated from env vars at migration time (or empty)
- [X] T033 [P] Write migration `backend/src/migrations/008-create-translations.js` with UNIQUE on `lang`
- [X] T034 Verify `npm run migrate` succeeds end-to-end against a freshly-created local MySQL 8 database AND against a fresh SQLite-in-memory test DB; document any dialect-specific deltas in `data-model.md` if discovered

### Test harness

- [X] T035 [P] Add `backend/tests/helpers/testApp.js` that builds an isolated Express app instance with sqlite-in-memory Sequelize, runs all migrations against it, exposes a `truncateAll()` helper, and is consumed by every contract/integration test
- [X] T036 [P] Add `backend/tests/helpers/auth.js` exposing `signTestToken({ admin: true })` and `expiredToken()` so admin-route tests can mint valid/invalid JWTs without going through `/api/auth/login`

**Checkpoint**: Foundation ready — every user-story phase below can now begin (in parallel, if staffed).

---

## Phase 3: User Story 1 — Admin Logs Into Dashboard (Priority: P1) 🎯 MVP

**Goal**: A single admin authenticates with username + password and receives a 7-day JWT. All later admin endpoints depend on this token.

**Independent Test**: `POST /api/auth/login` with valid creds → 200 with token; with wrong creds → 401 generic "Invalid credentials"; >5 attempts/min from same IP → 429.

### Tests for User Story 1 ⚠️ (write first, confirm failing)

- [X] T037 [P] [US1] Contract test `backend/tests/contract/auth.login.test.js` — happy path returns `{ token, expiresIn: '7d' }` and the token verifies under `JWT_SECRET`
- [X] T038 [P] [US1] Failure-mode test in same file — wrong password returns 401 with generic body `{ error: 'Invalid credentials' }` (no user enumeration, FR-002)
- [X] T039 [P] [US1] Rate-limit test in same file — 6 rapid wrong-password attempts from one IP → the 6th returns 429 (FR-004)

### Implementation for User Story 1

- [X] T040 [US1] Create `backend/src/routes/auth.js` exposing `POST /api/auth/login`: validate body, bcrypt-compare against `ADMIN_PASSWORD_HASH`, sign JWT with `JWT_SECRET` and `expiresIn: JWT_EXPIRES_IN` (R3)
- [X] T041 [US1] Add `express-rate-limit` instance scoped to `/api/auth/login` only — windowMs 60_000, max 5, standardHeaders, legacyHeaders false (R4) — wire it inside `routes/auth.js`
- [X] T042 [US1] Register `routes/auth.js` in `backend/src/app.js` under `/api/auth` (no `requireAuth`, public)

**Checkpoint**: Login flow works end-to-end and is rate-limited. Tests T037–T039 pass.

---

## Phase 4: User Story 2 — Visitor Submits Contact Form, Lead Captured (Priority: P1)

**Goal**: Public `POST /api/leads` persists the submission (status=new, submitted_at=now) and fires a Nodemailer notification — email failure must NEVER block lead persistence or surface to the visitor.

**Independent Test**: Submit a valid form → 201 with `{ success, id }`; row exists in DB with status=new; admin notify inbox receives email within 5 s. Submit with malformed email → 400. Submit with honeypot field filled → 400. Force SMTP outage → lead still persists, response still 201, error logged.

### Tests for User Story 2 ⚠️

- [X] T043 [P] [US2] Contract test `backend/tests/contract/leads.create.test.js` — happy path persists row and returns 201 with id
- [X] T044 [P] [US2] Failure-mode tests in same file: malformed email → 400 (FR-011); honeypot field present → 400 (R13); >10 submissions/hour from one IP → 429 (R13)
- [X] T045 [P] [US2] Integration test `backend/tests/integration/lead.email-failure.test.js` — stub `services/email.sendLeadNotification` to reject; assert lead row still exists, response is 201, and an `error`-level log entry was emitted (FR-010, R7)
- [X] T046 [P] [US2] Integration test `backend/tests/integration/lead.email-success.test.js` — stub Nodemailer transport; assert subject `New Lead: {name} from {company} ({market})` and that the body contains every submitted field (FR-009)

### Implementation for User Story 2

- [X] T047 [US2] Create `backend/src/services/email.js` with `getTransport()` that reads `email_config` row 1 first and falls back to `SMTP_*` env vars (R6), plus `sendLeadNotification(lead)` that builds subject + body per `spec.md` §9
- [X] T048 [US2] Create `backend/src/routes/leads.js` with `POST /api/leads`: validate body (`validator.isEmail`, honeypot `website` field must be empty), `Lead.create({ status: 'new', submitted_at: NOW })`, then `await sendLeadNotification(lead).catch(err => logger.error(...))` and return 201 (R7, FR-008/009/010)
- [X] T049 [US2] Add lead-spam rate limit in `routes/leads.js` — `express-rate-limit` windowMs 3600_000, max 10, scoped to `POST /api/leads` only (R13)
- [X] T050 [US2] Register `routes/leads.js` in `app.js` under `/api/leads` — POST is public; later admin routes added in US4 will sit on the same router behind `requireAuth`

**Checkpoint**: Public lead capture works; admin gets emails; failures don't surface to visitors. Tests T043–T046 pass.

---

## Phase 5: User Story 3 — Visitor Sees Geo-Appropriate Contact Details (Priority: P2)

**Goal**: `GET /api/geo` resolves visitor IP via `ip-api.com`, maps `EG → Egypt`, `SA → KSA`, anything else → Egypt fallback, and returns the matching `SiteConfig` market block. 1 s timeout. LRU cache. Always returns a usable response, even when upstream is down.

**Independent Test**: With Egyptian IP → market=Egypt + eg block; Saudi IP → market=KSA + ksa block; unknown country → market=Egypt fallback; ip-api.com simulated outage → market=Egypt fallback, still 200.

### Tests for User Story 3 ⚠️

- [X] T051 [P] [US3] Unit test `backend/tests/unit/geo.mapper.test.js` — `mapCountryToMarket('EG')==='Egypt'`, `'SA'==='KSA'`, anything else is `'Egypt'` (FR-029)
- [X] T052 [P] [US3] Contract test `backend/tests/contract/geo.test.js` — happy path with stubbed `ip-api.com` returning `{ countryCode: 'SA' }` returns the ksa block from a seeded SiteConfig
- [X] T053 [P] [US3] Failure-mode test in same file — when fetch rejects / times out, response still 200 with market=Egypt and the eg block (FR-030, R8, SC-006)

### Implementation for User Story 3

- [X] T054 [US3] Create `backend/src/services/geo.js` exporting `lookupMarket(ip)` that fetches `http://ip-api.com/json/{ip}?fields=countryCode` with 1 s `AbortController` timeout, applies the country→market mapper, and caches result in an `lru-cache` (max 1000, TTL 24 h) (R8)
- [X] T055 [US3] Create `backend/src/routes/geo.js` exposing `GET /api/geo` (public) — reads `req.ip`, calls `lookupMarket`, fetches the singleton `SiteConfig`, reshapes the matching `eg`/`ksa` columns into the public response shape from `spec.md` §7.11, returns 200 even on geo-service failure
- [X] T056 [US3] Register `routes/geo.js` in `app.js` under `/api/geo` (public)

**Checkpoint**: Geo-aware contact details land on the public site. Tests T051–T053 pass.

---

## Phase 6: User Story 4 — Admin Manages Incoming Leads (Priority: P2)

**Goal**: Authenticated admin lists leads (newest first, filterable, paginated), opens a lead (records `read_at` on first open), updates status, and deletes leads.

**Independent Test**: Login → `GET /api/leads` returns seeded leads sorted newest-first; `GET /api/leads/:id` sets `read_at` exactly once; `PATCH /api/leads/:id/status` mutates status; `DELETE /api/leads/:id` removes the row.

### Tests for User Story 4 ⚠️

- [X] T057 [P] [US4] Contract test `backend/tests/contract/leads.list.test.js` — list happy path (sort, filter, pagination) + 401 without token
- [X] T058 [P] [US4] Contract test `backend/tests/contract/leads.detail.test.js` — first GET sets `read_at`, second GET keeps the same `read_at` value (FR-013) + 404 on unknown id
- [X] T059 [P] [US4] Contract test `backend/tests/contract/leads.status.test.js` — PATCH transitions across all four ENUM values; rejects invalid value with 400 (FR-014)
- [X] T060 [P] [US4] Contract test `backend/tests/contract/leads.delete.test.js` — DELETE removes row, returns 204; second DELETE returns 404
- [X] T061 [P] [US4] Integration test `backend/tests/integration/lead.lifecycle.test.js` — public POST → admin list → admin detail → status=contacted → delete

### Implementation for User Story 4

- [X] T062 [US4] Add `GET /api/leads` to `backend/src/routes/leads.js` behind `requireAuth` — supports `?status=`, `?market=`, `?page=`, `?limit=`; sort `submitted_at DESC` (FR-012)
- [X] T063 [US4] Add `GET /api/leads/:id` behind `requireAuth` — fetches lead, if `read_at` is null sets it to `NOW` and saves before returning (FR-013); 404 on unknown id
- [X] T064 [US4] Add `PATCH /api/leads/:id/status` behind `requireAuth` — validates body status against the ENUM and saves (FR-014)
- [X] T065 [US4] Add `DELETE /api/leads/:id` behind `requireAuth` (FR-015)

**Checkpoint**: Admin can fully manage the lead inbox. Tests T057–T061 pass.

---

## Phase 7: User Story 5 — Admin Edits Site Configuration (Priority: P2)

**Goal**: Admin reads and partially-updates the singleton `site_config`. Public read returns the reshaped nested object. Partial PUT preserves unspecified fields (FR-021).

**Independent Test**: Login → PUT a partial nested payload (only the ksa block) → GET returns the updated ksa fields AND the eg fields from before the update.

### Tests for User Story 5 ⚠️

- [X] T066 [P] [US5] Contract test `backend/tests/contract/site-config.read.test.js` — public GET returns nested `{ global, eg, ksa }` shape from `data-model.md` Entity 6
- [X] T067 [P] [US5] Contract test `backend/tests/contract/site-config.write.test.js` — admin PUT with only `{ ksa: { phone: '...' } }` updates only that column; eg fields untouched (FR-021); 401 without token
- [X] T068 [P] [US5] Integration test `backend/tests/integration/site-config.singleton.test.js` — after multiple PUTs, exactly one row exists in `site_config` (R10 enforcement)

### Implementation for User Story 5

- [X] T069 [US5] Create `backend/src/routes/siteConfig.js` with `GET /api/site-config` (public) reshaping the flat columns into `{ global, eg, ksa }`
- [X] T070 [US5] Add `GET /api/site-config/admin` behind `requireAuth` returning the same shape
- [X] T071 [US5] Add `PUT /api/site-config` behind `requireAuth` — flatten nested input → `findByPk(1)` → deep-merge → `SiteConfig.upsert({ id: 1, ...merged })` (R10, FR-020/021)
- [X] T072 [US5] Register `routes/siteConfig.js` in `app.js`

**Checkpoint**: Admin edits live config; geo response in US3 picks up changes on next request. Tests T066–T068 pass.

---

## Phase 8: User Story 6 — Admin Manages Content Modules + Media Upload (Priority: P2)

**Goal**: Full CRUD over case studies, testimonials, logos, FAQ. Public endpoints exclude drafts and honour sort order. Media uploads stream to Cloudinary; deletes destroy upstream assets.

**Independent Test**: For each module — create draft → public endpoint excludes it → publish + reorder → public returns it in new order → delete record with media → upstream Cloudinary asset is destroyed.

### Tests for User Story 6 ⚠️

- [X] T073 [P] [US6] Contract test `backend/tests/contract/upload.test.js` — `POST /api/upload?type=image` returns `{ url, publicId }`; `?type=video` additionally returns `thumbnailUrl`; rejected mime returns 400; missing token returns 401 (FR-026/027/028)
- [X] T074 [P] [US6] Contract test `backend/tests/contract/case-studies.public.test.js` — drafts excluded, sort_order honoured (FR-006/017)
- [X] T075 [P] [US6] Contract test `backend/tests/contract/case-studies.crud.test.js` — admin create/update/reorder/delete + slug uniqueness 409 (FR-019)
- [X] T076 [P] [US6] Integration test `backend/tests/integration/case-study.delete-cleanup.test.js` — DELETE invokes `cloudinary.uploader.destroy(cover_public_id)` once; DB row removed even when destroy rejects (FR-018, edge case)
- [X] T077 [P] [US6] Contract test `backend/tests/contract/testimonials.public.test.js` + `testimonials.crud.test.js` — drafts excluded, sort_order honoured, photo+video pair validators reject mismatched payloads
- [X] T078 [P] [US6] Integration test `backend/tests/integration/testimonial.delete-cleanup.test.js` — DELETE destroys both `photo_public_id` and `video_public_id` on Cloudinary
- [X] T079 [P] [US6] Contract test `backend/tests/contract/logos.public.test.js` + `logos.crud.test.js` — split by `client`/`partner`, sort_order honoured; cleanup skipped for logos with no `public_id`
- [X] T080 [P] [US6] Contract test `backend/tests/contract/faq.public.test.js` + `faq.crud.test.js` — disabled items excluded; bilingual fields required (Principle V)

### Implementation for User Story 6

- [X] T081 [US6] Create `backend/src/routes/upload.js` with `POST /api/upload` behind `requireAuth` — uses Multer `memoryStorage` + `multer-storage-cloudinary` adapter keyed by `?type=image|video|logo`; returns `{ url, publicId, thumbnailUrl? }`; restricts mimetypes per type (R5, FR-026/027/028)
- [X] T082 [US6] Create `backend/src/routes/caseStudies.js` — `GET /api/case-studies` (public, published only, sort_order), `GET /api/case-studies/:slug` (public), `GET /api/case-studies/admin` + `POST` + `PUT /:id` + `PATCH /:id/order` + `DELETE /:id` (auth); DELETE calls `cloudinary.uploader.destroy(cover_public_id)` then `row.destroy()` (FR-018)
- [X] T083 [US6] Create `backend/src/routes/testimonials.js` — same shape as case studies; DELETE destroys both photo and video public_ids (FR-018)
- [X] T084 [US6] Create `backend/src/routes/logos.js` — public list split by type, admin CRUD; DELETE destroys `public_id` only when set
- [X] T085 [US6] Create `backend/src/routes/faq.js` — public returns enabled-only; admin CRUD; both `_en` and `_ar` required on create/update (Principle V; FR-016/017)
- [X] T086 [US6] Register all five routers in `backend/src/app.js`

**Checkpoint**: Public site can be wired against the API for all content modules. Tests T073–T080 pass.

---

## Phase 9: User Story 7 — Admin Edits Translations Without a Redeploy (Priority: P3)

**Goal**: Per-language GET; admin PUT deep-merges into the existing key tree (never wholesale replace).

**Independent Test**: PUT `{ keys: { "nav.home": "Home2" } }` against `lang=en` → GET returns Home2 AND every other previously-seeded key.

### Tests for User Story 7 ⚠️

- [X] T087 [P] [US7] Unit test `backend/tests/unit/translations.deepMerge.test.js` — verify `lodash.merge` semantics on a representative i18next tree (R11)
- [X] T088 [P] [US7] Contract test `backend/tests/contract/translations.read.test.js` — `GET /api/translations/en` returns `{ lang, keys }`; unknown lang → 404
- [X] T089 [P] [US7] Contract test `backend/tests/contract/translations.write.test.js` — partial PUT merges, doesn't drop existing keys (FR-025); 401 without token

### Implementation for User Story 7

- [X] T090 [US7] Create `backend/src/services/translations.js` exporting `mergeTranslations(lang, partial)` that calls `lodash.merge` on the existing `keys_json` and saves
- [X] T091 [US7] Create `backend/src/routes/translations.js` — `GET /api/translations/:lang` (public), `PUT /api/translations/:lang` (auth, deep-merge), `POST /api/translations/seed` (auth, one-shot — guarded by env flag `ALLOW_TRANSLATION_SEED=true`)
- [X] T092 [US7] Register `routes/translations.js` in `app.js`

**Checkpoint**: Copy edits go live without a deploy. Tests T087–T089 pass.

---

## Phase 10: User Story 8 — Admin Configures and Tests Email Delivery (Priority: P3)

**Goal**: Admin reads SMTP config (password masked), saves new credentials, and triggers a test send. The masked sentinel `••••••••` must never overwrite the stored password on save (FR-022).

**Independent Test**: GET shows `smtpPass: '••••••••'`. PUT with that exact sentinel value — stored password unchanged. PUT with a real new value — stored password overwritten. POST `/test` either succeeds or returns the underlying delivery error string.

### Tests for User Story 8 ⚠️

- [X] T093 [P] [US8] Contract test `backend/tests/contract/email-config.read.test.js` — GET returns masked password (FR-022); 401 without token
- [X] T094 [P] [US8] Contract test `backend/tests/contract/email-config.write.test.js` — PUT with `smtpPass: '••••••••'` does NOT overwrite stored value; PUT with real value overwrites (FR-022)
- [X] T095 [P] [US8] Contract test `backend/tests/contract/email-config.test-endpoint.test.js` — happy: returns `{ success: true }`; failure: returns `{ error: '...' }` carrying the underlying SMTP error (FR-023)

### Implementation for User Story 8

- [X] T096 [US8] Create `backend/src/routes/emailConfig.js` — `GET /api/email-config` (auth) masking `smtp_pass`; `PUT /api/email-config` (auth) stripping mask sentinel before upsert (R10); `POST /api/email-config/test` (auth) building a fresh transport from the stored row and sending a test email to `notify_email`
- [X] T097 [US8] Register `routes/emailConfig.js` in `app.js`

**Checkpoint**: All eight user stories independently testable and demoable.

---

## Phase 11: Polish & Cross-Cutting Concerns

- [X] T098 [P] Create `backend/src/scripts/seed.js` — idempotent fixture loader that reads `frontend/src/data/mockDashboard.js` plus `frontend/src/locales/en.json` / `ar.json` and upserts `site_config`, `email_config`, `faq_items`, `testimonials`, `case_studies`, `logos`, `translations` per `quickstart.md` §4c (FR-034)
- [X] T099 [P] Add startup health check in `server.js` that warns if either `en` or `ar` translation row is missing (Principle V; `data-model.md` Bilingual-First note)
- [X] T100 Run the OpenAPI parity check: every path in `specs/007-navara-backend/contracts/openapi.yaml` MUST have a matching route in `backend/src/routes/`. Document any drift inline in `openapi.yaml` and fix the route or the spec.
- [X] T101 [P] Add `.github/workflows/backend.yml` running on PRs that touch `backend/**`: install deps, `npm run lint`, `npm test`, `npm run check:secrets`, plus a parallel job that spins up MySQL 8 service container and runs `npm run migrate` (R15; `quickstart.md` §6)
- [X] T102 [P] Add `backend/README.md` linking to `specs/007-navara-backend/quickstart.md` for setup, deploy, and troubleshooting (per `quickstart.md` §10)
- [X] T103 Run `quickstart.md` §7 constitutional checks locally and confirm all four pass (no leaked secrets, no raw SQL, every admin route uses `requireAuth`, both translation rows present)
- [X] T104 Manual smoke run on a fresh local checkout following `quickstart.md` §2–§6 verbatim — confirms a new engineer can stand the backend up from zero in under 30 minutes

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)** → no dependencies, start immediately
- **Foundational (Phase 2)** → depends on Setup; **BLOCKS all user-story phases**
- **User Story phases (Phases 3–10)** → all depend on Phase 2; once Phase 2 is done, US1–US8 can run in parallel
- **Polish (Phase 11)** → depends on all user-story phases

### User Story Dependencies

- **US1 (Auth)** — independent, but every other admin-protected story USES the JWT it issues. The auth middleware itself lives in Phase 2 (T013), so US2–US8 can technically be built in parallel with US1; in practice you'll want US1 finished first to exercise admin routes end-to-end.
- **US2 (Lead capture)** — independent; no blockers beyond Phase 2.
- **US3 (Geo)** — reads `SiteConfig`. The singleton row is inserted by migration `006` in Phase 2, so US3 can ship before US5; US5 just lets the admin edit those values later.
- **US4 (Lead management)** — depends on the `Lead` model (Phase 2) and on US1 for the JWT. Does not depend on US2 (can list an empty inbox).
- **US5 (Site config)** — independent of US3 functionally; both touch the same model. Build whichever fits sprint capacity first.
- **US6 (Content modules + uploads)** — independent. Largest single phase; consider parallelising case-studies / testimonials / logos / faq across developers (each routes file is a separate task).
- **US7 (Translations)** — independent.
- **US8 (Email config)** — independent functionally, but the `services/email.js` factory it tunes is created in US2 (T047). If US8 starts before US2, stub the transport.

### Within Each User Story

- Tests are written first and confirmed failing before any implementation task in that phase begins.
- Models live in Phase 2 — no story creates new models.
- Services before routes; routes before registration in `app.js`.

### Parallel Opportunities

- **Phase 1**: T004–T008 are all `[P]`.
- **Phase 2**: Models T017–T024 in parallel; migrations T026–T033 in parallel; test helpers T035–T036 in parallel.
- **All US phases after Phase 2**: every test task in a phase is `[P]`; the route/service tasks within a phase are typically sequential because they share a single routes file (e.g., `routes/leads.js` accumulates handlers across US2 → US4).
- **Across phases**: US1, US2, US3, US5, US6, US7, US8 can run in parallel by separate developers. US4 is best after US1 + US2 land.

---

## Parallel Example: Phase 2 (Foundational)

```bash
# After T009–T016 (app bootstrap) lands, kick off the model+migration sweep in parallel:
Task: "Add backend/src/models/Lead.js"            # T017
Task: "Add backend/src/models/CaseStudy.js"       # T018
Task: "Add backend/src/models/Testimonial.js"     # T019
Task: "Add backend/src/models/Logo.js"            # T020
Task: "Add backend/src/models/FaqItem.js"         # T021
Task: "Add backend/src/models/SiteConfig.js"      # T022
Task: "Add backend/src/models/EmailConfig.js"     # T023
Task: "Add backend/src/models/Translation.js"     # T024

Task: "Write migration 001-create-leads.js"        # T026
Task: "Write migration 002-create-case-studies.js" # T027
Task: "Write migration 003-create-testimonials.js" # T028
Task: "Write migration 004-create-logos.js"        # T029
Task: "Write migration 005-create-faq-items.js"    # T030
Task: "Write migration 006-create-site-config.js"  # T031
Task: "Write migration 007-create-email-config.js" # T032
Task: "Write migration 008-create-translations.js" # T033
```

## Parallel Example: User Story 6 Tests

```bash
# All 8 test files in US6 are independent — write them in parallel before any T081–T086:
Task: "Contract test backend/tests/contract/upload.test.js"               # T073
Task: "Contract test backend/tests/contract/case-studies.public.test.js"  # T074
Task: "Contract test backend/tests/contract/case-studies.crud.test.js"    # T075
Task: "Integration backend/tests/integration/case-study.delete-cleanup.test.js" # T076
Task: "Contract test backend/tests/contract/testimonials.*.test.js"       # T077
Task: "Integration backend/tests/integration/testimonial.delete-cleanup.test.js" # T078
Task: "Contract test backend/tests/contract/logos.*.test.js"              # T079
Task: "Contract test backend/tests/contract/faq.*.test.js"                # T080
```

---

## Implementation Strategy

### MVP First (US1 + US2)

1. Phase 1 (Setup) → Phase 2 (Foundational, all 28 tasks).
2. Phase 3 (US1 — login) → admin can authenticate.
3. Phase 4 (US2 — lead capture) → public site can submit and admin gets emails.
4. **STOP. Demo.** This alone replaces the most commercially-critical part of `mockDashboard.js`.

### Incremental Delivery

- Add **US3 (geo)** → public site shows correct market details.
- Add **US4 (lead management)** → admin works the inbox.
- Add **US5 (site config)** → admin edits per-market details live.
- Add **US6 (content modules + uploads)** → public site fully decoupled from `mockDashboard.js`.
- Add **US7 (translations)** + **US8 (email config)** → ops self-serve.
- Run **Phase 11** polish + manual quickstart smoke before flipping the frontend over to the live API.

### Parallel Team Strategy

Once Phase 2 is in:

- Dev A → US1 + US4 (auth and lead management — both touch JWT).
- Dev B → US2 + US3 + US8 (everything email- and geo-shaped).
- Dev C → US5 + US6 (site config + the largest content surface).
- Dev D → US7 + Phase 11 (translations + CI + seed + docs).

---

## Notes

- `[P]` tasks = different files, no incomplete-task dependencies — safe in parallel.
- Each test file is the unit of `[P]` parallelism; multiple endpoints inside the same routes file remain sequential.
- The auth middleware (T013) and the rate-limit pattern (T041, T049) are reused — keep them as single source-of-truth modules and import.
- Cloudinary asset cleanup is intentionally route-handler code, not Sequelize hooks (`data-model.md` cross-cutting note) — do not "improve" it into a hook later.
- Stop at any checkpoint and the codebase still ships a coherent slice.
