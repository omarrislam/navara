# Quickstart: Navara Backend API

**Feature**: 007-navara-backend
**Audience**: Engineer running the backend locally for the first time, or deploying to Hostinger.

This guide is the shortest path from a clean clone to a running, tested, deployable backend. For architectural rationale see [research.md](./research.md); for schemas see [data-model.md](./data-model.md); for the wire contract see [contracts/openapi.yaml](./contracts/openapi.yaml).

---

## 1. Prerequisites

| Tool | Version | Why |
|---|---|---|
| Node.js | 20.x LTS | Backend runtime (matches Hostinger) |
| npm | 10.x | Bundled with Node 20 |
| MySQL | 8.x | Local dev DB (Hostinger uses 8) |
| git | any | Already required for the repo |

A free Cloudinary account (cloud name + API key + API secret).
SMTP credentials for testing notifications — Hostinger email, Gmail with app password, Brevo, or any SMTP provider.

---

## 2. Initial setup (first time only)

```bash
# from repo root
mkdir backend && cd backend
npm init -y
npm install --legacy-peer-deps express sequelize mysql2 jsonwebtoken bcrypt nodemailer cloudinary multer multer-storage-cloudinary cors dotenv express-rate-limit lru-cache pino pino-pretty validator lodash.merge
npm install --legacy-peer-deps --save-dev jest supertest sequelize-cli sqlite3 nodemon eslint

# NOTE: --legacy-peer-deps is required because multer-storage-cloudinary@4
# declares a cloudinary@^1 peer dep but works fine with cloudinary@2.

# create the directory structure (matches plan.md Project Structure)
mkdir -p src/{config,middleware,models,migrations,routes,services,scripts} tests/{contract,integration,unit}
```

Create `.sequelizerc` at `backend/.sequelizerc`:

```js
const path = require('path');
module.exports = {
  config: path.resolve('src/config', 'sequelize.js'),
  'models-path': path.resolve('src', 'models'),
  'seeders-path': path.resolve('src', 'seeders'),
  'migrations-path': path.resolve('src', 'migrations'),
};
```

Create `.gitignore`:

```
node_modules/
.env
.env.local
coverage/
*.log
```

---

## 3. Environment

Copy the template and fill it in:

```bash
cp .env.example .env
```

`.env.example` (committed):

```env
# ── Server ────────────────────────────────────────
PORT=3001
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173

# ── Database (Hostinger hPanel → MySQL Databases) ─
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=
MYSQL_PASSWORD=
MYSQL_DATABASE=navara

# ── Auth ──────────────────────────────────────────
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=         # generate with: node -e "console.log(require('bcrypt').hashSync('your-password', 12))"
JWT_SECRET=                  # generate with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_EXPIRES_IN=7d

# ── Cloudinary ────────────────────────────────────
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# ── Email (bootstrap defaults — DB overrides once seeded) ─
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=hello@navara.com
SMTP_PASS=
NOTIFY_EMAIL=omarelsady@navara.com
```

> **Constitution IV.a**: none of these env vars are exposed to the frontend bundle. The only frontend-side env var permitted is `VITE_API_BASE_URL` (lives in `frontend/.env`).

Generate the two secrets:

```bash
node -e "console.log(require('bcrypt').hashSync('REPLACE-WITH-REAL-PASSWORD', 12))" >> .env  # paste into ADMIN_PASSWORD_HASH
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"                       # paste into JWT_SECRET
```

---

## 4. Database

### 4a. Create the database

Local dev:

```bash
mysql -u root -p -e "CREATE DATABASE navara CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
mysql -u root -p -e "CREATE USER 'navara'@'localhost' IDENTIFIED BY 'navara-local-dev'; GRANT ALL ON navara.* TO 'navara'@'localhost';"
```

Update `.env` `MYSQL_USER=navara`, `MYSQL_PASSWORD=navara-local-dev`.

Hostinger production: use hPanel → Databases → MySQL Databases → Create. Note the host, DB name, user, password — paste into the production `.env`.

### 4b. Run migrations

