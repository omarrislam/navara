# Component Contract: ServiceCard

**Type**: Reusable UI card
**File**: `src/components/ui/ServiceCard.jsx`

## Responsibilities

Display a single service offering with an icon, title, body, and optional included-items list.

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `titleKey` | string | Yes | — | i18n key for card title (H3) |
| `bodyKey` | string | Yes | — | i18n key for description paragraph |
| `includedKey` | string | No | `undefined` | i18n key for included items (rendered as list) |
| `icon` | LucideIcon | Yes | — | Lucide icon component (passed as component reference) |
| `animationDelay` | number | No | `0` | Framer Motion stagger delay in seconds |

## Behavior Contracts

- Card style: `bg-white border-t-4 border-navara-turquoise rounded-xl shadow-sm`
- Padding: `p-8`
- H3 color: `text-navara-blue`; body color: `text-[#555]`
- Icon: Lucide icon, color `text-navara-turquoise`, size 28px
- Hover: `translateY(-8px)` + `shadow-xl`, transition `0.3s ease`
- Framer Motion: `whileInView` fade-up with `animationDelay`
- MUST NOT display any price, rate, or package tier name.
