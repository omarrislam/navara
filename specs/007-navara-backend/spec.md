# Feature Specification: Navara Backend API

**Feature Branch**: `007-navara-backend`
**Created**: 2026-04-30
**Status**: Draft
**Input**: User description: "Replace the static `mockDashboard.js` with a real REST API backed by MySQL. Power the admin dashboard CRUD, public marketing site reads, contact form lead capture with email alerts, and IP-based geo detection (Egypt vs. KSA). Cal.com handles booking emails autonomously — out of scope here."

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Admin Logs Into the Dashboard (Priority: P1)

A single agency admin needs a private way to authenticate into `/dashboard` so that all subsequent management actions (leads, content, config) are gated behind a credential check.

**Why this priority**: Authentication is the gate for every other admin-facing capability in this feature. Without a working login, the admin cannot manage leads, content, or configuration — nothing else is reachable.

**Independent Test**: Visit `/dashboard/login` with no token, submit valid credentials, confirm a token is stored and the dashboard loads. Re-visit with an expired/invalid token, confirm a redirect back to login. Delivers a complete, demonstrable auth slice.

**Acceptance Scenarios**:

1. **Given** the admin navigates to `/dashboard/login`, **When** they enter correct credentials and submit, **Then** an auth token is stored client-side and they land on `/dashboard`.
2. **Given** the admin enters wrong credentials, **When** they submit, **Then** an inline "Invalid credentials" error appears and no token is stored.
3. **Given** the stored token has expired, **When** the admin visits any `/dashboard/*` route, **Then** they are redirected to `/dashboard/login`.

---

### User Story 2 — Visitor Submits the Contact Form and Lead Is Captured (Priority: P1)

A prospective client fills the public contact form. The submission must be persisted reliably and the agency owner must be notified by email so a lead is never lost.

**Why this priority**: Lead capture is the primary commercial outcome of the public site. A missed or silently-failed submission directly costs revenue.

**Independent Test**: Submit the public contact form end-to-end, confirm the lead appears in storage with status `new` and a submission timestamp, and confirm a notification email is delivered to the configured admin address. Demonstrates the full visitor → backend → admin notification path.

**Acceptance Scenarios**:

1. **Given** a visitor completes and submits the contact form, **When** the request is received, **Then** the lead is persisted with `status = 'new'` and a submission timestamp set to the current time.
2. **Given** a lead is persisted, **When** the notification pipeline runs, **Then** an email is sent to the configured admin notification address within 5 seconds, summarizing all submitted fields.
3. **Given** the email pipeline fails for any reason, **When** the visitor submits, **Then** the lead is still persisted and the visitor still receives a successful confirmation — email failure must never block lead capture or surface to the visitor.

---

### User Story 3 — Visitor Sees Geo-Appropriate Contact Details (Priority: P2)

The agency operates in two markets (Egypt and KSA) with different phone numbers, WhatsApp lines, office addresses, working hours, and booking links. Visitors should see the right market's details automatically based on their location.

**Why this priority**: A visitor in Riyadh seeing an Egyptian phone number reduces conversion and credibility. This depends on US1 (admin must first be able to enter per-market config) but delivers visitor-facing value independently from lead capture.

**Independent Test**: Simulate a visitor with an Egyptian IP — confirm the displayed phone, WhatsApp, office, and booking link match the Egypt configuration. Repeat with a Saudi IP and confirm the KSA configuration is displayed. Repeat with an unknown IP and confirm Egypt is used as the fallback.

**Acceptance Scenarios**:

1. **Given** a visitor from Egypt loads the site, **When** the geo lookup resolves, **Then** the floating contacts and footer display the Egypt phone, WhatsApp, office, hours, and booking link.
2. **Given** a visitor from KSA loads the site, **When** the geo lookup resolves, **Then** the same surfaces display the KSA market's details instead.
3. **Given** the geo lookup fails or returns an unknown country, **When** the visitor loads the site, **Then** the Egypt configuration is used as the default fallback and the page renders normally.

---

### User Story 4 — Admin Manages Incoming Leads (Priority: P2)

After leads are captured, the admin needs to review them, mark progress (new → reviewed → contacted → closed), and delete spam.

**Why this priority**: Without lead management, the inbox grows unbounded and the admin cannot track which leads have been worked. Depends on US1 (auth) and US2 (lead capture).

**Independent Test**: With the lead store seeded, log in as admin, view the leads list sorted newest-first, open a lead (verifying its read timestamp is set), update its status to "contacted" and confirm the change persists, then delete a lead and confirm it disappears from the list.

**Acceptance Scenarios**:

1. **Given** the admin opens `/dashboard/leads`, **When** the page loads, **Then** all leads are listed sorted by newest first with name, company, market, status, and submission date visible.
2. **Given** the admin opens a single lead for the first time, **When** the detail view renders, **Then** all fields display and a "read" timestamp is recorded against that lead.
3. **Given** the admin changes a lead's status to "contacted", **When** the change is submitted, **Then** the status updates in the list without a full page reload.
4. **Given** the admin deletes a lead, **When** the action confirms, **Then** the lead is removed from storage and disappears from the list.

---

### User Story 5 — Admin Edits Site Configuration (Priority: P2)

The admin needs to update per-market contact details, social links, SEO metadata, and booking URLs without touching code or redeploying.

**Why this priority**: Phone numbers, office addresses, and booking links change. The admin must be able to push these updates live in seconds, otherwise the geo feature in US3 has no useful payload to serve.

