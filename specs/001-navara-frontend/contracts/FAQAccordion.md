# Component Contract: FAQAccordion

**Type**: Reusable UI component
**File**: `src/components/ui/FAQAccordion.jsx`

## Responsibilities

Render a list of FAQ items as an accessible accordion with smooth Framer Motion
expand/collapse animation.

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | FAQItem[] | Yes | — | Array of `{ id, questionKey, answerKey }` objects |

## FAQItem Shape

```js
{
  id: string,           // unique key
  questionKey: string,  // i18n key for question
  answerKey: string,    // i18n key for answer
}
```

## Behavior Contracts

- Only one item can be open at a time (accordion pattern — not multi-expand).
- Expand/collapse animation: Framer Motion `layout` animation on answer container,
  `AnimatePresence` for mount/unmount.
- Question row: `cursor-pointer`, chevron icon rotates 180° when open
  (Framer Motion `rotate` transform).
- MUST be keyboard navigable: Enter/Space toggles open item; arrow keys move focus.
- `aria-expanded` on the trigger button; `aria-controls` pointing to answer panel.
- Reduced motion: collapse to instant show/hide with no layout animation.
