# Navara

The integrated growth-marketing agency for Egypt and KSA — public marketing site,
admin dashboard, and full-stack lead capture with auto-booking via Cal.com.

> **Status**: production-ready. 48/48 backend tests passing, full dashboard ↔ public-site
> wiring, deployable to Hostinger Business shared hosting.

---

## What's in here

```
Navarav2/
├── frontend/                  # React 19 + Vite 8 + Tailwind v4 + Framer Motion
│   ├── src/pages/             #  Public site (Home, About, Services, Industries, HowWeWork, Contact)
│   ├── src/pages/dashboard/   #  Admin dashboard (Login, Overview, Leads, CaseStudies, Testimonials, Logos, FAQ, SiteConfig, Translations)
│   ├── src/contexts/          #  GeoContext, AuthContext
│   ├── src/components/ui/     #  Hero, ServicesCards, TestimonialsCarousel, FAQAccordion, …
│   ├── src/lib/api.js         #  Fetch wrapper with JWT + ApiError + upload progress
│   ├── src/hooks/useApi.js    #  React hook over the api client
│   ├── src/i18n.js            #  i18next, bundled JSON + live API overlay
│   └── src/locales/           #  en.json, ar.json (offline fallback)
│
├── backend/                   # Node 20 + Express 4 + Sequelize 6 + MySQL 8
│   ├── src/config/            #  Sequelize, Cloudinary, logger
│   ├── src/middleware/        #  JWT auth, error handler
│   ├── src/models/            #  8 Sequelize models (Lead, CaseStudy, Testimonial, Logo, FaqItem, SiteConfig, EmailConfig, Translation)
│   ├── src/migrations/        #  001 — 008 (creates tables, seeds singletons)
│   ├── src/routes/            #  11 route modules (~40 endpoints)
│   ├── src/services/          #  email, geo, calcom, translations, siteConfig
│   ├── src/scripts/seed.js    #  Idempotent fixture seeder from frontend mocks
│   └── tests/                 #  Jest + Supertest, sqlite-in-memory
│
├── specs/                     # Spec-Kit feature specifications
│   ├── 006-navara-homepage-v2 #  Homepage motion design
│   └── 007-navara-backend     #  This: Express + MySQL backend
│
├── DEPLOY.md                  # Step-by-step Hostinger deploy walkthrough
├── VERIFICATION.md            # Dashboard ↔ public-site verification matrix
└── scripts/check-secrets.js   # Pre-merge check: no server secrets in frontend/dist/
```

---

## Architecture at a glance

```
Visitor browser
      │
      ▼
Hostinger Business
  ├── public_html/           ←  Vite static build (frontend/dist)
  └── backend/server.js      ←  Express on PM2 (Node 20)
        │
        ├── MySQL 8                (singleton site_config + email_config; case_studies, testimonials, logos, faq_items, leads, translations)
        ├── Cloudinary             (images + videos, auto-thumbnails, CDN — only URLs persisted)
        ├── SMTP provider          (lead notification + booking confirmation emails)
        ├── ip-api.com (free)      (geo lookup, 1s timeout, Egypt fallback, LRU 24h cache)
        └── Cal.com v2 API         (slot availability + booking creation per market)
```

Single admin user, JWT (HS256) sessions with 7-day expiry. CORS whitelist single origin.
Trust-proxy=1 so `req.ip` reads the real visitor IP through Hostinger's reverse proxy.

---

## Local development

```bash
# Backend
cd backend
cp .env.example .env       # then fill in: MySQL, JWT_SECRET, ADMIN_PASSWORD_HASH, Cloudinary, SMTP, Cal.com
npm install --legacy-peer-deps
npx sequelize-cli db:migrate
node src/scripts/seed.js
npm run dev                # nodemon on :3001

# Frontend (separate terminal)
cd frontend
cp .env.example .env       # set VITE_API_BASE_URL=http://localhost:3001
npm install --legacy-peer-deps
npm run dev                # Vite on :5173
```

