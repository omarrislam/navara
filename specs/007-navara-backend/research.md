# Phase 0 Research: Navara Backend API

**Feature**: 007-navara-backend
**Date**: 2026-04-30
**Inputs**: [spec.md](./spec.md), [plan.md](./plan.md), Constitution v2.0.0

This document resolves the unknowns flagged in `plan.md` Technical Context and records the best-practice choices that drive Phase 1 design.

---

## R1. Test framework (resolves NEEDS CLARIFICATION)

**Decision**: Jest + Supertest. Sequelize configured for `dialect: 'sqlite', storage: ':memory:'` in test env; production uses MySQL 8 via mysql2.

**Rationale**:
- Jest is the de-facto Node test runner, ships its own mocking and assertion APIs, and integrates with `@types`-free JS projects without ceremony.
- Supertest wraps an Express app and lets us assert HTTP responses without binding to a port. Standard pairing.
- SQLite-in-memory cuts test setup time by ~50× vs spinning up a real MySQL container per test run. Sequelize abstracts both dialects, so 95% of model code is dialect-agnostic. The 5% that isn't (MySQL `JSON` columns, `ENUM`s, `ON UPDATE CURRENT_TIMESTAMP`) is verified separately by running migrations against a real MySQL in CI before merge.
- The Constitution v2.0.0 Development Workflow requires "≥1 happy-path + ≥1 failure-mode integration test per endpoint" — Jest+Supertest gives us a single fluent style for both.

**Alternatives considered**:
- **Vitest**: faster, ESM-native, but adds a tool the frontend doesn't use. Jest is fine for backend here.
- **Mocha + Chai + Sinon**: more flexible but more boilerplate. No advantage for this scope.
- **Real-MySQL-per-test**: highest fidelity, but each test run pays 5–15 s of container startup. Reserved for CI smoke tests post-migration.

---

## R2. Sequelize migration & model layout

**Decision**: Use Sequelize CLI v6 with migration files under `backend/src/migrations/` and model files under `backend/src/models/`. `.sequelizerc` overrides default paths. Models registered automatically by `models/index.js` using `fs.readdirSync` + `Sequelize.import` pattern.

**Rationale**:
- Sequelize CLI is the Sequelize team's first-party tool. Migration files are timestamped/ordered (`001-create-leads.js`, …, `008-create-translations.js`) and run sequentially via `npx sequelize-cli db:migrate`.
- `models/index.js` auto-loader avoids wiring 8 imports manually; new models drop in without code edits.
- Constitution V2.0.0 Development Workflow requires migrations to run in CI on a fresh DB before merge — Sequelize CLI provides the deterministic ordering this requires.

**Alternatives considered**:
- **Umzug** (lower-level migration runner Sequelize CLI uses internally): more flexibility, more code. Not needed.
- **Knex.js**: cleaner query builder than Sequelize but no model layer. Sequelize chosen because the spec explicitly names it (spec §2 Tech Stack).
- **Raw SQL files + custom runner**: violates Principle IV.b (no raw SQL concat). Rejected.

---

## R3. JWT auth + admin password storage

**Decision**: bcrypt (cost factor 12) for the admin password hash, stored in `ADMIN_PASSWORD_HASH` env var. JWT signed with HS256 using a 64-char random `JWT_SECRET`. Token expiry 7 days. No refresh token; admin re-logs in.

**Rationale**:
- Single admin → no user table → password hash in env is acceptable and reduces attack surface (no DB row to leak).
- bcrypt cost 12 is the modern default (~250 ms on commodity hardware) — slow enough to deter brute force, fast enough not to gate login UX.
- HS256 + secret is correct for single-issuer single-verifier (the same Express app). RS256 adds key management complexity with no benefit at this scope.
- 7-day expiry matches typical admin session lifetimes; the absence of refresh tokens keeps the surface tiny and meets Principle IV.d (single admin only).

**Alternatives considered**:
- **argon2id**: stronger than bcrypt but adds a native dep that's brittle on shared hosting. bcrypt is good enough here.
- **Sessions (express-session + Redis)**: requires Redis, which Hostinger Business doesn't provide as managed. Stateless JWT avoids the dep.
- **Refresh tokens**: useful for SPAs with strict short-lived access tokens, but for a single admin with 7-day tokens, the complexity isn't worth it.

---

## R4. Login rate limiting

**Decision**: `express-rate-limit` with a memory store, scoped to `POST /api/auth/login` only. Window 60 s, max 5 attempts per IP.