**Independent Test**: Log in, open `/dashboard/site-config`, change the KSA WhatsApp number, save, then load the public site simulating a Saudi visitor and confirm the new number appears.

**Acceptance Scenarios**:

1. **Given** the admin updates any subset of site config fields and saves, **When** the request completes, **Then** the change is persisted and reflected on the public site on the next page load.
2. **Given** the admin saves a partial update (only KSA fields), **When** the request completes, **Then** the Egypt fields are preserved untouched.

---

### User Story 6 — Admin Manages Content Modules (Case Studies, Testimonials, Logos, FAQ) (Priority: P2)

The admin needs full CRUD over the public site's content blocks: case studies, testimonials (text or video), client/partner logos, and FAQ items. Each module supports draft/published states and ordering. Public endpoints serve only published, ordered content.

**Why this priority**: This is what unlocks the public site reading from the API instead of `mockDashboard.js`. Independent from lead capture and config but at the same priority as US4–US5.

**Independent Test**: Create a draft testimonial → confirm it does NOT appear on the public endpoint → publish it and reorder → confirm the public endpoint now returns it in the new order. Repeat the create/publish/reorder/delete loop for case studies, logos, and FAQ.

**Acceptance Scenarios**:

1. **Given** an item is in draft status, **When** the public endpoint is called, **Then** the item is excluded from the response.
2. **Given** an item is published with a defined sort order, **When** the public endpoint is called, **Then** the item appears in the correct position relative to other published items.
3. **Given** the admin deletes an item that has associated uploaded media, **When** the delete completes, **Then** the corresponding media asset is also removed from external storage.
4. **Given** the admin uploads an image or video, **When** the upload completes, **Then** the returned URL (and thumbnail URL for videos) is stored against the content record.

---

### User Story 7 — Admin Edits Translations Without a Redeploy (Priority: P3)

The admin needs to change English or Arabic translation strings from the dashboard and have the public site reflect the change without a code deploy.

**Why this priority**: Reduces deploy churn for copy fixes, but the existing static translation files already cover the launch baseline. Useful but not blocking.

**Independent Test**: Edit a translation key in the dashboard, save, then reload the public site and confirm the new string is rendered.

**Acceptance Scenarios**:

1. **Given** the admin changes a translation value and saves, **When** the public site fetches translations, **Then** the updated value is returned and rendered.
2. **Given** the admin submits a partial set of translation keys, **When** the save completes, **Then** existing keys not included in the payload are preserved (deep merge, not full replace).

---

### User Story 8 — Admin Configures and Tests Email Delivery (Priority: P3)

The admin can change SMTP credentials from the dashboard and send a test email to verify they work, without touching environment variables or redeploying.

**Why this priority**: Improves operational resilience (e.g., switching SMTP providers if one fails) but the bootstrap configuration from environment variables already covers initial launch.

**Independent Test**: Open the email config page, change the SMTP host/user/password, save, click "Send Test Email", and confirm a test message arrives at the configured notification address.

**Acceptance Scenarios**:

1. **Given** the admin updates SMTP settings and saves, **When** the next lead is captured, **Then** the notification email is sent using the new SMTP credentials.
2. **Given** the admin clicks "Send Test Email", **When** delivery succeeds, **Then** a success confirmation is shown in the dashboard.
3. **Given** delivery fails, **When** the test runs, **Then** the underlying delivery error is surfaced to the admin.
4. **Given** the admin loads the email config page, **When** the response renders, **Then** the SMTP password field is masked and is never overwritten with the mask value on save.

---

### Edge Cases

- **Geo lookup unavailable**: Third-party geo service is down or rate-limited → fall back to Egypt market config; visitor experience is unaffected.
- **Email service down**: SMTP provider rejects all messages → leads still persist; failure is logged server-side; visitor still sees success.
- **Media upload failure mid-stream**: Upload fails after partial transfer → record is not created; admin sees an error and can retry without orphaning storage.
- **Deleting a record whose media was already removed externally**: Delete proceeds without error; absence of remote asset is treated as already-deleted.
- **Token expiry mid-session**: Admin in the middle of editing → next API call returns auth failure → client clears token and redirects to login; in-flight unsaved edits are lost (acceptable for v1).
- **Singleton config write race**: Two admin tabs save site config simultaneously → last write wins (single-admin assumption makes this acceptable).
- **Unicode / RTL content in leads or translations**: Arabic names, addresses, and translation values must be persisted and returned without mojibake.
- **Lead spam flood**: A bot hits the public lead endpoint repeatedly → submissions are still accepted but rate-limiting and a honeypot field deter bulk abuse.
- **Brute-force login attempts**: More than 5 failed login attempts in a minute from one IP are rejected.
- **Translation payload missing required keys**: Partial save merges with existing tree; nothing is silently dropped.

## Requirements *(mandatory)*

### Functional Requirements

**Authentication & Authorization**
- **FR-001**: System MUST authenticate a single admin via username + password and issue a stateless session token valid for 7 days.
- **FR-002**: System MUST reject login attempts with invalid credentials and return a generic "Invalid credentials" error (no user enumeration).
- **FR-003**: System MUST validate the session token on every protected endpoint and return an authentication error for missing, malformed, or expired tokens.
- **FR-004**: System MUST rate-limit the login endpoint to no more than 5 attempts per minute per source IP.