```bash
npx sequelize-cli db:migrate
```

Expect 8 migrations to run (`001-create-leads.js` through `008-create-translations.js`). Two of them (`006-create-site-config.js` and `007-create-email-config.js`) also insert the singleton row id=1 with default values.

### 4c. Seed initial content

```bash
node src/scripts/seed.js
```

The seed script reads `frontend/src/data/mockDashboard.js` plus `frontend/src/locales/en.json` and `frontend/src/locales/ar.json` and populates:
- `site_config` (id=1) with values from current `SITE_CONFIG`
- `faq_items` from `FAQ_ITEMS`
- `testimonials` from `TESTIMONIALS` (media columns NULL — to be uploaded)
- `case_studies` from `CASE_STUDIES`
- `logos` from `LOGOS`
- `translations` rows (lang=en, lang=ar) — Principle V requires both
- `email_config` (id=1) with env var values as defaults

**Idempotent**: re-running the seed updates existing rows rather than duplicating.

---

## 5. Run

Add to `backend/package.json` scripts:

```json
{
  "scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:integration": "jest tests/integration",
    "lint": "eslint src/ tests/",
    "migrate": "sequelize-cli db:migrate",
    "migrate:undo": "sequelize-cli db:migrate:undo",
    "seed": "node src/scripts/seed.js",
    "check:secrets": "node ../scripts/check-secrets.js"
  }
}
```

Start the dev server:

```bash
npm run dev
```

You should see:

```
[INFO] Connected to MySQL at localhost:3306/navara
[INFO] Listening on http://localhost:3001
```

Smoke-test:

```bash
curl http://localhost:3001/api/site-config
curl http://localhost:3001/api/faq
curl http://localhost:3001/api/translations/en | head -c 200
curl http://localhost:3001/api/geo
```

All four return JSON.

Login smoke-test:

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"REPLACE-WITH-REAL-PASSWORD"}'
# → { "token": "eyJ...", "expiresIn": "7d" }

curl http://localhost:3001/api/leads \
  -H "Authorization: Bearer <paste-token-here>"
# → { "leads": [], "total": 0, "page": 1, "pages": 0 }
```

---

## 6. Test

```bash
npm test                 # run all tests
npm run test:watch       # interactive watch mode
npm run test:integration # integration tests only
```

Test layout:

| Folder | What lives there |
|---|---|
| `tests/unit/` | Pure functions — geo mapper, email config resolver, deep-merge helpers. |
| `tests/contract/` | Per-endpoint request/response shape tests. Uses Supertest against the Express app instance with sqlite-in-memory DB. |
| `tests/integration/` | Multi-route flows: login → create case study → list → reorder → delete. Same sqlite-in-memory DB, reset between describe blocks. |

Per Constitution v2.0.0 Development Workflow, every endpoint MUST have at least one happy-path test and one failure-mode test (e.g., 401 on missing token, 400 on bad payload).

CI workflow (in `.github/workflows/backend.yml` once added) runs:

```bash
npm run lint
npm test
npm run check:secrets   # IV.a verification (R15)
# plus a separate job that spins up MySQL 8 and runs `npm run migrate`
# to catch dialect drift between sqlite tests and MySQL production
```

---

## 7. Verify the constitutional gates locally

Before opening a PR, run the same checks CI runs:

```bash
# IV.a — no server secrets in client bundle
cd ../frontend && npm run build
cd ../backend && npm run check:secrets
# → should print "OK: no leaked secrets in frontend/dist/"

# IV.b — no raw SQL strings
grep -rE 'sequelize\.query\(`|\bquery\(`' src/  # should return nothing

