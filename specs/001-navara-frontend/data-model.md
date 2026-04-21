# Data Model: Navara Frontend Website

**Feature**: `001-navara-frontend`
**Date**: 2026-04-13

This document defines the logical entities and their attributes for the Navara frontend
application. Since this is a frontend-only SPA, there is no database schema — entities
here describe the data structures passed between components via props and translation files.

---

## Entity: Page

Represents one of the six routed views.

| Field | Type | Required | Notes |
|---|---|---|---|
| `route` | string | Yes | URL path: `/`, `/about`, `/services`, `/industries`, `/how-we-work`, `/contact` |
| `titleEN` | string | Yes | `<title>` tag value in English |
| `titleAR` | string | Yes | `<title>` tag value in Arabic |
| `descriptionEN` | string | Yes | Meta description in English (< 160 chars) |
| `descriptionAR` | string | Yes | Meta description in Arabic |
| `ogImage` | string | Yes | Path to hero brand image for Open Graph |
| `canonicalUrl` | string | Yes | Full canonical URL |
| `sections` | Section[] | Yes | Ordered list of sections on this page |

**State transitions**: None — pages are static.

---

## Entity: Section

A content block within a page.

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | Yes | Anchor ID (e.g., `hero`, `services-snapshot`, `faq`) |
| `variant` | enum | Yes | `light` \| `white` \| `blue` \| `gradient` — drives background color |
| `paddingY` | string | No | Default `py-24`; override for hero sections (`py-32`, `min-h-screen`) |
| `children` | ReactNode | Yes | Section content |

---

## Entity: Service

One of six marketing service offerings.

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | Yes | Slug: `brand-presence`, `performance-marketing`, `integrated-growth`, `creative-content`, `seo-organic`, `extended-support` |
| `titleKey` | i18nKey | Yes | Translation key for display title |
| `bodyKey` | i18nKey | Yes | Translation key for description paragraph |
| `includedKey` | i18nKey | No | Translation key for included items list |
| `icon` | LucideIconName | Yes | Lucide icon name (e.g., `BarChart2`, `Target`, `Layers`) |

**Constraint**: No price, package tier name, or rate information on any Service entity.

---

## Entity: Industry

One of seven industry verticals Navara serves.

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | Yes | Slug: `healthcare`, `ecommerce`, `recurring-services`, `real-estate`, `automotive`, `specialized-retail`, `multi-branch` |
| `titleKey` | i18nKey | Yes | Translation key for industry name |
| `bodyKey` | i18nKey | Yes | Translation key for description |
| `icon` | LucideIconName | Yes | Lucide icon: `Heart`, `ShoppingCart`, `RefreshCw`, `Building2`, `Car`, `Store`, `GitBranch` |

---

## Entity: ProcessStep

One of five steps in the Navara working process.

| Field | Type | Required | Notes |
|---|---|---|---|
| `number` | string | Yes | Display number: `01`–`05` |
| `titleKey` | i18nKey | Yes | Translation key for step title |
| `bodyKey` | i18nKey | Yes | Translation key for step body |
| `animationDelay` | number | No | Framer Motion stagger delay in seconds |

---

## Entity: FAQItem

A single FAQ question/answer pair.

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | Yes | Unique slug (e.g., `faq-who-we-help`) |
| `questionKey` | i18nKey | Yes | Translation key for question text |
| `answerKey` | i18nKey | Yes | Translation key for answer text |
| `defaultOpen` | boolean | No | Default: `false` |

**State**: `isOpen` (boolean) — local component state, not persisted.

---

## Entity: ContactInquiry

Data collected and submitted via the contact form.

| Field | Type | Required | Validation |
|---|---|---|---|
| `fullName` | string | Yes | Non-empty, min 2 chars |
| `businessName` | string | Yes | Non-empty |
| `market` | enum | Yes | `egypt` \| `ksa` \| `both` \| `other` |
| `industry` | enum | No | `healthcare` \| `ecommerce` \| `service-business` \| `real-estate` \| `automotive` \| `retail` \| `multi-branch` \| `other` |
| `primaryGoal` | enum | No | `brand-presence` \| `lead-generation` \| `integrated-growth` \| `creative-execution` \| `not-sure` |
| `servicesOfInterest` | string[] | No | Multi-select: `brand-presence`, `performance-marketing`, `integrated-growth`, `creative-production`, `seo`, `other` |
| `budgetRange` | enum | No | `under-1k` \| `1k-3k` \| `3k-6k` \| `6k-plus` \| `prefer-not-to-say` |
| `whatsappNumber` | string | Yes | Tel format with country code; non-empty |
| `email` | string | No | Valid email format if provided |
| `briefNote` | string | No | Free text, max 1000 chars |

**State transitions**:
- `idle` → `submitting` (on form submit)
- `submitting` → `success` (on Formspree 200 response)
- `submitting` → `error` (on Formspree non-200 or network failure)

---

## Entity: TranslationKey

A named string in the i18n system with EN and AR values.

| Field | Type | Notes |
|---|---|---|
| `key` | string | Dot-notated path: `{page}.{section}.{element}` |
| `en` | string | English value |
| `ar` | string | Arabic value |

**Key naming convention**:

```
nav.links.services
nav.cta.bookCall
home.hero.h1
home.hero.body
home.services.card1.title
contact.form.fullName
contact.form.marketLabel
contact.form.submitButton
contact.success.message
contact.error.message
footer.tagline
footer.copyright
footer.adSpendNote
```

---

## Entity: CTABannerContent

Per-page content for the reusable CTA Banner component.

| Field | Type | Required | Notes |
|---|---|---|---|
| `headingKey` | i18nKey | Yes | Page-specific H2 translation key |
| `bodyKey` | i18nKey | No | Optional supporting copy translation key |
| `primaryCtaKey` | i18nKey | Yes | Default: `common.cta.bookCall` |
| `secondaryCtaKey` | i18nKey | Yes | Default: `common.cta.whatsapp` |

---

## Entity: NavigationItem

A link in the site navigation.

| Field | Type | Required | Notes |
|---|---|---|---|
| `labelKey` | i18nKey | Yes | Translation key for link text |
| `href` | string | Yes | Route path or anchor (`/services`, `/#faq`) |
| `isActive` | boolean | No | Derived from current route — not stored |

**Navigation order**: Services → About → Industries → How We Work → FAQs (anchor `/#faq`) → Contact
