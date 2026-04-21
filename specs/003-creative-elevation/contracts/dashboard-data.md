# Contract: Dashboard → Public Site Data Flow

**Feature**: 003-creative-elevation  
**Date**: 2026-04-18  
**Type**: Internal data contract — how admin dashboard state flows to public-facing homepage components

---

## Overview

The admin dashboard (React pages under `src/pages/dashboard/`) reads from and writes to `mockDashboard.js` exports. The public homepage (`src/pages/Home.jsx`) reads the same data. In this MVP, state is shared through local React state lifted to the dashboard layout, not through a context/store. Future phases will replace with a real API.

---

## Data Flow Diagram

```
Admin Action (upload image/video)
         ↓
DashboardLogos / DashboardCaseStudies / DashboardTestimonials
         ↓ (FileReader → base64, or URL.createObjectURL → blob URL)
mockDashboard.js LOGOS / CASE_STUDIES / TESTIMONIALS (local state copy)
         ↓
Home.jsx reads same data arrays
         ↓
LogosMarquee / CaseStudyCard / VideoTestimonialCard render
```

---

## Contract: DashboardLogos → LogosMarquee

| Dashboard Field | mockDashboard Field | LogosMarquee Prop |
|----------------|--------------------|--------------------|
| Logo name input | `LOGOS[n].name` | `logos[n].name` (alt text) |
| Image file upload | `LOGOS[n].image` (base64 or blob URL) | `logos[n].image` → shown as `<img src>` |
| Order drag handle | `LOGOS[n].order` | `logos` sorted by `order` before passing |
| Type select (client/partner) | `LOGOS[n].type` | `logos[n].type` (client logos in marquee, partner badges in static row) |

**Filtering rule**: Only `type === 'client'` logos go into the marquee. `type === 'partner'` logos go into the static partner badges row below the marquee.

---

## Contract: DashboardCaseStudies → CaseStudyCard

| Dashboard Field | mockDashboard Field | CaseStudyCard Prop |
|----------------|--------------------|--------------------|
| Client name | `CASE_STUDIES[n].client` | `clientName` |
| Industry | `CASE_STUDIES[n].industry` | `industry` |
| Challenge | `CASE_STUDIES[n].challenge` | `challenge` |
| Outcome stat | `CASE_STUDIES[n].outcome` | `outcome` |
| Screenshot upload | `CASE_STUDIES[n].coverImage` (base64 or blob URL) | `imageUrl` |
| Accent color picker | `CASE_STUDIES[n].accentColor` (hex) | `accentColor` |
| Status toggle | `CASE_STUDIES[n].status` | only `'published'` renders on homepage |

**Homepage display rule**: `CASE_STUDIES.filter(c => c.status === 'published').slice(0, 3)`

---

## Contract: DashboardTestimonials → VideoTestimonialCard

| Dashboard Field | mockDashboard Field | VideoTestimonialCard Prop |
|----------------|--------------------|-----------------------------|
| Client name | `TESTIMONIALS[n].author` | `clientName` |
| Client title/role | `TESTIMONIALS[n].title` | `clientTitle` |
| Client company | `TESTIMONIALS[n].company` | `clientCompany` |
| Quote text | `TESTIMONIALS[n].quote` | `quote` |
| Rating (1–5) | `TESTIMONIALS[n].rating` | `rating` |
| Video URL input or file upload | `TESTIMONIALS[n].videoUrl` (URL or blob URL) | `videoUrl` |
| Thumbnail upload | `TESTIMONIALS[n].thumbnailUrl` (base64 or blob URL) | `thumbnailUrl` |
| Status toggle | `TESTIMONIALS[n].status` | only `'published'` renders |

**Homepage display rule**: `TESTIMONIALS.filter(t => t.status === 'published').slice(0, 3)`

---

## Upload Handling Contract

All three dashboard modules follow the same upload pattern:

```js
function handleImageUpload(file, maxBytes, onSuccess, onError) {
  if (file.size > maxBytes) {
    onError(`File too large. Max ${maxBytes / 1024 / 1024}MB.`)
    return
  }
  const accepted = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp']
  if (!accepted.includes(file.type)) {
    onError('Unsupported file type.')
    return
  }
  const reader = new FileReader()
  reader.onload = (e) => onSuccess(e.target.result) // base64 data URL
  reader.readAsDataURL(file)
}

function handleVideoUpload(file, maxBytes, onSuccess, onError) {
  if (file.size > maxBytes) {
    onError(`File too large. Max ${maxBytes / 1024 / 1024}MB.`)
    return
  }
  // Avoid base64 for large files — use blob URL instead
  onSuccess(URL.createObjectURL(file))
}
```

**File size limits**:
| Content Type | Max Size | Storage |
|-------------|----------|---------|
| Logo image | 500 KB | base64 |
| Case study screenshot | 2 MB | base64 |
| Testimonial video | 100 MB | blob URL (not base64) |
| Testimonial thumbnail | 2 MB | base64 |