**Rationale**:
- FR-004 mandates 5 req/min per IP. `express-rate-limit` is the standard middleware and ships with sensible defaults.
- Memory store is fine for single-process Hostinger deployment. PM2 cluster mode would require a shared store (e.g., Redis) — flagged as a future-state concern; document in deployment notes.
- Scoping to login only prevents legitimate admin work from getting throttled.

**Alternatives considered**:
- **rate-limiter-flexible**: more powerful (sliding window, token bucket) but heavier API. Overkill.
- **Cloudflare/edge rate limiting**: would require a CDN we don't have; deferred.

---

## R5. Cloudinary upload streaming

**Decision**: Multer (`memoryStorage`) + `multer-storage-cloudinary` adapter. Files stream from request → memory buffer → Cloudinary in one pass; no temp disk write. Folder per type (`navara/images`, `navara/videos`, `navara/logos`). Upload preset disabled — credentials are server-side only.

**Rationale**:
- `multer-storage-cloudinary` uses Cloudinary's `upload_stream` under the hood — true streaming, no `/tmp` files. Satisfies Principle IV.b ("uploads MUST stream to Cloudinary, no local disk").
- `memoryStorage` avoids disk writes on the request side, too.
- Per-type folders simplify Cloudinary console management and enable per-folder cleanup if needed.
- Cloudinary auto-generates a JPEG thumbnail for video uploads (URL = video URL with `.mp4` swapped for `.jpg` after `f_auto`/`q_auto` transforms). No extra API call required.

**Alternatives considered**:
- **Direct browser-to-Cloudinary uploads with signed presets**: faster (skips backend), but exposes upload preset to the client and complicates JWT auth on the upload action. Rejected — backend-mediated upload is simpler and keeps Principle IV.a clean.
- **AWS S3**: more flexible but no free tier comparable to Cloudinary's 25 GB. Spec explicitly chose Cloudinary.
- **Local disk + later sync**: violates Principle IV.b. Rejected.

---

## R6. Nodemailer SMTP from DB with env fallback

**Decision**: A `services/email.js` factory with a per-request transport. On each send: query `email_config` row 1; if present and valid, build `nodemailer.createTransport({ host, port, secure, auth: { user, pass } })`; if missing or DB unreachable, fall back to `SMTP_*` env vars. No transport pooling for v1 (low volume).

**Rationale**:
- FR-022/FR-023 require dashboard-editable SMTP. The DB-first / env-fallback pattern matches the spec's "bootstrap defaults" comment in §4.
- Per-request transport creation is wasteful at high volume but trivial at ≤100 leads/month. Avoids a stale-credentials problem when the admin updates SMTP settings — no process restart required.
- `service/email.js` exposes a single `sendLeadNotification(lead)` function; route handlers don't touch SMTP details.

**Alternatives considered**:
- **Pool transport at startup, invalidate on config change**: adds a pub/sub or polling layer for what is effectively a once-per-month problem. Premature.
- **SES / Postmark / Resend**: cleaner, but adds vendor cost and a third-party dep. Spec deliberately chose configurable SMTP for vendor neutrality.

---

## R7. Email failure isolation from lead capture

**Decision**: `POST /api/leads` saves the lead inside a Sequelize transaction, commits, then `await sendLeadNotification(lead).catch(err => logger.error(...))`. The HTTP response is `201 { success: true, id }` regardless of email outcome.

**Rationale**:
- FR-010 + Acceptance Scenario 3 of US2 explicitly require email failure to never block lead capture or surface to the visitor.
- Sequencing (commit → send → log on error) ensures the lead is durable before any external call is attempted, eliminating partial-state windows.
- Awaiting (instead of fire-and-forget) keeps the response within SC-002's 5-second budget while still guaranteeing the email attempt completes (or its failure is logged) before the request ends. Fire-and-forget would risk losing logs on process exit.

**Alternatives considered**:
- **Background job queue (BullMQ + Redis)**: gold standard for reliable async work, but Hostinger Business doesn't provide managed Redis. Overkill at ≤100 leads/month.
- **Fire-and-forget**: faster response but loses observability on failures. Rejected.

---

## R8. Geo lookup with fallback

**Decision**: Server-side fetch to `http://ip-api.com/json/{ip}?fields=countryCode` with a 1-second timeout. On any failure (timeout, non-2xx, malformed response, unknown country), return Egypt config. Cache the lookup result per IP in an in-memory LRU (`lru-cache`, max 1000 entries, 24-hour TTL) to avoid hammering the free tier (45 req/min limit).

**Rationale**:
- FR-029/FR-030 require fallback on failure. Explicit short timeout prevents the geo endpoint from holding an Express worker waiting on a slow third-party.
- LRU cache cuts upstream calls dramatically for repeat visitors (same IP within 24h) and absorbs traffic bursts.
- Trust proxy MUST be enabled (`app.set('trust proxy', 1)`) so `req.ip` returns the real visitor IP through Hostinger's reverse proxy, not the proxy's own IP. This is critical — without it, every request looks like the same IP and ip-api would return one (probably wrong) country for everyone.