**Public Site Reads**
- **FR-005**: System MUST expose public, unauthenticated read endpoints for: case studies, testimonials, client/partner logos, FAQ items, site configuration, and translations.
- **FR-006**: Public read endpoints MUST return only items in `published` status (or `enabled` for FAQ) and MUST honor the configured sort order.
- **FR-007**: System MUST expose a public geo endpoint that resolves the visitor's IP to a market (Egypt, KSA, or fallback) and returns the corresponding contact configuration.

**Lead Capture**
- **FR-008**: System MUST accept contact form submissions on a public endpoint, persist them with status `new` and a submission timestamp, and return success to the caller.
- **FR-009**: System MUST send an email notification to the configured notification address for every captured lead within 5 seconds of capture.
- **FR-010**: System MUST persist the lead even if the notification email fails to send and MUST NOT surface email failure to the public submitter.
- **FR-011**: System MUST validate the email field format and reject submissions with malformed addresses; SHOULD include a honeypot field to deter bots.

**Lead Management (Admin)**
- **FR-012**: Authenticated admin MUST be able to list all leads sorted by submission time (newest first), filterable by status and market, and paginated.
- **FR-013**: Authenticated admin MUST be able to view a single lead in full and the system MUST record a "read" timestamp on first view.
- **FR-014**: Authenticated admin MUST be able to update lead status across `new`, `reviewed`, `contacted`, `closed`.
- **FR-015**: Authenticated admin MUST be able to delete a lead.

**Content Management (Admin)**
- **FR-016**: Authenticated admin MUST be able to create, read (including drafts), update, reorder, and delete: case studies, testimonials, logos, and FAQ items.
- **FR-017**: System MUST distinguish `draft` from `published` (and `enabled`/`disabled` for FAQ) and never expose drafts via public endpoints.
- **FR-018**: When a content record with associated uploaded media is deleted, the system MUST also remove the media from the upstream media host.
- **FR-019**: Case study slugs MUST be unique.

**Site & Email Configuration (Admin)**
- **FR-020**: Authenticated admin MUST be able to read and update the singleton site configuration covering global fields and per-market (Egypt, KSA) blocks.
- **FR-021**: Site configuration updates MUST support partial writes; unspecified fields MUST be preserved.
- **FR-022**: Authenticated admin MUST be able to read and update the singleton email configuration; the SMTP password MUST be masked on read and MUST NOT be overwritten if the masked sentinel value is submitted on save.
- **FR-023**: Authenticated admin MUST be able to send a test email using the current email configuration and receive a success confirmation or the underlying delivery error.

**Translations (Admin)**
- **FR-024**: System MUST serve a public translations endpoint per language (`en`, `ar`) returning the full key tree.
- **FR-025**: Authenticated admin MUST be able to update translations per language with a partial payload; the system MUST deep-merge into the existing tree rather than replacing it wholesale.

**Media Upload**
- **FR-026**: Authenticated admin MUST be able to upload images, logos, and videos via a single upload endpoint that streams to external media storage and returns a URL plus an opaque identifier for later deletion.
- **FR-027**: Video uploads MUST also return a thumbnail URL.
- **FR-028**: Upload endpoint MUST restrict accepted file types per upload kind (image: jpg/png/webp; logo: jpg/png/webp/svg; video: mp4/mov/webm).

**Geo Detection**
- **FR-029**: System MUST detect the visitor's country from request IP and map `EG → Egypt`, `SA → KSA`, anything else → fallback Egypt.
- **FR-030**: System MUST return a successful geo response even when the upstream geo service fails (using the fallback market).

**Cross-Cutting**
- **FR-031**: System MUST restrict cross-origin requests to the configured frontend origin only.
- **FR-032**: System MUST never log SMTP passwords, JWT secrets, or full lead PII at default log levels.
- **FR-033**: System MUST be deployable to the project's production hosting environment with all secrets supplied via environment variables.
- **FR-034**: System MUST provide a one-shot seed mechanism to populate initial content (site config, FAQ, testimonials, case studies, logos, translations, email config) from existing mock data after first deploy.

### Key Entities

- **Lead** — A captured contact-form submission. Attributes: contact identity (name, company, email, phone), market, industry, goal, requested services, budget, free-form note, lifecycle status, submission and read timestamps.
- **CaseStudy** — A published portfolio entry. Attributes: client, title, industry, market, services, challenge/outcome narrative, cover image (URL + opaque media identifier), accent color, slug, status, sort order.
- **Testimonial** — A client quote, optionally with photo and/or video. Attributes: quote text, author identity, rating, photo (URL + identifier), video (URL + identifier + thumbnail), results badge, status, sort order.
- **Logo** — A client or partner logo. Attributes: name, type (`client`/`partner`), image (URL + optional identifier), optional click-through URL, sort order.
- **FaqItem** — A bilingual FAQ entry. Attributes: question and answer in English and Arabic, enabled flag, sort order.
- **SiteConfig** — Singleton configuration. Attributes: global fields (social links, contact email, SEO metadata) plus two market blocks (Egypt and KSA), each with phone, WhatsApp, office, hours, CTA subtext, and booking link.
- **EmailConfig** — Singleton SMTP configuration. Attributes: host, port, secure flag, user, password (masked on read), from name/email, notification recipient.
- **Translation** — One record per language (`en`, `ar`) holding the full nested key tree for that locale.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Visitor contact-form submissions are persisted at least 99.5% of the time the public endpoint returns success — measured over a 30-day rolling window with zero confirmed lost leads in user-reported incidents.
- **SC-002**: Notification emails for new leads arrive at the admin inbox within 5 seconds of submission for at least 95% of submissions when the email provider is operational.
- **SC-003**: A lead submitted on the public site is visible in the admin lead list within 2 seconds of submission completing.
- **SC-004**: The admin can complete an end-to-end content update (log in → edit → save → see live on public site) in under 60 seconds for a single field change.
- **SC-005**: 100% of visitors with an Egyptian or Saudi IP see their market's correct contact details on first page load (no fallback shown for known-good IPs in either market).
- **SC-006**: The geo endpoint returns a usable response — including in fallback mode — at least 99.9% of the time, even when the upstream geo provider is unavailable.
- **SC-007**: The admin login flow completes successfully within 2 seconds end-to-end on a typical broadband connection.
- **SC-008**: After first deploy and seed, the public site renders identical content to the prior `mockDashboard.js`-backed build, with zero missing testimonials, case studies, logos, or FAQ items.
- **SC-009**: Zero uncaught server errors are returned to the public site (5xx rate < 0.1%) over the first 30 days post-launch.
- **SC-010**: All admin-facing endpoints reject unauthenticated requests with the appropriate auth failure response — verified by automated check before launch and on every deploy.

