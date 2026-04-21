# Component Contract: Footer

**Type**: Layout component (appears on all 6 pages)
**File**: `src/components/layout/Footer.jsx`

## Responsibilities

Render a 4-column footer grid with logo/tagline, service links, company links, and
social/contact links. Collapse to 2 columns on tablet and 1 column on mobile. Render
a bottom bar with copyright and ad spend note.

## Props

*(No external props — all content sourced from i18n keys)*

## Column Structure

| Column | Content |
|---|---|
| 1 | Navara logo (44px height) + tagline "integrated growth partner™" + short description |
| 2 | Services links (Brand Presence, Performance Marketing, Integrated Growth, Creative & Content, SEO & Organic) |
| 3 | Company links (About `/about`, Industries `/industries`, How We Work `/how-we-work`, Contact `/contact`) |
| 4 | "Connect" — WhatsApp link (prominent), LinkedIn (external), Instagram (external), email `hello@navara.com` |

## Behavior Contracts

- Background: `#0C0F0A` (`bg-navara-dark`)
- Footer links: `text-gray-400` default; hover `text-navara-turquoise`
- Bottom bar: `© 2026 Navara. All rights reserved.` + micro-note:
  `"Ad spend is separate from management fees unless otherwise agreed in writing."`
- Grid: `grid-cols-4` desktop → `grid-cols-2` tablet → `grid-cols-1` mobile
- WhatsApp link in Column 4 MUST be visually prominent (larger text or icon emphasis)
- All link text MUST be i18n keys

## Accessibility

- `<footer>` landmark element
- All external links: `target="_blank" rel="noopener noreferrer"` with visually hidden
  "opens in new tab" text or `aria-label`
