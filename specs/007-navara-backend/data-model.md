# Phase 1 Data Model: Navara Backend API

**Feature**: 007-navara-backend
**Date**: 2026-04-30
**Inputs**: [spec.md §6 Data Models](./spec.md), [research.md](./research.md)

This document defines the Sequelize model layer and DB schema. Schemas mirror the SQL from spec §6 with Sequelize types/options added; relationships and validation rules are made explicit.

---

## Conventions

- Primary keys: `INTEGER UNSIGNED AUTO_INCREMENT` named `id`.
- Timestamps: `created_at`, `updated_at` via Sequelize `timestamps: true, underscored: true` — Sequelize auto-manages both. Custom timestamps (`submitted_at`, `read_at`) are explicit columns.
- ENUMs: declared as Sequelize `DataTypes.ENUM(...)` — Sequelize generates the MySQL ENUM type and raises an app-level validation error on invalid values.
- JSON columns: `DataTypes.JSON` (MySQL 8 native JSON type, not LONGTEXT).
- Singletons (`site_config`, `email_config`): `id` defaults to `1` and is the primary key; written via `Model.upsert({ id: 1, ...payload })`. See R10.
- All access goes through Sequelize models — no raw SQL string concatenation (Constitution IV.b).
- `paranoid: false` on every model — deletes are hard deletes (FR-015, FR-018). Cloudinary cleanup is handled by route handlers, not Sequelize hooks, so failures are visible.

---

## Entity 1 — `Lead` → `leads`

Captures one contact-form submission.

### Fields

| Column | Sequelize type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER.UNSIGNED` | PK, auto-increment | |
| `name` | `STRING(255)` | NOT NULL, len 1–255 | |
| `company` | `STRING(255)` | NOT NULL, len 1–255 | |
| `market` | `ENUM('Egypt','KSA','Other')` | NOT NULL | Visitor's self-identified market on the form |
| `industry` | `STRING(255)` | NOT NULL | |
| `goal` | `STRING(255)` | NULLABLE | |
| `services` | `JSON` | NULLABLE | Array of strings; e.g. `["Social Media","SEO"]` |
| `budget` | `STRING(100)` | NULLABLE | |
| `phone` | `STRING(50)` | NULLABLE | |
| `email` | `STRING(255)` | NOT NULL, validate `isEmail` | FR-011: server-side format validation |
| `note` | `TEXT` | NULLABLE | |
| `status` | `ENUM('new','reviewed','contacted','closed')` | NOT NULL, default `'new'` | Lifecycle state |
| `submitted_at` | `DATE` | NOT NULL, default `NOW` | When the public form was submitted |
| `read_at` | `DATE` | NULLABLE | Set once on first admin-detail view |

### Validation rules (Sequelize `validate`)

- `email`: `isEmail: true` (FR-011)
- `name`, `company`, `industry`: `notEmpty: true`
- `services`: if present, must be `Array.isArray` with all-string members (custom validator)
- `status`: enforced by ENUM
- `market`: enforced by ENUM

### State transitions

```
        +--> reviewed --+
new ----+               +--> contacted --> closed
        +-------------> +
