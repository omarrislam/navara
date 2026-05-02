# Contract: RiskReversal

**File**: `frontend/src/components/ui/RiskReversal.jsx`

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `onCtaClick` | function | no | scrolls to `#contact` | Called when CTA button is activated |

## i18n Keys Used

```
homeV2.riskReversal.sectionHeading
homeV2.riskReversal.primary.body
homeV2.riskReversal.primary.cta
homeV2.riskReversal.guarantee.heading
homeV2.riskReversal.guarantee.body
homeV2.riskReversal.guarantee.badge     ("90-Day Guarantee")
```

## Visual Spec

- Background: `bg-primary-dark-blue` with `public/brand/bg-dark-picton.jpg` overlay at 15% opacity
- Text color: white throughout
- Section padding: `py-24`

**Section heading:**
- `font-handicrafts font-black text-white text-center`, `clamp(2rem, 5vw, 3.5rem)`

**2-column layout** on desktop (`lg:grid lg:grid-cols-2 gap-12 max-w-[1000px] mx-auto`):
- Left: Primary consultation offer
- Right: 90-day guarantee

**Emphasis text** (inline with special styling):
- "90 days" / "90 يوم": `font-handicrafts font-bold text-primary-cyan`
- "completely free" / "مجانًا تمامًا": `font-somar font-bold text-primary-cyan`

**Primary CTA button** (oversized):
- Padding: `px-12 py-5`, font-size `clamp(1rem, 2vw, 1.25rem)`
- Background: `bg-white`, color: `text-primary-dark-blue`, `font-somar font-semibold rounded-full`
- Hover: `hover:bg-gradient-to-r hover:from-[#060078] hover:to-[#52379f] hover:text-white`

**90-Day Guarantee badge:**
- Circular `w-24 h-24` badge
- Border: `border-2 border-primary-cyan`
- Background: gradient `from-primary-dark-blue to-secondary-purple`
- Text: `font-somar font-bold text-white text-center text-sm`
- Positioned between the two columns on desktop (absolute or order trick), below guarantee heading on mobile

## RTL Behavior

- Column order unchanged (left = offer, right = guarantee) — both sides are independent
- Emphasis text inline styles follow document direction

## Acceptance Criteria

- [ ] Renders on dark background without text clipping
- [ ] Both columns stack vertically on mobile
- [ ] Cyan emphasis rendering visible (not invisible on dark bg)
- [ ] CTA button links to contact section
- [ ] Guarantee badge visible in both LTR and RTL
- [ ] Background image overlay does not obscure text
- [ ] All text from i18n keys