# IV.c — every admin route uses the auth middleware
grep -rL 'requireAuth' src/routes/*.js   # should ONLY list public routes (geo.js, leads.js for POST, etc.)

# V — both translation languages exist
mysql -u navara -p navara -e "SELECT lang FROM translations;"
# → should return both 'en' and 'ar'
```

---

## 8. Deploy to Hostinger

### 8a. First-time deploy

1. **Create the Node app**: hPanel → Advanced → Node.js → Create Application. Point startup file to `backend/server.js`. Choose Node 20.
2. **Set env vars**: hPanel → Node.js → Environment Variables. Paste the production `.env` values. **Do not** commit production `.env` to git.
3. **Create MySQL DB**: hPanel → Databases → MySQL Databases → Create. Note credentials, paste into env.
4. **Upload code**: via Git deployment in hPanel (recommended) or SFTP.
5. **Install dependencies**: open hPanel terminal → `cd backend && npm ci --omit=dev`.
6. **Run migrations**: `npx sequelize-cli db:migrate`.
7. **Seed initial data**: `node src/scripts/seed.js`.
8. **Start with PM2**: hPanel Node.js manager auto-starts; or `pm2 start server.js --name navara-api`.
9. **Verify reverse proxy**: confirm `app.set('trust proxy', 1)` is in place — without it, geo and rate limiting break (R14).

### 8b. Subsequent deploys

```bash
# from local
git push origin 007-navara-backend   # then merge to main; Hostinger Git deploy pulls main

# on Hostinger terminal
cd backend
npm ci --omit=dev
npx sequelize-cli db:migrate     # idempotent; runs only new migrations
pm2 restart navara-api
```

### 8c. Production smoke check

```bash
curl https://navara.com/api/geo
curl https://navara.com/api/site-config | head -c 200
curl https://navara.com/api/faq | head -c 200
```

All three should return JSON. If any return 502/504, check `pm2 logs navara-api`.

---

## 9. Common operations

| Task | Command |
|---|---|
| Create a new migration | `npx sequelize-cli migration:generate --name add-thing-to-thing` |
| Roll back the last migration | `npm run migrate:undo` |
| Drop and recreate the dev DB | `mysql -u root -p -e "DROP DATABASE navara; CREATE DATABASE navara CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" && npm run migrate && npm run seed` |
| Generate a new admin password hash | `node -e "console.log(require('bcrypt').hashSync('NEW-PASSWORD', 12))"` |
| Rotate JWT secret | regenerate `JWT_SECRET`; restart server (all existing tokens become invalid — admin re-logs in) |
| Test SMTP without sending a real lead | `curl -X POST http://localhost:3001/api/email-config/test -H "Authorization: Bearer <token>"` |

---

## 10. Where to look when things break

| Symptom | First thing to check |
|---|---|
| Login returns 429 | Login rate limit (5/min/IP). Wait or reset by restarting the server in dev. |
| Login returns 401 | `ADMIN_PASSWORD_HASH` doesn't match the password you typed. Regenerate the hash. |
| Geo returns Egypt for a Saudi visitor | Either ip-api.com is down (fallback engaged — check logs), or `trust proxy` is off and you're seeing the proxy IP (R14). |
| Lead saved but no email | `email_config` row is missing `smtp_pass` AND env `SMTP_PASS` is blank. Check both. |
| Upload returns 401 | Missing/expired JWT. Re-login. |
| Upload returns 413 | File exceeds Multer limit. Default is no limit; if added, raise `limits.fileSize`. |
| `enum value out of range` from MySQL | Sending a string that's not in the ENUM. Check the model's `DataTypes.ENUM(...)` definition. |
| Frontend gets CORS error | `FRONTEND_ORIGIN` env var doesn't match the actual frontend origin. Update and restart. |
| Translation update wiped existing keys | The PUT handler is doing a full replace instead of deep merge. Check `services/translations.js` — must use `lodash.merge`, not `Object.assign`. |
| Constitution check failed in CI | Run the manual checks in §7 above; the failing one tells you which principle was violated. |

---

## 11. What's NOT covered here

- Frontend integration (login page, GeoContext, useApi hook, i18next-http-backend wiring) — tracked separately, see spec §11–§12.
- Full PM2 ecosystem config — defer to a deployment runbook once first deploy is done.
- Cloudinary signed delivery URLs (anti-hotlinking) — open question per research.md, not blocking.
- Migration rollback automation in CI — open question per research.md.