```

Any state can transition to any later state via `PATCH /api/leads/:id/status` (FR-014). Backwards transitions are not blocked at the model layer (admin discretion).

### Relationships

None. Lead is a leaf entity.

### Indexes

- `idx_leads_status` on `status` — supports admin filter
- `idx_leads_market` on `market` — supports admin filter
- `idx_leads_submitted_at` on `submitted_at DESC` — supports default sort

### Logging note

Per R12, the lead serializer redacts `email`, `phone`, `note` at default log levels. `id`, `name`, `company`, `market`, `industry`, `submitted_at`, `status` remain in logs for correlation.

---

## Entity 2 — `CaseStudy` → `case_studies`

A portfolio entry rendered on the public site and managed in the dashboard.

### Fields

| Column | Sequelize type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER.UNSIGNED` | PK | |
| `client` | `STRING(255)` | NOT NULL | |
| `title` | `STRING(255)` | NOT NULL | |
| `industry` | `STRING(255)` | NOT NULL | |
| `market` | `ENUM('Egypt','KSA','Both')` | NULLABLE | |
| `services` | `JSON` | NULLABLE | Array of strings |
| `challenge` | `TEXT` | NULLABLE | |
| `outcome` | `TEXT` | NULLABLE | |
| `cover_image` | `STRING(500)` | NULLABLE | Cloudinary `secure_url` |
| `cover_public_id` | `STRING(500)` | NULLABLE | Cloudinary `public_id` (for delete) |
| `accent_color` | `STRING(20)` | default `'#FB6107'` | UI tint |
| `slug` | `STRING(255)` | NOT NULL, UNIQUE | FR-019 |
| `status` | `ENUM('draft','published')` | NOT NULL, default `'draft'` | FR-017 |
| `sort_order` | `INTEGER` | NOT NULL, default `0` | Public sort key |
| `created_at` | `DATE` | auto | |
| `updated_at` | `DATE` | auto | |

### Validation rules

- `slug`: `is: /^[a-z0-9]+(?:-[a-z0-9]+)*$/` (kebab-case), unique enforced by DB
- `accent_color`: `is: /^#[0-9A-Fa-f]{6}$/`
- `cover_image` and `cover_public_id`: must both be present or both null (custom validator)

### State transitions

```
draft <-----> published
```

Bidirectional via `PUT /api/case-studies/:id`.

### Relationships

None directly; `cover_public_id` is a foreign reference to a Cloudinary asset (managed outside the DB).

### Indexes

- `uq_case_studies_slug` on `slug` (UNIQUE) — FR-019
- `idx_case_studies_status_sort` on `(status, sort_order)` — supports public list query
- `idx_case_studies_market` on `market`

### Delete behavior

Route handler MUST call `cloudinary.uploader.destroy(cover_public_id)` before the SQL delete. Failure to delete the asset is logged as a warning but does not block the DB delete (Edge Case: "Deleting a record whose media was already removed externally").

---

## Entity 3 — `Testimonial` → `testimonials`

Client quote with optional photo and/or video.

### Fields

| Column | Sequelize type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER.UNSIGNED` | PK | |
| `quote` | `TEXT` | NOT NULL | |
| `author` | `STRING(255)` | NOT NULL | |
| `title` | `STRING(255)` | NULLABLE | Author job title |
| `company` | `STRING(255)` | NULLABLE | |
| `industry` | `STRING(255)` | NULLABLE | |
| `rating` | `TINYINT` | default `5`, range 1–5 | |
| `photo` | `STRING(500)` | NULLABLE | Cloudinary URL |
| `photo_public_id` | `STRING(500)` | NULLABLE | |
| `video_url` | `STRING(500)` | NULLABLE | Cloudinary video URL |
| `video_public_id` | `STRING(500)` | NULLABLE | |
| `thumbnail_url` | `STRING(500)` | NULLABLE | Cloudinary auto-thumbnail |
| `results_badge` | `STRING(100)` | NULLABLE | e.g. "200+ Leads/mo" |
| `status` | `ENUM('draft','published')` | default `'draft'` | |
| `sort_order` | `INTEGER` | default `0` | |
| `created_at` | `DATE` | auto | |
| `updated_at` | `DATE` | auto | |

### Validation rules

- `rating`: integer, `min: 1, max: 5`
- `photo` ↔ `photo_public_id`: paired (both present or both null)
- `video_url` ↔ `video_public_id` ↔ `thumbnail_url`: video triple — all three present or all three null

### State transitions

`draft <-> published` (same as CaseStudy).

### Indexes

- `idx_testimonials_status_sort` on `(status, sort_order)`

### Delete behavior

Route handler destroys both `photo_public_id` (if present) and `video_public_id` (if present) on Cloudinary before SQL delete.

---

## Entity 4 — `Logo` → `logos`

Client or partner logo for the marquee/grid.

### Fields

| Column | Sequelize type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER.UNSIGNED` | PK | |
| `name` | `STRING(255)` | NOT NULL | |
| `type` | `ENUM('client','partner')` | NOT NULL | |
| `image` | `STRING(500)` | NULLABLE | Cloudinary URL or external CDN URL |
| `public_id` | `STRING(500)` | NULLABLE | Set only when uploaded via Cloudinary |
| `url` | `STRING(500)` | NULLABLE | Optional click-through link |
| `sort_order` | `INTEGER` | default `0` | |
| `created_at` | `DATE` | auto | |

