# Data Model: Navara Homepage v2

**Branch**: `006-navara-homepage-v2` | **Date**: 2026-04-24

All data is static (no backend). Sources: translation keys in `en.json`/`ar.json` or inline mock arrays.

---

## Entities

### ServiceCard

Represents one of three growth service offerings displayed in the Services section.

| Field | Type | Source | Notes |
|---|---|---|---|
| `number` | string | hardcoded (`"01"`, `"02"`, `"03"`) | Displayed as large gradient text |
| `title` | string | i18n key `homeV2.services.cards[n].title` | |
| `body` | string | i18n key `homeV2.services.cards[n].body` | |

**Validation**: All three cards must always be present. No dynamic add/remove.

---

### ProcessStep

Represents one of five sequential engagement steps in the Process Timeline section.

| Field | Type | Source | Notes |
|---|---|---|---|
| `number` | string | hardcoded (`"01"`…`"05"`) | Displayed in gradient circle |
| `title` | string | i18n key `homeV2.process.steps[n].title` | |
| `description` | string | i18n key `homeV2.process.steps[n].description` | |
| `animationDelay` | number | computed from index (`index * 0.15`) seconds | For sequential stagger |

**Validation**: Exactly 5 steps, ordered. No partial renders.

---

### Testimonial

Represents a client testimonial in the carousel.

| Field | Type | Source | Notes |
|---|---|---|---|
| `id` | string | `mockDashboard.js` | Unique per testimonial |
| `quote` | string | `mockDashboard.js` or i18n | Italic display text |
| `clientName` | string | `mockDashboard.js` | |
| `clientTitle` | string | `mockDashboard.js` | e.g. "Founder, Company X" |
| `clientPhoto` | string \| null | `mockDashboard.js` | URL or null (shows initials fallback) |
| `resultsBadge` | string \| null | `mockDashboard.js` | e.g. `"+150% Revenue"` — optional |

**Validation**: At least one testimonial required for carousel to render. When `clientPhoto` is null, display client initials in a colored circle. When `resultsBadge` is null, badge is hidden.

**State**: `activeIndex` (integer, 0-based) — component-local state, not persisted.

---

### WhoWeAreBlock

Represents one of four "Who We Are" content blocks.

| Field | Type | Source | Notes |
|---|---|---|---|
| `title` | string | i18n key `homeV2.whoWeAre.blocks[n].title` | |
| `body` | string | i18n key `homeV2.whoWeAre.blocks[n].body` | |
| `imageSlot` | string \| null | TBD (Artboard files from spec) | Optional illustrative graphic |

**Validation**: Exactly 4 blocks. Alternating layout: odd blocks image-left/text-right, even blocks text-left/image-right (reverses in RTL).

---

### FAQItem

Reuses the existing `FAQAccordion` contract. No changes to entity shape.

| Field | Type | Source | Notes |
|---|---|---|---|
| `question` | string | i18n | |
| `answer` | string | i18n | |
| `isOpen` | boolean | component-local state | Only one item open at a time |

---

### PlatformLogo

Represents one platform logo in the logos section.

| Field | Type | Source | Notes |
|---|---|---|---|
| `name` | string | hardcoded | e.g. `"Shopify"` |
| `src` | string | `frontend/public/brand/logos/` | Path to SVG/PNG file |
| `alt` | string | derived from `name` | e.g. `"Shopify logo"` |

**Validation**: Minimum 6 logos. Logo files must exist; missing file shows broken image (no JS error).

---

## State Transitions

### TestimonialsCarousel

```
idle ──[auto-play tick (5s)]──→ advance index
     ──[arrow click]──────────→ advance or retreat index
     ──[mouse enter]──────────→ pause auto-play
     ──[mouse leave]──────────→ resume auto-play
     ──[dot click]────────────→ jump to index
index wraps: 0 ↔ (testimonials.length - 1) circularly
```

### MobileNav

```
closed ──[hamburger click]──→ open (full-screen overlay)
open   ──[nav link click]───→ close + navigate
open   ──[close button]─────→ close
open   ──[Escape key]───────→ close
```

### FAQ Accordion

```
all-closed ──[question click]──→ question N open, all others closed
N-open     ──[question N click]→ all closed
N-open     ──[question M click]→ question M open, N closed
```
