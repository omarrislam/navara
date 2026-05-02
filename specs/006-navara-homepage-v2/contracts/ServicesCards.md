# Contract: ServicesCards

**File**: `frontend/src/components/ui/ServicesCards.jsx`

## Props

None (all content from i18n).

## i18n Keys Used

```
homeV2.services.sectionHeading
homeV2.services.cards[0..2].number    (hardcoded "01"/"02"/"03")
homeV2.services.cards[0..2].title
homeV2.services.cards[0..2].body
homeV2.services.ctaText
homeV2.services.ctaButton
```

## Visual Spec

- Section padding: `py-24`
- Section heading: `font-handicrafts font-bold text-center`, `clamp(2rem, 4vw, 3rem)`, `text-primary-dark-blue`
- Card grid: `grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16`

**Card:**
- Min height `min-h-[450px]`, width auto (fills grid cell)
- `bg-white rounded-2xl border border-gray-200 p-10 shadow-md`
- Hover: `hover:-translate-y-2.5 hover:shadow-xl hover:border-primary-cyan hover:border-2 transition-all duration-300`

**Number badge:**
- `font-handicrafts font-black`, `text-[6rem] leading-none`
- Gradient text: `bg-gradient-to-br from-[#060078] via-[#52379f] to-[#ffa5cd] bg-clip-text text-transparent`
- Position: block at top of card

**Card title:**
- `font-somar font-bold`, `clamp(1.25rem, 2vw, 1.75rem)`, `text-primary-dark-blue`, `mt-4 mb-3`

**Card body:**
- `font-somar font-normal`, `clamp(0.875rem, 1.5vw, 1rem)`, `text-text-gray`, `leading-relaxed`

**CTA below cards:**
- Text: `font-somar text-text-gray text-center mt-12`
- Button: primary CTA style (gradient pill)

## Animations

- Cards: staggered `whileInView` FadeUp, `staggerChildren: 0.1`, `viewport: { once: true, amount: 0.15 }`

## Acceptance Criteria

- [ ] Exactly 3 cards rendered
- [ ] Gradient text effect on number visible (not transparent/invisible)
- [ ] Hover lift + cyan border glow works
- [ ] CTA links to contact section
- [ ] Stacks to single column on mobile
- [ ] All text from i18n