### Validation rules

- `image`: required if `public_id` is set (i.e., Cloudinary uploads imply both)
- `url`: if present, must validate `isURL`

### Relationships

None.

### Indexes

- `idx_logos_type_sort` on `(type, sort_order)` — supports public split-by-type query

### Delete behavior

Route handler destroys `public_id` on Cloudinary only if set (skipped for external CDN logos).

---

## Entity 5 — `FaqItem` → `faq_items`

Bilingual FAQ entry.

### Fields

| Column | Sequelize type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER.UNSIGNED` | PK | |
| `question_en` | `TEXT` | NOT NULL | |
| `answer_en` | `TEXT` | NOT NULL | |
| `question_ar` | `TEXT` | NOT NULL | Bilingual-First (Principle V) |
| `answer_ar` | `TEXT` | NOT NULL | Bilingual-First (Principle V) |
| `enabled` | `BOOLEAN` | default `true` | Equivalent to status for FAQ |
| `sort_order` | `INTEGER` | default `0` | |
| `created_at` | `DATE` | auto | |
| `updated_at` | `DATE` | auto | |

### Validation rules

- All four text fields: `notEmpty: true` (enforces Principle V — both languages required)

### Indexes

- `idx_faq_items_enabled_sort` on `(enabled, sort_order)` — supports public list query

---

## Entity 6 — `SiteConfig` → `site_config` (singleton)

Global + per-market site configuration. Always exactly one row with `id = 1`.

### Fields

| Column | Sequelize type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER.UNSIGNED` | PK, default `1` | Singleton |
| `linkedin_url` | `STRING(500)` | NULLABLE | |
| `instagram_url` | `STRING(500)` | NULLABLE | |
| `email_contact` | `STRING(255)` | NULLABLE | Validate `isEmail` if present |
| `meta_title` | `STRING(255)` | NULLABLE | SEO |
| `meta_description` | `STRING(500)` | NULLABLE | SEO |
| `eg_phone` | `STRING(50)` | NULLABLE | Egypt market |
| `eg_whatsapp` | `STRING(50)` | NULLABLE | |
| `eg_office` | `STRING(255)` | default `'Cairo, Egypt'` | |
| `eg_hours` | `STRING(100)` | default `'Sun–Thu, 9am–6pm EET'` | |
| `eg_cta_subtext` | `STRING(255)` | default `'Serving Egypt'` | |
| `eg_cal_link` | `STRING(255)` | NULLABLE | |
| `ksa_phone` | `STRING(50)` | NULLABLE | KSA market |
| `ksa_whatsapp` | `STRING(50)` | NULLABLE | |
| `ksa_office` | `STRING(255)` | default `'Riyadh, KSA'` | |
| `ksa_hours` | `STRING(100)` | default `'Sun–Thu, 9am–6pm AST'` | |
| `ksa_cta_subtext` | `STRING(255)` | default `'Serving KSA'` | |
| `ksa_cal_link` | `STRING(255)` | NULLABLE | |
| `updated_at` | `DATE` | auto | |

### Validation rules

- `linkedin_url`, `instagram_url`, `eg_cal_link`, `ksa_cal_link`: if present, validate `isURL`
- `email_contact`: if present, validate `isEmail`

