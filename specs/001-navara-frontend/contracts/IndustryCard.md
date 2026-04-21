# Component Contract: IndustryCard

**Type**: Reusable UI card
**File**: `src/components/ui/IndustryCard.jsx`

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `titleKey` | string | Yes | — | i18n key for industry name (H3) |
| `bodyKey` | string | Yes | — | i18n key for description |
| `icon` | LucideIcon | Yes | — | Lucide icon component |
| `animationDelay` | number | No | `0` | Framer Motion stagger delay |

## Behavior Contracts

- Card style: `bg-white border-t-4 border-navara-turquoise rounded-xl shadow-sm`
- Icon default color: `text-navara-turquoise`; hover: `text-navara-orange`
- H3 color: `text-navara-blue`
- Hover: card lifts `translateY(-8px)` + `shadow-xl`, icon color transitions to orange
- Framer Motion: `whileInView` fade-up with stagger delay
