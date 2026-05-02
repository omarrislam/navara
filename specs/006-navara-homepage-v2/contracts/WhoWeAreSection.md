# Contract: WhoWeAreSection

**File**: `frontend/src/components/ui/WhoWeAreSection.jsx`

## Props

None (all content from i18n).

## i18n Keys Used

```
homeV2.whoWeAre.sectionHeading
homeV2.whoWeAre.mainHeadline
homeV2.whoWeAre.blocks[0].title
homeV2.whoWeAre.blocks[0].body
homeV2.whoWeAre.blocks[1].title
homeV2.whoWeAre.blocks[1].body
homeV2.whoWeAre.blocks[2].title
homeV2.whoWeAre.blocks[2].body
homeV2.whoWeAre.blocks[3].title
homeV2.whoWeAre.blocks[3].body
```

## Visual Spec

- Background: `bg-white`, with `bg-crystal-water.jpg` at 10% opacity as a decorative overlay (`absolute inset-0 bg-cover bg-center opacity-10 mix-blend-soft-light`)
- Max-width container: `max-w-[1200px] mx-auto px-6`
- Section heading: `font-handicrafts font-semibold`, `clamp(2rem, 4vw, 3rem)`, `text-primary-dark-blue`
- Main headline: `font-handicrafts font-bold`, `clamp(1.75rem, 3.5vw, 2.5rem)`, `text-primary-dark-blue`
- Layout: alternating 2-column (image | text) on desktop `lg:grid lg:grid-cols-2 gap-16`; stacked on mobile
- Odd blocks: image left, text right; even blocks: text left, image right — RTL: mirrored automatically by `dir="rtl"`
- Block card: `bg-white rounded-xl shadow-md p-10 border-s-4 border-primary-cyan`
  - `border-s-4` uses logical property so it's on the correct side in both LTR and RTL
- Block title: `font-somar font-semibold`, `clamp(1.25rem, 2vw, 1.75rem)`, `text-secondary-purple`
- Block body: `font-somar font-normal`, `clamp(0.95rem, 1.5vw, 1.125rem)`, `text-text-gray`, `leading-relaxed`
- Floating gradient orbs: two `absolute` divs with `rounded-full blur-3xl opacity-10`, colors `bg-primary-cyan` and `bg-secondary-purple`

## Animations

- Section heading + main headline: `whileInView` FadeUp, `viewport: { once: true, amount: 0.2 }`
- Content blocks: staggered `whileInView` FadeUp, 0.1s delay between each block

## Acceptance Criteria

- [ ] Exactly 4 blocks rendered
- [ ] Alternating layout on desktop, stacked on mobile
- [ ] `border-s-4` appears on the correct side in both LTR and RTL
- [ ] Background image overlay renders without hiding text
- [ ] All text from i18n keys
