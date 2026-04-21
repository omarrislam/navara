# Component Contract: SectionWrapper (Section)

**Type**: Layout component
**File**: `src/components/layout/Section.jsx`

## Responsibilities

Wrap every page section with consistent vertical padding, max-width container, and
background color based on the `variant` prop.

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `id` | string | No | `undefined` | Anchor ID for in-page navigation links |
| `variant` | `'light'` \| `'white'` \| `'blue'` \| `'gradient'` | No | `'white'` | Background color variant |
| `paddingY` | string | No | `'py-24'` | Tailwind padding class override |
| `className` | string | No | `''` | Additional classes on the outer element |
| `children` | ReactNode | Yes | — | Section content |

## Variant Backgrounds

| Variant | Background |
|---|---|
| `white` | `#FFFFFF` |
| `light` | `#F9FAFB` (`bg-navara-light`) |
| `blue` | `#001192` (`bg-navara-blue`) with white text |
| `gradient` | `linear-gradient(135deg, #001192, #06AED5)` with white text |

## Behavior Contracts

- Renders as `<section>` element.
- Inner container: `max-w-[1200px] mx-auto px-6 md:px-8`.
- `blue` and `gradient` variants automatically set `text-white` on the container.
- `id` prop MUST be forwarded to the `<section>` element for anchor navigation.