### Reshape on read

`GET /api/site-config` returns the flat columns reshaped into a nested object (frontend convenience):

```json
{
  "global": { "linkedinUrl": "...", "instagramUrl": "...", "emailContact": "...", "metaTitle": "...", "metaDescription": "..." },
  "eg":  { "phone": "...", "whatsapp": "...", "office": "...", "hours": "...", "ctaSubtext": "...", "calLink": "..." },
  "ksa": { "phone": "...", "whatsapp": "...", "office": "...", "hours": "...", "ctaSubtext": "...", "calLink": "..." }
}
```

The route handler does the reshape — the model stays flat for simpler upsert.

### Update strategy

Per R10: route handler accepts a partial nested payload, flattens it, fetches current row, deep-merges, and calls `SiteConfig.upsert({ id: 1, ...merged })`. This satisfies FR-021 (unspecified fields preserved).

### Singleton enforcement

DB-level: `id INTEGER UNSIGNED PRIMARY KEY DEFAULT 1` — but DEFAULT alone doesn't prevent multiple rows. Sequelize-level enforcement: every write goes through `upsert({ id: 1, ... })` — never `create()`. A unit test asserts exactly one row is ever present.

---

## Entity 7 — `EmailConfig` → `email_config` (singleton)

SMTP configuration. Singleton; `id = 1`.

### Fields

| Column | Sequelize type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER.UNSIGNED` | PK, default `1` | |
| `smtp_host` | `STRING(255)` | NULLABLE | |
| `smtp_port` | `SMALLINT` | default `465` | |
| `smtp_secure` | `BOOLEAN` | default `true` | |
| `smtp_user` | `STRING(255)` | NULLABLE | |
| `smtp_pass` | `STRING(500)` | NULLABLE | Plaintext (HTTPS-protected — see Principle IV.a; Assumptions) |
| `from_name` | `STRING(100)` | default `'Navara'` | |
| `from_email` | `STRING(255)` | NULLABLE | Validate `isEmail` if present |
| `notify_email` | `STRING(255)` | NULLABLE | Validate `isEmail` if present; lead notifications go here |
| `updated_at` | `DATE` | auto | |

### Validation rules

- `smtp_port`: integer, range 1–65535
- `from_email`, `notify_email`: if present, `isEmail`

### Read-time masking

`GET /api/email-config` returns the row with `smtp_pass` replaced by `'••••••••'` (FR-022). Route handler does the masking, NOT the model — the model returns the real value for internal use (e.g., `services/email.js` reading config to build the transport).

### Write-time mask handling

`PUT /api/email-config`: if request body's `smtp_pass === '••••••••'`, route handler strips that key from the payload before upsert (so the stored value is preserved). Any other value (including empty string and any genuine new password) overwrites.

### Update strategy

Same upsert pattern as `site_config`. No reshape on read needed.

### Singleton enforcement

Same as `site_config`: PK default 1 + upsert-only.

---

## Entity 8 — `Translation` → `translations`

One row per language. `keys_json` holds the full i18next-shaped translation tree.

### Fields

| Column | Sequelize type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER.UNSIGNED` | PK | |
| `lang` | `ENUM('en','ar')` | NOT NULL, UNIQUE | |
| `keys_json` | `JSON` | NOT NULL | Full nested tree |
| `updated_at` | `DATE` | auto | |

### Validation rules

- `keys_json`: must be a non-array object (custom validator); throws if `Array.isArray(value)` or `typeof value !== 'object'`

### Indexes

- `uq_translations_lang` on `lang` (UNIQUE) — at most one row per language

### Update strategy

Per R11, deep merge happens in JS:

```js
async function updateTranslation(lang, partialKeys) {
  const row = await Translation.findOne({ where: { lang } });
  if (!row) {
    await Translation.create({ lang, keys_json: partialKeys });
    return;
  }
  const merged = deepMerge(row.keys_json, partialKeys);   // lodash.merge or equivalent
  row.keys_json = merged;
  await row.save();
}
```

