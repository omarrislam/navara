# Research: Navara Frontend Website

**Feature**: `001-navara-frontend`
**Date**: 2026-04-13
**Input**: `specs/001-navara-frontend/spec.md`, `docs/navara_frontend_spec.md`

---

## Decision 1: Form Handler — Formspree vs EmailJS

**Decision**: Use **Formspree** as the contact form handler.

**Rationale**:
- Formspree offers a React-friendly `@formspree/react` SDK with a `useForm` hook that
  integrates cleanly with React Hook Form via a custom `onSubmit` handler.
- Free tier supports 50 submissions/month with spam filtering — sufficient for MVP
  and initial launch.
- No API key stored in client code (only a form endpoint ID, not a secret).
- Formspree's endpoint is a simple POST to `https://formspree.io/f/{formId}` — easy
  to swap for EmailJS without changing the form field structure.
- EmailJS requires storing a service ID, template ID, and public key in client code
  (all visible in browser), which is acceptable but slightly less clean than Formspree's
  opaque endpoint ID approach.

**Alternatives considered**:
- EmailJS v4: Valid option, React SDK available. Slightly more setup (template creation
  in dashboard required). Would work equally well — can be substituted without changing
  the form field spec.
- Custom backend endpoint: Explicitly out of scope per Principle IV (Frontend-Only Scope).

**Implementation note**: The actual Formspree form ID will be configured via a `.env`
variable (`VITE_FORMSPREE_FORM_ID`). The form field names in `spec.md` map directly to
Formspree field names.

---

## Decision 2: Booking Link Provider

**Decision**: Use a **placeholder URL** (`#book-a-call`) for all "Book a Call" buttons
in the MVP, with a `TODO` comment. The actual Calendly (or equivalent) link will be
substituted before launch without code changes — just an env variable or config constant.

**Rationale**: The booking platform choice (Calendly, TidyCal, Acuity, etc.) is a
business decision not yet made. Abstracting it behind a single constant
(`VITE_BOOKING_URL` in `.env`) means zero code changes when the link is provided.

**Implementation note**: Define `const BOOKING_URL = import.meta.env.VITE_BOOKING_URL || '#'`
in a `src/config/links.js` file. All CTAs import from this file.

---

## Decision 3: Sherika Arabic Glyph Support

**Decision**: **Verify Sherika Arabic glyph coverage during font setup**. If coverage is
incomplete, apply a CSS `unicode-range` split: Sherika for Latin, and a high-quality
system Arabic fallback (`'Noto Sans Arabic', 'Arabic Typesetting', sans-serif`) for
Arabic characters.

**Rationale**: Sherika is listed in the spec as the body font supporting Arabic glyphs,
but this must be confirmed against the actual `.otf` files in `navara_assets/Fonts/Sherika/`.
If the font file contains Arabic Unicode blocks (U+0600–U+06FF), full support is confirmed.
If not, a system fallback preserving readability in AR mode is the correct approach.

**Implementation note**: During font setup (Task T004), open the Sherika Regular `.otf`
in a font tool or use `pyftsubset --unicodes=U+0600-06FF` to test coverage. Add the
`unicode-range` descriptor in `@font-face` accordingly.

---

## Decision 4: RTL Implementation Strategy

**Decision**: Use **CSS logical properties** for all directional spacing and use Tailwind's
`rtl:` variant for flip-specific overrides.

**Rationale**:
- Tailwind CSS v3 supports the `rtl:` and `ltr:` variants natively (requires
  `experimental: { optimizeUniversalDefaults: true }` or the `dir` strategy in config).
- CSS logical properties (`margin-inline-start`, `padding-inline-end`, etc.) automatically
  flip in RTL context without extra class names.
- For flex layouts, `flex-row` automatically becomes `flex-row-reverse` effect in RTL
  when using `dir="rtl"` — no extra classes needed for most grid reversals.
- The `<html dir="rtl">` attribute is set by the i18next language change handler watching
  `i18n.language`.

**Implementation note**: In `App.jsx`, add a `useEffect` that watches `i18n.language` and
sets `document.documentElement.dir` and `document.documentElement.lang` accordingly.

---

## Decision 5: Animation prefers-reduced-motion Strategy

**Decision**: Use a **custom `useReducedMotion` hook** (wrapping Framer Motion's
`useReducedMotion`) to provide a project-wide animation variant toggle.

**Rationale**:
- Framer Motion exports `useReducedMotion()` which returns `true` when the OS/browser
  has `prefers-reduced-motion: reduce` set.
- A thin wrapper hook returns a `motionVariants` object: when reduced motion is active,
  all initial/animate/exit values collapse to `{ opacity: 1, y: 0 }` (instant state).
- The `FadeUp.jsx` reusable animation wrapper uses this hook, meaning all page content
  automatically respects the preference without per-component code.

---

## Decision 6: Code Splitting Strategy

**Decision**: Use `React.lazy` + `Suspense` for **all 6 route-level page components**.
Shared components (Navbar, Footer, CTABanner) are NOT lazy-loaded — they appear on every
page and would only add latency.

**Rationale**: Route-level splitting is the minimal effective strategy for a 6-page SPA.
Each page bundle will be approximately 20–40KB gzipped. A simple `<Suspense fallback={null}>` 
wrapper at the router level is sufficient — no loading spinner needed for fast connections.

---

## Decision 7: i18n File Structure

**Decision**: Use **flat key structure** with page-level namespacing in a single JSON file
per locale (not separate namespace files per page).

**Rationale**: With 6 pages and a limited translation surface, namespace splitting adds
file management overhead without benefit. A flat `en.json` / `ar.json` with keys like
`nav.services`, `home.hero.h1`, `contact.form.fullName` is sufficient and easier to
maintain for a single developer.

**Key naming convention**: `{page}.{section}.{element}` — e.g., `home.hero.h1`,
`services.card1.title`, `contact.form.marketLabel`.

---

## Decision 8: Tailwind Design Token Configuration

**Decision**: Extend `tailwind.config.js` with all 8 Navara color tokens as named colors,
and register the two custom fonts as font families.

**Configuration**:
```js
// tailwind.config.js (extend section)
colors: {
  'navara-blue': '#001192',
  'navara-orange': '#FB6107',
  'navara-turquoise': '#06AED5',
  'navara-white': '#FFFFFF',
  'navara-dark': '#0C0F0A',
  'navara-light': '#F9FAFB',
},
fontFamily: {
  glancyr: ['Glancyr', 'sans-serif'],
  sherika: ['Sherika', 'sans-serif'],
},
```

This allows `text-navara-blue`, `bg-navara-orange`, `font-glancyr` etc. as utility
classes — keeping JSX clean and aligned with the design system token names.

---

## Summary of Resolved Unknowns

| Unknown | Resolution |
|---|---|
| Form handler | Formspree (env-configured, swappable) |
| Booking link | Env variable `VITE_BOOKING_URL`, placeholder `#` in MVP |
| Sherika Arabic support | Verify during font setup; unicode-range fallback if needed |
| RTL strategy | CSS logical properties + Tailwind `rtl:` variants |
| Reduced motion | `useReducedMotion` hook + FadeUp wrapper |
| Code splitting | React.lazy per route only |
| i18n structure | Single flat JSON per locale, page-scoped key names |
| Tailwind tokens | Extend config with all 8 color tokens + 2 font families |
