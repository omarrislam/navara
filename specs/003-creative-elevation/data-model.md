# Data Model: Creative & Animation Elevation

**Feature**: 003-creative-elevation  
**Date**: 2026-04-18  
**Source**: `frontend/src/data/mockDashboard.js`

---

## Overview

This feature does not introduce a new database or API layer. All data is managed through `mockDashboard.js` as in-memory mock data. Three existing exports are extended; no existing fields are removed (backwards-compatible additions only).

---

## Entity: Logo

**Export**: `LOGOS`  
**Purpose**: Client and partner logos displayed in the infinite marquee strip on the homepage.

### Current Schema
```js
{
  id: number,
  name: string,          // display name and alt text
  type: 'client' | 'partner',
  image: string | null,  // ← already exists; is the imageUrl
  url: string,           // optional external link
  order: number,
}
```

### Changes Required
- **No schema changes**. The `image` field already exists. `DashboardLogos.jsx` must be updated to allow image file upload that writes to this field.
- The `LogosMarquee.jsx` component reads `logo.image` as the image source (map to `imageUrl` prop alias in the component).

### Validation Rules
- `name`: required, min 1 char, max 60 chars
- `image`: optional; if set, must be a valid base64 data URL (`data:image/*;base64,...`) or blob URL
- `type`: must be `'client'` or `'partner'`
- `order`: integer ≥ 1; controls display sequence in marquee

---

## Entity: CaseStudy

**Export**: `CASE_STUDIES`  
**Purpose**: Client work showcases displayed as image cards on the homepage proof section.

### Current Schema
```js
{
  id: number,
  client: string,
  title: string,
  industry: string,
  market: string,
  services: string[],
  challenge: string,
  outcome: string,
  coverImage: string | null,  // ← this is the imageUrl
  slug: string,
  status: 'published' | 'draft',
  order: number,
  updatedAt: string,          // ISO date
}
```

### Changes Required (additive only)
```js
{
  // ... all existing fields preserved ...
  coverImage: string | null,  // existing field — used as imageUrl
  accentColor: string,        // NEW — hex color for overlay accents, e.g. '#FB6107'
}
```

**Default for `accentColor`**: `'#FB6107'` (navara-orange) if not set.

### Validation Rules
- `client` / `title` / `industry` / `outcome`: required strings
- `coverImage`: optional base64 or blob URL
- `accentColor`: optional hex string matching `/^#[0-9A-Fa-f]{6}$/`; defaults to `#FB6107`
- `status`: `'published'` items appear on homepage; `'draft'` items are hidden from public

### Homepage Display Rule
Only `CASE_STUDIES` with `status === 'published'` are shown in the homepage grid. If none are published, all 3 slots render as premium placeholder cards.

---

## Entity: Testimonial

**Export**: `TESTIMONIALS`  
**Purpose**: Video testimonials with play button displayed in the homepage testimonials section.

### Current Schema
```js
{
  id: number,
  quote: string,
  author: string,    // ← maps to clientName
  title: string,     // ← maps to clientTitle (role: CEO, Founder, etc.)
  company: string,   // ← maps to clientCompany
  industry: string,
  rating: number,    // 1-5
  photo: string | null,
  status: 'published' | 'draft',
  order: number,
}
```

### Changes Required (additive only)
```js
{
  // ... all existing fields preserved ...
  photo: string | null,         // existing — repurposed as thumbnailUrl fallback
  videoUrl: string | null,      // NEW — mp4/mov/webm blob URL, or YouTube/Vimeo URL
  thumbnailUrl: string | null,  // NEW — separate thumbnail image; if null, auto-derive from video
}
```

**Field aliases used in VideoTestimonialCard**:
- `author` → passed as `clientName` prop
- `title` → passed as `clientTitle` prop  
- `company` → passed as `clientCompany` prop
- `photo` or `thumbnailUrl` → passed as `thumbnailUrl` prop (thumbnailUrl takes precedence)

### Validation Rules
- `quote`: required, max 300 chars
- `author` / `title` / `company`: required strings
- `rating`: integer 1–5
- `videoUrl`: optional; if set, must be a valid URL or blob URL
- `thumbnailUrl`: optional base64 or blob URL
- `status`: `'published'` items appear on homepage; `'draft'` are hidden

### Homepage Display Rule
Only `TESTIMONIALS` with `status === 'published'` appear. Max 3 displayed. If a published testimonial has no `videoUrl`, the card renders in placeholder mode with camera icon.

---

## Derived / Computed Data

### YouTube Thumbnail Auto-Derivation
When `thumbnailUrl` is null and `videoUrl` contains `youtube.com` or `youtu.be`:
```
thumbnailUrl_computed = `https://img.youtube.com/vi/{VIDEO_ID}/maxresdefault.jpg`
```
This is computed at render time in `VideoTestimonialCard.jsx`, not stored in mockDashboard.

### Stats Section Data
The 4 stat counters are static i18n-driven values, not from mockDashboard. They live in `en.json` / `ar.json` under `home.stats`:
```json
{
  "home": {
    "stats": {
      "heading": "Built on results, not promises",
      "stat1": { "number": "50+", "numericValue": 50, "label": "Brands Served" },
      "stat2": { "number": "2",   "numericValue": 2,  "label": "Markets Covered" },
      "stat3": { "number": "5+",  "numericValue": 5,  "label": "Years Experience" },
      "stat4": { "number": "98%", "numericValue": 98, "label": "Client Satisfaction" }
    }
  }
}
```
The `numericValue` is used by `CountUp` to drive the animation; the `number` string provides the display suffix (`+`, `%`).

---

## State Transitions

### CaseStudy Status
```
draft → published   (admin sets status in DashboardCaseStudies)
published → draft   (admin reverts)
```
Only `published` CaseStudies render on the public homepage.

### Testimonial Status  
```
draft → published   (admin sets status in DashboardTestimonials)
published → draft   (admin reverts)
```
Only `published` Testimonials render on the public homepage.

---

## mockDashboard.js Changes Summary

| Export | Change Type | Details |
|--------|------------|---------|
| `LOGOS` | No schema change | `image` field already exists; dashboard UI gets upload capability |
| `CASE_STUDIES` | Additive | Add `accentColor: '#FB6107'` to each entry; default for existing entries |
| `TESTIMONIALS` | Additive | Add `videoUrl: null` and `thumbnailUrl: null` to each entry |