**Alternatives considered**:
- **MaxMind GeoLite2 database (offline)**: zero external dependency, faster lookups, but requires a 70 MB DB file and periodic updates. More moving parts than the agency wants.
- **ipapi.co / ipinfo.io**: paid tiers above small volumes; spec explicitly chose ip-api.com (free, no key).
- **Client-side geo (Cloudflare headers, browser geolocation API)**: Cloudflare requires CF, browser geolocation requires user consent — both rejected.

---

## R9. CORS configuration

**Decision**: `cors` middleware configured with a function that reflects only `FRONTEND_ORIGIN` (and `http://localhost:5173` in development). Credentials disabled (no cookies — JWT in Authorization header only). Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS. Allowed headers: Content-Type, Authorization.

**Rationale**:
- Principle IV.e mandates whitelist (not wildcard). Reflecting the configured origin is the correct pattern.
- JWT in Authorization header (not cookies) means we don't need `credentials: true`, simplifying preflight.
- Explicit method/header allowlist is pedantic but small and keeps CORS errors interpretable in dev.

**Alternatives considered**:
- **Wildcard `*` for the public read endpoints**: simpler, but mixed-mode (some routes wildcard, some restricted) is confusing and brittle. One whitelist for everything.
- **Per-route CORS**: more flexible, more code. Not justified.

---

## R10. Singleton config write strategy

**Decision**: For `site_config` and `email_config`: use Sequelize `Model.upsert({ id: 1, ...payload }, { returning: true })` which translates to MySQL `INSERT ... ON DUPLICATE KEY UPDATE`. For partial updates, fetch first → merge → upsert.

**Rationale**:
- FR-021 requires partial updates to preserve unspecified fields. A blind upsert with `null` for missing fields would wipe them — so the fetch+merge step is required.
- `upsert` is atomic at the DB level, eliminating insert-if-missing races without a separate transaction.
- The Edge Cases section of spec accepts last-write-wins for the (rare) two-tab race — single admin makes optimistic concurrency unnecessary.

**Alternatives considered**:
- **PUT with full payload required (REST purist)**: simpler backend, worse UX (admin has to send unchanged fields too). Spec explicitly chose partial updates.
- **PATCH with JSON Patch (RFC 6902)**: overkill for ~20 fields.

---

## R11. JSON column for translations + services

**Decision**: MySQL 8 `JSON` column type (not `TEXT` or `LONGTEXT`). Sequelize `DataTypes.JSON` maps to MySQL JSON natively. Translation deep-merge done in JS (not via MySQL `JSON_MERGE_PATCH`), to keep merge logic testable and dialect-portable.

**Rationale**:
- MySQL 8 JSON is validated, indexable, and queryable. `LONGTEXT` would parse on every read in app code.
- JS-side merge keeps the test suite portable to SQLite (which lacks `JSON_MERGE_PATCH`).
- Lead `services` array is short (≤10 items) and never queried by individual element, so JSON is fine — no need to normalize into a join table.

**Alternatives considered**:
- **`services` as a join table** (`lead_services`): cleaner relationally but adds a model and migrations for zero current benefit.
- **`MERGE_PATCH` in SQL**: faster on huge trees, but the translation tree is small (≤200 keys) and the simplicity wins.

---

## R12. Logging & PII redaction

**Decision**: `pino` for structured JSON logs at INFO in production, DEBUG in dev. A custom serializer for `lead` objects that redacts `email`, `phone`, and `note` to `'[redacted]'` at default log levels. Errors still capture the lead `id` for correlation.

**Rationale**:
- Principle IV.b requires "no logging of secrets or full lead PII at default log levels."
- pino is the fastest logger in the Node ecosystem; structured JSON is tail-friendly and parseable for incident review.
- Redaction at the serializer layer means route handlers can `logger.info({ lead })` without thinking about PII — the serializer catches it.

**Alternatives considered**:
- **winston**: more flexible but slower and more API surface. pino is the modern default.
- **console.log**: violates the structured-logging principle and makes incident triage painful.

---

## R13. Lead spam mitigation

**Decision**: Three layers — (1) a hidden `website` honeypot field on the form; (2) server-side email format validation via a single regex from `validator.isEmail`; (3) per-IP rate limit of 10 lead submissions per hour using `express-rate-limit` (separate instance from the login limiter).

