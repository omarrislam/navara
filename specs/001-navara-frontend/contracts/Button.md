# Component Contract: Button

**Type**: Reusable UI primitive
**File**: `src/components/ui/Button.jsx`

## Responsibilities

Render one of three button variants with consistent style, hover animation, and
accessibility attributes.

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `variant` | `'primary'` \| `'secondary'` \| `'whatsapp'` | No | `'primary'` | Visual style |
| `size` | `'md'` \| `'sm'` | No | `'md'` | `md` = `px-8 py-4`; `sm` = `px-5 py-2` |
| `href` | string | No | `undefined` | If set, renders as `<a>` instead of `<button>` |
| `external` | boolean | No | `false` | If `true` and `href` set: adds `target="_blank" rel="noopener noreferrer"` |
| `onClick` | function | No | `undefined` | Click handler (ignored when `href` is set) |
| `disabled` | boolean | No | `false` | Disables interaction; applies reduced opacity |
| `children` | ReactNode | Yes | — | Button label / content |
| `className` | string | No | `''` | Additional Tailwind classes |
| `ariaLabel` | string | No | `undefined` | Overrides implicit label |

## Variant Styles

**primary** (`bg-navara-orange text-white rounded-md font-glancyr font-semibold`):
- Hover: `bg-[#E55506] translate-y-[-2px] shadow-lg shadow-orange-500/30`
- Transition: `all 0.3s ease`

**secondary** (`border-2 border-white text-white rounded-md font-glancyr font-semibold`):
- Hover: `bg-white text-navara-blue`
- Transition: `all 0.3s ease`

**whatsapp** (`bg-[#25D366] text-white rounded-md font-semibold flex items-center gap-2`):
- Prepends WhatsApp icon (Lucide `MessageCircle` or custom SVG)
- Hover: `bg-[#1ebe57] translate-y-[-2px]`

## Behavior Contracts

- When rendered as `<a>` (href provided): MUST NOT add `onClick` behavior.
- `disabled` state: pointer-events-none + `opacity-50`.
- Hover animations MUST be suppressed when `prefers-reduced-motion: reduce`.
