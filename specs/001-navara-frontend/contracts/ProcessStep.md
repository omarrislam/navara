# Component Contract: ProcessStep

**Type**: Reusable UI component
**File**: `src/components/ui/ProcessStep.jsx`

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `number` | string | Yes | — | Display number: `'01'`–`'05'` |
| `titleKey` | string | Yes | — | i18n key for step title |
| `bodyKey` | string | Yes | — | i18n key for step body |
| `isLast` | boolean | No | `false` | If `false`, render connector line after the step |
| `animationDelay` | number | No | `0` | Framer Motion sequential delay in seconds |

## Behavior Contracts

- Step number: `text-navara-orange` large weight (Glancyr Bold)
- Connector line between steps: `bg-navara-turquoise` horizontal line (hidden on mobile)
- Framer Motion: sequential fade + slide-right, triggered by `whileInView`,
  delay = `animationDelay`
- On mobile (< 640px): renders as vertical card stack, no connector lines
