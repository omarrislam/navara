# Component Contract: CTABanner

**Type**: Reusable UI component (appears on 5 of 6 pages — all except Contact)
**File**: `src/components/ui/CTABanner.jsx`

## Responsibilities

- Render a full-width gradient section (`#001192 → #06AED5`)
- Display a page-specific H2 heading and optional supporting copy
- Render a primary "Book a Call" orange button and a "Send Inquiry on WhatsApp" button
- Apply Framer Motion entrance animation on scroll

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `headingKey` | string | Yes | — | i18n key for the H2 text (varies per page) |
| `bodyKey` | string | No | `undefined` | i18n key for optional supporting paragraph |
| `primaryCtaKey` | string | No | `'common.cta.bookCall'` | i18n key for primary button label |
| `secondaryCtaKey` | string | No | `'common.cta.whatsapp'` | i18n key for secondary button label |

## Behavior Contracts

- MUST render with gradient background `linear-gradient(135deg, #001192, #06AED5)`.
- Primary button MUST use the Orange CTA style; link MUST point to `BOOKING_URL` from
  `src/config/links.js`.
- Secondary button MUST use the WhatsApp CTA style; link MUST be the WhatsApp deep link
  from `src/config/links.js`.
- Framer Motion `whileInView` entrance: `opacity: 0, y: 30` → `opacity: 1, y: 0`,
  duration `0.6s`, `viewport: { once: true, amount: 0.2 }`.
- MUST be disabled / not rendered when parent page is `/contact`.

## Accessibility

- Section landmark: `<section aria-label="Call to action">`
- Buttons: descriptive `aria-label` if icon-only (not applicable here — text buttons)