**Rationale**:
- FR-011 requires email format validation + honeypot. Honeypot catches naive bots; rate limit catches sustained abuse; email format catches malformed submissions early.
- 10/hour per IP is generous for legitimate users (a real visitor submits once) and tight enough to bound DB growth from a single source.
- `validator` is widely used and maintained; we don't need to roll our own regex.

**Alternatives considered**:
- **CAPTCHA (reCAPTCHA, hCaptcha)**: reduces conversion. Honeypot suffices at this volume.
- **Akismet**: needs an API key + per-call cost. Overkill.

---

## R14. Trust proxy + IP source

**Decision**: `app.set('trust proxy', 1)` — trust the first proxy hop (Hostinger's reverse proxy). This makes `req.ip`, `express-rate-limit`, and the geo lookup all read the real visitor IP from `X-Forwarded-For`.

**Rationale**:
- Without this, every visitor appears to share the proxy's IP. Geo would be wrong; rate limiting would throttle everyone together; logs would be useless.
- `1` (not `true`) limits trust to one hop — anyone can spoof `X-Forwarded-For` if you trust unbounded hops, which is a known footgun.
- Hostinger's docs confirm a single reverse proxy hop. If the deployment topology changes (e.g., Cloudflare added later), this number bumps to 2.

**Alternatives considered**:
- **`true`**: convenient but trusts arbitrary `X-Forwarded-For` values. Insecure.
- **Custom IP extraction**: reinvents the wheel. The Express built-in does the right thing once configured.

---

## R15. Frontend bundle safety (Principle IV.a verification path)

**Decision**: A pre-merge check (added to the existing `npm run lint` workflow as a separate script `npm run check:secrets`) that greps the built `frontend/dist/` for `JWT_SECRET`, `MYSQL_PASSWORD`, `SMTP_PASS`, `CLOUDINARY_API_SECRET` and fails the build on any match. The frontend may only consume `VITE_API_BASE_URL` (or similar `VITE_*`-prefixed values that Vite intentionally exposes).

**Rationale**:
- Principle IV.a is the most important boundary of the new constitution. Easy to violate by accident (e.g., wiring an .env into Vite). Easy to verify mechanically.
- Catching it pre-merge in CI is cheaper than catching it post-deploy in production logs.
- This is a frontend-side concern; tracked here because Phase 0 is the right place to record cross-cutting verifications.

**Alternatives considered**:
- **Trust manual review**: misses subtle leakages (e.g., a dependency that bundles env). Mechanical check wins.
- **gitleaks / trufflehog as a hook**: more powerful, more setup. The grep covers our specific risk surface; can be upgraded later.

---

## Open questions for implementation phase

None blocking. The following are flagged for the implementation team but not gating Phase 1:

1. **Cloudinary signed delivery URLs**: spec returns plain `secure_url`. If image hotlinking becomes a concern, switch to signed URLs with short TTLs. Defer.
2. **Migration rollback strategy**: Sequelize migrations have a `down` step. Tasks should ensure each migration's `down` reverses cleanly. Verify in CI.
3. **PM2 ecosystem config**: not in this spec; tracked under deployment runbook.

---

## Summary of decisions feeding Phase 1

| ID | Decision | Phase 1 artifact |
|---|---|---|
| R1 | Jest + Supertest + sqlite-in-memory | quickstart.md (test commands), tasks.md (test setup tasks) |
| R2 | Sequelize CLI v6, models auto-registered | data-model.md (Sequelize types), contracts/ |
| R3 | bcrypt(12) + JWT HS256 | contracts/openapi.yaml security scheme |
| R4 | express-rate-limit on /auth/login | contracts/openapi.yaml `429` responses |
| R5 | Multer memory + multer-storage-cloudinary | contracts/openapi.yaml `/upload` schema |
| R6 | DB-first SMTP, env fallback | contracts/openapi.yaml `/email-config` |
| R7 | Commit lead → await email → log error | contracts/openapi.yaml `/leads` POST |
| R8 | ip-api.com 1s timeout + LRU cache + Egypt fallback | contracts/openapi.yaml `/geo` |
| R9 | cors with single-origin whitelist | quickstart.md env wiring |
| R10 | upsert with fetch+merge for singletons | data-model.md SiteConfig/EmailConfig sections |
| R11 | MySQL JSON columns, JS-side merge | data-model.md JSON fields |
| R12 | pino + redacting lead serializer | quickstart.md log inspection |
| R13 | honeypot + validator + 10/h/IP limit | contracts/openapi.yaml `/leads` POST |
| R14 | `app.set('trust proxy', 1)` | quickstart.md app.js bootstrap |
| R15 | `npm run check:secrets` in CI | quickstart.md CI commands |