Open `http://localhost:5173` for the public site, `/dashboard/login` for the admin.

### Key scripts

| Frontend | Backend |
|---|---|
| `npm run dev` — Vite dev server | `npm run dev` — nodemon `server.js` |
| `npm run build` — production bundle into `dist/` | `npm test` — Jest contract + unit tests (sqlite-in-memory) |
| `npm run preview` — preview the prod build | `npm run migrate` / `npm run migrate:undo` |
|   | `npm run seed` — populate DB from frontend mocks |
|   | `npm run check:secrets` — verify no server secrets in `frontend/dist/` |

---

## Tech stack (TL;DR)

| Layer | Choice | Why |
|---|---|---|
| Frontend | React 19, Vite 8, Tailwind CSS v4 | Existing stack; Vite for fast dev + small prod bundles |
| State | React Context (Auth, Geo) + `useApi` hook | No Redux — site is read-heavy, mutations are localised |
| i18n | i18next + react-i18next | Bundled JSON for offline; live `/api/translations/:lang` overlay |
| Animation | Framer Motion 12 | `useReducedMotion` respected throughout |
| Backend | Express 4, Sequelize 6, mysql2 | Lightweight, Hostinger-compatible, no monorepo tooling |
| Auth | bcrypt(12) + JWT HS256 | Single-admin; no refresh token complexity |
| Storage | Cloudinary (free tier) | 25 GB, CDN, auto thumbnails for video |
| Email | Nodemailer | Provider-agnostic; SMTP creds stored in DB (editable from admin UI) |
| Geo | `ip-api.com` (free, no key) | LRU-cached 24 h, Egypt fallback on failure |
| Booking | Cal.com v2 API | Real availability via `/v2/slots`; bookings via `/v2/bookings` |
| Logging | pino | Structured JSON; lead serializer redacts email/phone/note at INFO |

---

## Constitutional gates (Principle IV — Frontend / Backend Separation)

| Gate | Verification |
|---|---|
| IV.a — No server secrets in client bundle | `cd backend && npm run check:secrets` |
| IV.b — No raw SQL | All access via Sequelize models |
| IV.c — Admin auth on every admin route | Every non-public router uses `requireAuth` |
| IV.d — No local-disk uploads | `multer-storage-cloudinary` streams memory → Cloudinary |
| IV.e — CORS whitelist | `FRONTEND_ORIGIN` env, single-origin only |
| V — Bilingual delivery | Both `en` and `ar` rows present after seed; startup health check |

Run `cd backend && npm test` to validate the contract behaviour for all 11 route modules.

---

## Where to look

| Topic | File |
|---|---|
| Deploy to Hostinger | [DEPLOY.md](./DEPLOY.md) |
| Post-deploy validation | [VERIFICATION.md](./VERIFICATION.md) |
| Backend feature spec | [specs/007-navara-backend/spec.md](./specs/007-navara-backend/spec.md) |
| Backend API contract (OpenAPI) | [specs/007-navara-backend/contracts/openapi.yaml](./specs/007-navara-backend/contracts/openapi.yaml) |
| Backend data model | [specs/007-navara-backend/data-model.md](./specs/007-navara-backend/data-model.md) |
| Local backend setup | [backend/README.md](./backend/README.md) and [specs/007-navara-backend/quickstart.md](./specs/007-navara-backend/quickstart.md) |
| Project conventions | [CLAUDE.md](./CLAUDE.md) |
| Constitution v2.0.0 | [.specify/memory/constitution.md](./.specify/memory/constitution.md) |

---

## Out of scope (v1)

- Multi-admin / role-based access
- Two-factor auth
- Analytics / reporting endpoints
- Webhook integrations beyond Cal.com
- Public case-studies grid (data flows through the API; no public component yet)
- Blog / news module
- Client portal
- Payments / invoicing

---

## License

Private. © Navara, 2026.