## Assumptions

- **Single admin only**: There is exactly one admin user. No multi-tenant, no role hierarchy, no per-user permissions in v1.
- **Cal.com handles booking emails**: Booking confirmations are out of scope for this backend; the system never touches the booking flow.
- **Hostinger Business is the deployment target**: MySQL, Node runtime, and SMTP provider availability are inherited from the existing Hostinger account. No new hosting account is required.
- **Cloudinary is the media host**: Images and videos are not stored on the application server; only opaque identifiers and URLs are persisted in the database.
- **External geo lookup is acceptable**: Visitor IPs are resolved via a free third-party geo service (`ip-api.com`). Fallback to Egypt is acceptable when this service is unavailable or returns an unknown country.
- **Static translation baseline already exists**: English and Arabic translation files exist and will be seeded once after first deploy; the dashboard editor is for ongoing edits, not initial bootstrapping.
- **HTTPS is enforced at the hosting layer**: The application does not implement TLS itself; sensitive payloads (login credentials, SMTP password) rely on hosting-level TLS.
- **Plain SMTP password storage is acceptable for v1**: SMTP credentials are stored in plaintext in the database, protected by HTTPS in transit and admin-only authenticated access. Encryption-at-rest can be added post-launch if required.
- **Frontend additions are out of scope for this spec**: The dashboard login page, geo context, protected route wrapper, and i18next HTTP backend wiring on the frontend are noted but tracked separately.
- **No analytics, no client portal, no payments**: These are deferred (see "Out of Scope (v1)" below).

---

## 1. Overview

Replace the static `mockDashboard.js` with a real REST API backed by MySQL. The backend powers:

1. The **admin dashboard** — full CRUD over all content modules (leads, case studies, testimonials, logos, FAQ, site config, translations, email config).
2. The **public marketing site** — read-only endpoints so the React frontend fetches live content instead of static mock data.
3. **Contact form lead capture** — stores submissions in MySQL and fires an email alert to the admin.
4. **Geo detection** — returns Egypt vs. KSA config based on the visitor's IP so the site surfaces the right phone number, WhatsApp, and office details per market.

Cal.com handles booking-confirmation emails autonomously. This backend does **not** touch the booking flow.

---

## 2. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Runtime | Node.js 20 LTS | Matches existing frontend toolchain |
| Framework | Express 4 | Lightweight, well-known, Hostinger-compatible |
| Database | MySQL 8 via Hostinger hPanel | Built into Hostinger Business — no external service, zero extra cost |
| ORM | Sequelize 6 + mysql2 driver | Sequelize is the Mongoose equivalent for MySQL; handles migrations, models, parameterised queries |
| Auth | JWT (jsonwebtoken) | Single admin, stateless, no session overhead |
| File storage | Cloudinary | Images + videos, free 25 GB tier, auto-thumbnails for videos |
| Email | Nodemailer | SMTP-agnostic; credentials stored in DB and editable from dashboard |
| Geo detection | `ip-api.com` (free, no key) | Simple, reliable, returns country code |
| Upload handling | Multer + multer-storage-cloudinary | Stream directly to Cloudinary, no temp disk writes |
| CORS | cors npm package | Whitelist frontend origin only |
| Env management | dotenv | Standard |

---

## 3. Deployment Architecture

```
Visitor browser
      │
      ▼
Hostinger Business (Node.js app via hPanel)
  ├── Express server  (:3001 or Hostinger-assigned port)
  │     ├── Public routes  → no auth
  │     └── Protected routes → JWT middleware
  │
  ├── connects to ──▶ MySQL (same Hostinger account, hPanel → Databases → MySQL)
  ├── uploads to  ──▶ Cloudinary (cloud, free tier)
  └── sends mail via ─▶ Configurable SMTP (Hostinger email / Gmail / Brevo)

Frontend (same Hostinger account, separate subdomain or subfolder)
  └── Vite build → fetches from same domain /api/* via reverse proxy
```

**Important hosting notes:**
- hPanel → MySQL Databases → create DB + user → note host, DB name, user, password
- hPanel → Node.js → create app → point to `backend/server.js`
- MySQL credentials stored in `MYSQL_*` env vars (set via hPanel environment variables section)
- MySQL host on Hostinger is typically `localhost` (same server) — confirm in hPanel
- Use `FRONTEND_ORIGIN` env var for CORS whitelist
- PM2 is available on Hostinger Business for process management
- Run `npx sequelize-cli db:migrate` after deploy to create all tables

