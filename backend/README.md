# Navara Backend API

Node.js 20 / Express 4 / Sequelize 6 / MySQL 8 backend powering the Navara marketing site
and admin dashboard. Hosts on Hostinger Business.

For the full setup, deploy, and troubleshooting playbook see
[`specs/007-navara-backend/quickstart.md`](../specs/007-navara-backend/quickstart.md).

## Quick reference

```bash
# install
npm install --legacy-peer-deps

# run dev server
npm run dev

# migrations
npm run migrate          # run pending
npm run migrate:undo     # roll back the last one

# seed initial content from frontend mocks
npm run seed

# tests
npm test
```

## Layout

- `src/config/` — Sequelize, Cloudinary, logger, dotenv wiring
- `src/models/` — Sequelize models (auto-registered)
- `src/migrations/` — `001-create-leads.js` … `008-create-translations.js`
- `src/middleware/` — `auth.js` (JWT) and `errorHandler.js`
- `src/routes/` — public + admin REST surface (~40 endpoints)
- `src/services/` — `email.js`, `geo.js`, `translations.js`, `siteConfig.js`
- `src/scripts/seed.js` — idempotent fixture seeder
- `tests/` — Jest + Supertest, sqlite-in-memory dialect

## Constitution gates (Principle IV — Frontend / Backend Separation)

| Gate | Verification |
|---|---|
| IV.a — no client secrets | `npm run check:secrets` greps `frontend/dist/` for server-only env names |
| IV.b — no raw SQL | All access via Sequelize models — confirm with `grep -rE "sequelize\.query\(\`" src/` |
| IV.c — admin auth on every admin route | Every non-public router uses `requireAuth` middleware |
| IV.d — no local-disk uploads | `multer-storage-cloudinary` streams memory → Cloudinary |
| IV.e — CORS whitelist | `FRONTEND_ORIGIN` env, single-origin only |
| V   — bilingual delivery | `translations` table holds both `en` and `ar` rows; startup health check |
