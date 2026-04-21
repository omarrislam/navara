# Contract: Button

**File**: `frontend/src/components/ui/Button.jsx`
**Kind**: Rewrite of existing component (API preserved).

## Purpose

A single button implementation used everywhere on the home page (hero CTAs, services CTA, case-study CTA, `CTABanner`, footer-adjacent). Post-pass-three, every instance shows a coloured sweep-fill + label lift + trailing arrow on hover, with `prefers-reduced-motion` falling back to the pre-pass translate-y + shadow behaviour.

## Props (PropTypes)

```js
Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'whatsapp']),
  size: PropTypes.oneOf(['md', 'sm']),
  href: PropTypes.string,
  calLink: PropTypes.string,
  external: PropTypes.bool,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  ariaLabel: PropTypes.string,
}

Button.defaultProps = {
  variant: 'primary',
  size: 'md',
  external: false,
  disabled: false,
  className: '',
}
```

## Render structure

```text
motion.<a|button> parent (whileHover="hover")
└── relative overflow-hidden wrapper
    ├── sweep fill span (absolute, inset-0, variants: start={x: -101% or +101%}, hover={x: 0})
    └── label group (relative z-10, inline-flex items-center gap-2)
        ├── [whatsapp variant only] MessageCircle icon (leading, static)
        ├── children (motion.span, variants: { hover: { y: -2 } })
        └── arrow span (motion.span, variants: { start: { opacity: 0, x: -8|+8 }, hover: { opacity: 1, x: 0 } })
            └── ArrowRight icon (lucide-react, size 18)
```

The `motion.<a|button>` parent element is selected at render time based on `calLink` / `href` presence, matching the pre-pass conditional. `data-cal-link` and `target="_blank"` handling are preserved byte-for-byte.

## Motion specifics

- Sweep duration: 450ms, ease cubic-bezier `[0.7, 0, 0.3, 1]`.
- Label lift duration: 300ms, ease `easeOut`, `y: 0 → -2`.
- Arrow fade+slide duration: 300ms, ease `easeOut`, starts with parent hover (no delay).
- All three sub-animations share the parent's `whileHover` trigger, so exit reverses cleanly.

## Reduced-motion behaviour

When `useReducedMotion()` returns true:
- Sweep layer is not rendered (conditional `{!reduced && <motion.span ...sweep />}`).
- Label is a plain `<span>` (no motion).
- Arrow is rendered only on hover via CSS `group-hover:opacity-100` without motion — OR is omitted entirely; decision: **omit** the arrow under reduced motion so no decoration appears/disappears.
- Hover effect collapses to the pre-pass behaviour: `hover:-translate-y-0.5 + hover:shadow-lg` (kept via an alternate class string branch).

## RTL behaviour

- Sweep `variants.start = { x: '101%' }` when `i18n.language === 'ar'`.
- Arrow `variants.start = { x: 8 }` (positive) when RTL. The arrow sits at the end of the label (logical end), which Tailwind `gap-2` + default flex order handles correctly in RTL.
- Optional: swap `ArrowRight` for `ArrowLeft` under RTL. **Decision**: keep `ArrowRight` and rely on the document's `dir="rtl"` to flip its visual direction automatically via CSS logical properties on the icon wrapper, using `scale-x-[-1]` conditional class when RTL. This avoids a second icon import.

## Focus / keyboard a11y

- `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2` preserved.
- `ring-offset-navara-orange` on primary; `ring-offset-navara-blue` on secondary (matches surrounding context).
- Sweep layer is `aria-hidden="true"` and `pointer-events-none`, so tab focus and click hit-testing are unaffected.

## Contract tests (manual)

- [ ] **Primary variant**: hover shows blue sweep L→R, label lifts, white arrow slides in trailing.
- [ ] **Secondary variant**: hover shows white sweep, label inverts from white to blue, arrow slides in.
- [ ] **WhatsApp variant**: hover shows darker-green sweep, WhatsApp icon stays leading, trailing arrow slides in.
- [ ] **Focus via keyboard**: ring renders; sweep does NOT trigger on focus (only on hover).
- [ ] **Disabled**: `opacity-50 pointer-events-none` is applied; hover does nothing.
- [ ] **Reduced motion**: hover produces only translate-y + shadow; no sweep, no arrow.
- [ ] **RTL (Arabic)**: sweep enters from right; arrow slides from the right side.
- [ ] **No width change**: measure button width at rest and mid-sweep — must be identical.