---

## 4. Environment Variables

All secrets live in `.env` (never committed). The `.env.example` below is committed.

```env
# ── Server ────────────────────────────────────────
PORT=3001
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173   # production: https://navara.com

# ── Database (Hostinger hPanel → MySQL Databases) ─
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=
MYSQL_PASSWORD=
MYSQL_DATABASE=navara

# ── Auth ──────────────────────────────────────────
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=<bcrypt hash of password>
JWT_SECRET=<random 64-char string>
JWT_EXPIRES_IN=7d

# ── Cloudinary ────────────────────────────────────
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# ── Email (bootstrap defaults — overridden by DB once seeded) ─
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=hello@navara.com
SMTP_PASS=
NOTIFY_EMAIL=omarelsady@navara.com   # where lead alerts go
```

> **Note**: SMTP settings stored in env are bootstrap only. Once the admin saves email config in the dashboard, the backend reads from the `email_config` MySQL table instead. Env values serve as fallback.

---

## 5. Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js              # Sequelize instance (mysql2 dialect) + connection test
│   │   └── cloudinary.js      # Cloudinary SDK init
│   ├── middleware/
│   │   ├── auth.js            # JWT verify → req.admin = true
│   │   └── errorHandler.js    # Global error → JSON response
│   ├── models/
│   │   ├── index.js           # Sequelize model registry (auto-imports all models)
│   │   ├── Lead.js
│   │   ├── CaseStudy.js
│   │   ├── Testimonial.js
│   │   ├── Logo.js
│   │   ├── FaqItem.js
│   │   ├── SiteConfig.js      # singleton (always id = 1)
│   │   ├── EmailConfig.js     # singleton (always id = 1)
│   │   └── Translation.js
│   ├── migrations/            # Sequelize CLI migration files (create tables)
│   │   ├── 001-create-leads.js
│   │   ├── 002-create-case-studies.js
│   │   ├── 003-create-testimonials.js
│   │   ├── 004-create-logos.js
│   │   ├── 005-create-faq-items.js
│   │   ├── 006-create-site-config.js
│   │   ├── 007-create-email-config.js
│   │   └── 008-create-translations.js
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
│   │   ├── email.js           # Nodemailer factory, reads config from email_config table
│   │   └── geo.js             # ip-api.com lookup + country → config mapping
│   └── app.js                 # Express setup, route registration, CORS
├── .sequelizerc               # Points Sequelize CLI to src/migrations + src/models
├── server.js                  # Entry point: imports app, calls db.authenticate(), listens
├── .env.example
├── .gitignore
└── package.json
```

---

## 6. Data Models

All tables are created via Sequelize CLI migrations. MySQL 8 JSON column type is used for array fields (`services`) and the translation key blob. Singleton tables (`site_config`, `email_config`) always hold exactly one row with `id = 1`; updates use `INSERT ... ON DUPLICATE KEY UPDATE` via Sequelize `upsert()`.

---

### 6.1 `leads`

```sql
CREATE TABLE leads (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(255)  NOT NULL,
  company      VARCHAR(255)  NOT NULL,
  market       ENUM('Egypt','KSA','Other') NOT NULL,
  industry     VARCHAR(255)  NOT NULL,
  goal         VARCHAR(255),
  services     JSON,                                  -- e.g. ["Social Media","SEO"]
  budget       VARCHAR(100),
  phone        VARCHAR(50),
  email        VARCHAR(255)  NOT NULL,
  note         TEXT,
  status       ENUM('new','reviewed','contacted','closed') DEFAULT 'new',
  submitted_at DATETIME      DEFAULT CURRENT_TIMESTAMP,
  read_at      DATETIME
);
```

---

### 6.2 `case_studies`

```sql
CREATE TABLE case_studies (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  client           VARCHAR(255) NOT NULL,
  title            VARCHAR(255) NOT NULL,
  industry         VARCHAR(255) NOT NULL,
  market           ENUM('Egypt','KSA','Both'),
  services         JSON,
  challenge        TEXT,
  outcome          TEXT,
  cover_image      VARCHAR(500),                      -- Cloudinary secure_url
  cover_public_id  VARCHAR(500),                      -- Cloudinary public_id (for deletion)
  accent_color     VARCHAR(20)  DEFAULT '#FB6107',
  slug             VARCHAR(255) NOT NULL UNIQUE,
  status           ENUM('draft','published') DEFAULT 'draft',
  sort_order       INT          DEFAULT 0,
  created_at       DATETIME     DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

### 6.3 `testimonials`

```sql
CREATE TABLE testimonials (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  quote            TEXT         NOT NULL,
  author           VARCHAR(255) NOT NULL,
  title            VARCHAR(255),
  company          VARCHAR(255),
  industry         VARCHAR(255),
  rating           TINYINT      DEFAULT 5,            -- 1–5
  photo            VARCHAR(500),                      -- Cloudinary URL
  photo_public_id  VARCHAR(500),
  video_url        VARCHAR(500),                      -- Cloudinary video URL
  video_public_id  VARCHAR(500),
  thumbnail_url    VARCHAR(500),                      -- Cloudinary auto-thumbnail
  results_badge    VARCHAR(100),                      -- e.g. "200+ Leads/mo"
  status           ENUM('draft','published') DEFAULT 'draft',
  sort_order       INT          DEFAULT 0,
  created_at       DATETIME     DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

### 6.4 `logos`

```sql
CREATE TABLE logos (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(255) NOT NULL,
  type       ENUM('client','partner') NOT NULL,
  image      VARCHAR(500),                            -- Cloudinary URL or external CDN URL
  public_id  VARCHAR(500),                            -- set only when uploaded via Cloudinary
  url        VARCHAR(500),                            -- optional click-through link
  sort_order INT          DEFAULT 0,
  created_at DATETIME     DEFAULT CURRENT_TIMESTAMP
);
```

---

### 6.5 `faq_items`

```sql
CREATE TABLE faq_items (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  question_en TEXT         NOT NULL,
  answer_en   TEXT         NOT NULL,
  question_ar TEXT         NOT NULL,
  answer_ar   TEXT         NOT NULL,
  enabled     TINYINT(1)   DEFAULT 1,
  sort_order  INT          DEFAULT 0,
  created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

### 6.6 `site_config` (singleton)

Single row, `id = 1` always. Backend uses `SiteConfig.upsert({ id: 1, ...data })`.

```sql
CREATE TABLE site_config (
  id               INT UNSIGNED PRIMARY KEY DEFAULT 1,
  -- Global
  linkedin_url     VARCHAR(500),
  instagram_url    VARCHAR(500),
  email_contact    VARCHAR(255),
  meta_title       VARCHAR(255),
  meta_description VARCHAR(500),
  -- Egypt market
  eg_phone         VARCHAR(50),
  eg_whatsapp      VARCHAR(50),
  eg_office        VARCHAR(255) DEFAULT 'Cairo, Egypt',
  eg_hours         VARCHAR(100) DEFAULT 'Sun–Thu, 9am–6pm EET',
  eg_cta_subtext   VARCHAR(255) DEFAULT 'Serving Egypt',
  eg_cal_link      VARCHAR(255),
  -- KSA market
  ksa_phone        VARCHAR(50),
  ksa_whatsapp     VARCHAR(50),
  ksa_office       VARCHAR(255) DEFAULT 'Riyadh, KSA',
  ksa_hours        VARCHAR(100) DEFAULT 'Sun–Thu, 9am–6pm AST',
  ksa_cta_subtext  VARCHAR(255) DEFAULT 'Serving KSA',
  ksa_cal_link     VARCHAR(255),
  updated_at       DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

The `GET /api/site-config` response reshapes flat columns into nested `eg` / `ksa` objects in the route handler so the frontend API surface is unchanged.

---

### 6.7 `email_config` (singleton)

```sql
CREATE TABLE email_config (
  id           INT UNSIGNED PRIMARY KEY DEFAULT 1,
  smtp_host    VARCHAR(255),
  smtp_port    SMALLINT     DEFAULT 465,
  smtp_secure  TINYINT(1)   DEFAULT 1,
  smtp_user    VARCHAR(255),
  smtp_pass    VARCHAR(500),                          -- stored as plaintext; access via HTTPS only
  from_name    VARCHAR(100) DEFAULT 'Navara',
  from_email   VARCHAR(255),
  notify_email VARCHAR(255),
  updated_at   DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

### 6.8 `translations`

One row per language. `keys_json` is a MySQL JSON column holding the full i18next translation tree.

```sql
CREATE TABLE translations (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  lang       ENUM('en','ar') NOT NULL UNIQUE,
  keys_json  JSON            NOT NULL,
  updated_at DATETIME        DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## 7. API Reference

### Base URL
- Development: `http://localhost:3001/api`
- Production: `https://navara.com/api` (or subdomain `api.navara.com`)

### Auth header (protected routes)
```
Authorization: Bearer <jwt>
```

---

### 7.1 Auth

#### `POST /api/auth/login`
**Public**

Request:
```json
{ "username": "admin", "password": "plaintext" }
```
Response `200`:
```json
{ "token": "<jwt>", "expiresIn": "7d" }
```
Response `401`:
```json
{ "error": "Invalid credentials" }
```

Logic: Compare `username` to `ADMIN_USERNAME` env var. Hash `password` with bcrypt and compare to `ADMIN_PASSWORD_HASH` env var. If match, sign JWT with `JWT_SECRET`.

---

### 7.2 Leads

#### `POST /api/leads` — **Public**
Submit contact form. Saves lead to DB. Fires email notification to admin.

Request body: `name, company, market, industry, goal, services[], budget, phone, email, note`

Response `201`:
```json
{ "success": true, "id": "<objectId>" }
```

Side effect: Nodemailer sends email to `EmailConfig.notifyEmail` with subject `"New Lead: {name} from {company}"` and a summary of all fields.

#### `GET /api/leads` — **Protected**
Returns all leads, sorted by `submittedAt` descending.

Query params: `status=new|reviewed|contacted|closed`, `market=Egypt|KSA`, `page=1`, `limit=20`

Response `200`:
```json
{
  "leads": [...],
  "total": 42,
  "page": 1,
  "pages": 3
}
```

#### `GET /api/leads/:id` — **Protected**
Returns single lead. Sets `readAt` timestamp on first open.

#### `PATCH /api/leads/:id/status` — **Protected**
```json
{ "status": "contacted" }
```

#### `DELETE /api/leads/:id` — **Protected**

---

### 7.3 Case Studies

#### `GET /api/case-studies` — **Public**
Returns only `status: published` case studies, sorted by `order` ascending.

Fields returned: all except internal admin notes.

#### `GET /api/case-studies/:slug` — **Public**
Returns single published case study by slug.

#### `GET /api/case-studies/admin` — **Protected**
Returns all case studies including drafts.

#### `POST /api/case-studies` — **Protected**

#### `PUT /api/case-studies/:id` — **Protected**
Auto-updates `updatedAt`.

#### `PATCH /api/case-studies/:id/order` — **Protected**
```json
{ "order": 3 }
```

#### `DELETE /api/case-studies/:id` — **Protected**
Also deletes `coverImage` from Cloudinary using stored `coverPublicId`.

---

### 7.4 Testimonials

#### `GET /api/testimonials` — **Public**
Returns `status: published`, sorted by `order`.

#### `GET /api/testimonials/admin` — **Protected**
Returns all including drafts.

#### `POST /api/testimonials` — **Protected**

#### `PUT /api/testimonials/:id` — **Protected**

#### `PATCH /api/testimonials/:id/order` — **Protected**

#### `DELETE /api/testimonials/:id` — **Protected**
Deletes associated Cloudinary assets (`photo`, `videoUrl`) using stored `publicId` fields.

---

### 7.5 Logos

#### `GET /api/logos` — **Public**
Returns all logos, split by `type` (`client` / `partner`), sorted by `order`.

#### `GET /api/logos/admin` — **Protected**

#### `POST /api/logos` — **Protected**

#### `PUT /api/logos/:id` — **Protected**

#### `PATCH /api/logos/:id/order` — **Protected**

#### `DELETE /api/logos/:id` — **Protected**
Deletes Cloudinary asset if `publicId` exists (skipped for external CDN logos).

---

### 7.6 FAQ

#### `GET /api/faq` — **Public**
Returns only `enabled: true` items, sorted by `order`.

#### `GET /api/faq/admin` — **Protected**
Returns all items.

#### `POST /api/faq` — **Protected**

#### `PUT /api/faq/:id` — **Protected**

#### `PATCH /api/faq/:id/order` — **Protected**

#### `DELETE /api/faq/:id` — **Protected**

---

### 7.7 Site Config

#### `GET /api/site-config` — **Public**
Returns the full SiteConfig document (both `eg` and `ksa` objects). Frontend uses this + geo result to select the right market block.

#### `GET /api/site-config/admin` — **Protected**
Identical to public but signals intent.

#### `PUT /api/site-config` — **Protected**
Full or partial update. Uses `SiteConfig.upsert({ id: 1, ...flattenedBody })`.

Request body: any subset of SiteConfig fields (nested `eg`/`ksa` objects are flattened to column names before upsert).

---

### 7.8 Email Config

#### `GET /api/email-config` — **Protected**
Returns config with `smtpPass` masked (`"••••••••"`).

#### `PUT /api/email-config` — **Protected**
Updates SMTP settings. If `smtpPass` is `"••••••••"`, do **not** overwrite the stored password.

#### `POST /api/email-config/test` — **Protected**
Sends a test email to `notifyEmail` using current config. Returns `{ success: true }` or `{ error: "..." }`.

---

### 7.9 Translations

#### `GET /api/translations/:lang` — **Public**
`lang` = `en` | `ar`. Returns `{ lang, keys: { ... } }`.

Frontend fetches these on load (or on language switch) instead of bundling static JSON files. Replaces `locales/en.json` / `locales/ar.json` as the source of truth.

#### `PUT /api/translations/:lang` — **Protected**
```json
{ "keys": { "nav.home": "Home", "nav.about": "About", ... } }
```
Merges with existing keys (deep merge). Full replacement requires sending all keys.

#### `POST /api/translations/seed` — **Protected**
One-time migration endpoint: accepts the existing `en.json` and `ar.json` file contents and seeds the Translation collection. Should be disabled or removed after first run.

---

### 7.10 File Upload

#### `POST /api/upload` — **Protected**
Multipart form-data. Streams directly to Cloudinary via `multer-storage-cloudinary`.

Query param `type`: `image` | `video` | `logo`

- `image` → folder: `navara/images`, allowed: jpg, png, webp
- `video` → folder: `navara/videos`, allowed: mp4, mov, webm. Cloudinary auto-generates a thumbnail URL.
- `logo` → folder: `navara/logos`, allowed: jpg, png, webp, svg

Response `200`:
```json
{
  "url": "https://res.cloudinary.com/.../image.jpg",
  "publicId": "navara/images/abc123",
  "thumbnailUrl": "https://res.cloudinary.com/.../video.jpg"  // only for videos
}
```

---

### 7.11 Geo Detection

#### `GET /api/geo` — **Public**
Reads visitor IP from `req.ip` (with `trust proxy` enabled for Hostinger reverse proxy).

Calls `http://ip-api.com/json/{ip}?fields=countryCode` (free, no API key).

Maps `countryCode`:
- `EG` → returns `{ market: 'Egypt', config: SiteConfig.eg }`
- `SA` → returns `{ market: 'KSA', config: SiteConfig.ksa }`
- anything else → returns `{ market: 'Egypt', config: SiteConfig.eg }` (default fallback)

Response `200`:
```json
{
  "market": "KSA",
  "config": {
    "phone": "+966 5X XXX XXXX",
    "whatsapp": "+966 5X XXX XXXX",
    "officeAddress": "Riyadh, KSA",
    "workingHours": "Sun–Thu, 9am–6pm AST",
    "ctaSubtext": "Serving KSA",
    "calLink": "omarelsady/discovery-call-ksa"
  }
}
```

Frontend caches this in React context for the session. No re-fetch on language switch.

---

## 8. Auth Flow

```
1. Admin navigates to /dashboard/login
2. Enters username + password
3. POST /api/auth/login
4. Server: hash password → compare ADMIN_PASSWORD_HASH → sign JWT
5. Client: store token in localStorage under key "navara_admin_token"
6. All subsequent dashboard API calls: Authorization: Bearer <token>
7. Server middleware: jwt.verify(token, JWT_SECRET) → if invalid/expired → 401
8. Client: on 401 → clear token → redirect to /dashboard/login
9. Token expiry: 7 days. No refresh token (admin re-logs in after expiry).
```

**Frontend additions required** (not in this spec scope, but noted):
- Add `/dashboard/login` route in `App.jsx` outside the `DashboardRoot` guard
- Add `ProtectedRoute` wrapper that checks `localStorage` for token before rendering dashboard pages
- On 401 from any API call, call `logout()` and redirect

---

## 9. Email Notification Flow

```
1. Visitor submits contact form → POST /api/leads
2. Backend saves Lead to MySQL (leads table)
3. Backend calls services/email.js → createTransport()
4. email.js: try email_config table first; if empty, fall back to env vars
5. Send email to EmailConfig.notifyEmail with:
   Subject:  New Lead: {name} from {company} ({market})
   Body:     Name / Company / Market / Industry / Goal / Services / Budget / Phone / Email / Note
6. Return { success: true, id } to frontend regardless of email result
   (email failure must not block lead save)
7. Log email error to console if send fails
```

---

## 10. Cloudinary Upload Flow

```
1. Admin selects file in dashboard (CaseStudy cover, Testimonial photo/video, Logo)
2. Dashboard calls POST /api/upload?type=image (or video/logo)
3. Express receives multipart/form-data via Multer
4. multer-storage-cloudinary streams file to Cloudinary (no disk write)
5. Cloudinary returns { secure_url, public_id }
6. For video: backend appends .jpg to secure_url minus extension → thumbnailUrl
7. Backend returns { url, publicId, thumbnailUrl? } to dashboard
8. Dashboard stores url + publicId in form state, submits with rest of record
9. On record delete: backend calls cloudinary.uploader.destroy(publicId)
```

---

## 11. Dashboard Login Page (frontend)

**New file**: `frontend/src/pages/dashboard/DashboardLogin.jsx`

- Simple centered form: username + password fields + "Sign In" button
- On submit: `POST /api/auth/login` → store token → navigate to `/dashboard`
- On error: show inline "Invalid credentials" message
- If token already valid in localStorage: redirect straight to `/dashboard`
- Route added to `App.jsx` at `/dashboard/login` outside the protected wrapper

---

## 12. Frontend Integration Notes

### Replace mock data
Each dashboard module currently reads from `mockDashboard.js`. After backend is live:
- Replace all imports of `mockDashboard.js` with `fetch('/api/...')` calls
- Add a `useApi(url, options)` hook in `src/hooks/useApi.js` that attaches the JWT header automatically

### Geo context
Add `src/contexts/GeoContext.jsx`:
- Fetches `GET /api/geo` once on app mount in `App.jsx`
- Provides `{ market, config }` to all components via context
- `Navbar`, `Footer`, `StickyBooking`, `FloatingContacts` read from this context to display the right phone / WhatsApp / office info

### Live translations
Update `src/i18n.js` to fetch translations from `GET /api/translations/:lang` instead of importing static JSON files. Use `i18next-http-backend` plugin for this.

---

## 13. Security Considerations

| Risk | Mitigation |
|---|---|
| JWT secret leaked | Never commit `.env`; rotate via env var update |
| Brute force on login | Rate-limit `/api/auth/login` to 5 req/min per IP using `express-rate-limit` |
| CORS | Whitelist `FRONTEND_ORIGIN` only; reject all other origins |
| XSS in lead fields | Sequelize enforces typed columns; no raw HTML rendering in dashboard |
| Cloudinary abuse | Upload endpoint is protected (JWT required) |
| SMTP password exposure | `GET /api/email-config` masks password field; HTTPS enforced on Hostinger |
| SQL injection | Sequelize parameterised queries prevent this by default; never concatenate raw SQL |
| Lead spam | Add honeypot field + basic server-side email format validation on `POST /api/leads` |

---

## 14. Out of Scope (v1)

- Multi-admin accounts or role-based access
- Two-factor authentication
- Analytics / reporting endpoints
- Webhook integrations (cal.com, Zapier)
- Blog / news module
- Client portal (clients viewing their own reports)
- Payment or invoice handling

---

## 15. Seed Script

`backend/src/scripts/seed.js` — run once after first deploy, after migrations have run.

1. `INSERT INTO site_config` (id=1) with values from current `SITE_CONFIG` in `mockDashboard.js`
2. `INSERT INTO faq_items` with all `FAQ_ITEMS` from mock data
3. `INSERT INTO testimonials` with all `TESTIMONIALS` from mock data (media columns = NULL until uploaded)
4. `INSERT INTO case_studies` with all `CASE_STUDIES` from mock data
5. `INSERT INTO logos` with all `LOGOS` from mock data
6. `INSERT INTO translations` with `lang='en'` and `lang='ar'` rows, `keys_json` from `locales/en.json` and `locales/ar.json`
7. `INSERT INTO email_config` (id=1) with env var values as defaults

Run order:
```
npx sequelize-cli db:migrate   # creates all tables
node src/scripts/seed.js       # populates initial data
```