This satisfies FR-025 (deep-merge, not full replace).

### Bilingual-First enforcement

After seed, both `en` and `ar` rows MUST exist (Principle V). A startup health check (NOT a migration — it's data, not schema) asserts both rows are present and logs a warning if either is missing.

### Seed source

Initial population from `frontend/src/locales/en.json` and `frontend/src/locales/ar.json` via `POST /api/translations/seed` (one-shot endpoint disabled after first run) or directly by `backend/src/scripts/seed.js`.

---

## Cross-cutting: Cloudinary asset cleanup

Three models hold Cloudinary `public_id` references: `CaseStudy.cover_public_id`, `Testimonial.{photo_public_id, video_public_id}`, `Logo.public_id`. Per R5 + FR-018, route handlers MUST delete the upstream asset before deleting the DB row, in this sequence:

1. `cloudinary.uploader.destroy(public_id).catch(err => logger.warn(...))`
2. `await row.destroy()`

Failure of step 1 logs a warning but does not block step 2 (Edge Case: "Deleting a record whose media was already removed externally").

This is intentionally NOT a Sequelize `beforeDestroy` hook because hooks are silent, hard to test, and easy to bypass with `Model.destroy({ force: true })`. Explicit handler code is auditable and visible.

---

## Schema diagram

```
                ┌─────────────┐
                │   leads     │ (no relationships)
                └─────────────┘

                ┌─────────────┐    ┌────────── Cloudinary ──────────┐
                │case_studies │ ◇──│ cover_public_id                 │
                └─────────────┘    │                                 │
                                   │                                 │
                ┌─────────────┐    │                                 │
                │testimonials │ ◇──│ photo_public_id                 │
                └─────────────┘ ◇──│ video_public_id (+ thumbnail)   │
                                   │                                 │
                ┌─────────────┐    │                                 │
                │   logos     │ ◇──│ public_id (optional)            │
                └─────────────┘    └─────────────────────────────────┘

                ┌─────────────┐
                │ faq_items   │ (no relationships)
                └─────────────┘

                ┌─────────────┐    Singleton (id=1, upsert-only)
                │site_config  │
                └─────────────┘

                ┌─────────────┐    Singleton (id=1, upsert-only)
                │email_config │
                └─────────────┘

                ┌─────────────┐    UNIQUE(lang); 2 rows total: en, ar
                │translations │
                └─────────────┘
```

There are **no inter-table foreign keys** in this schema. All "relationships" are to external Cloudinary assets, managed by route handler code (not by DB constraints).

---

## Migration order

Sequelize CLI migrations execute in filename order:

```
001-create-leads.js
002-create-case-studies.js
003-create-testimonials.js
004-create-logos.js
005-create-faq-items.js
006-create-site-config.js     # also INSERT row id=1 with defaults
007-create-email-config.js    # also INSERT row id=1 with defaults
008-create-translations.js
```

The two singleton-table migrations include their initial `INSERT INTO ... (id) VALUES (1)` step inline so the upsert path is always valid (no special "first ever update" branch in route handlers).

---

## Summary

| # | Model | Table | Type | Cloudinary refs | Singleton |
|---|---|---|---|---|---|
| 1 | Lead | leads | Standard | — | No |
| 2 | CaseStudy | case_studies | Standard | cover_public_id | No |
| 3 | Testimonial | testimonials | Standard | photo_public_id, video_public_id | No |
| 4 | Logo | logos | Standard | public_id (optional) | No |
| 5 | FaqItem | faq_items | Standard | — | No |
| 6 | SiteConfig | site_config | Singleton | — | Yes (id=1) |
| 7 | EmailConfig | email_config | Singleton | — | Yes (id=1) |
| 8 | Translation | translations | Per-language | — | One per lang |
