# Contract: HeroSection

**File**: `frontend/src/components/ui/HeroSection.jsx`

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `onCtaClick` | function | no | scrolls to `#contact` | Called when CTA button is activated |

## i18n Keys Used

```
homeV2.hero.eyebrow
homeV2.hero.h1
homeV2.hero.subheadline
homeV2.hero.cta
homeV2.hero.ctaSubtext
```

## Visual Spec

- Full viewport height (`100vh`)
- Background image: `public/brand/bg-blue-wave.jpg`, `background-size: cover`, `background-position: center`
- Gradient overlay: `linear-gradient(135deg, rgba(6,0,120,0.7) 0%, rgba(82,55,159,0.5) 100%)`
- Content centered via flex
- Eyebrow: `font-somar text-sm uppercase tracking-widest text-primary-cyan`
- H1: `font-handicrafts font-bold` with `clamp(2.5rem, 6vw, 4.5rem)`, white, max-width 900px
- Subheadline: `font-somar font-normal text-white/90`, `clamp(1rem, 2vw, 1.5rem)`, max-width 700px
- CTA button: gradient `from-[#060078] via-[#52379f] to-[#ffa5cd]`, pill shape (`rounded-full`), shadow `rgba(3,201,224,0.3)`
- CTA subtext: `font-somar text-sm text-white/70`
- Padding: `pt-[100px] pb-[100px]`

## Animations

All variants wrap in `useReducedMotion` check — if reduced motion, `transition: { duration: 0 }`.

- Eyebrow: `opacity: 0, y: 20` → `opacity: 1, y: 0` at 0.4s delay
- H1: `opacity: 0, y: 30` → `opacity: 1, y: 0` at 0.6s delay
- Subheadline: `opacity: 0, y: 30` → `opacity: 1, y: 0` at 0.8s delay
- CTA group: `opacity: 0, scale: 0.95` → `opacity: 1, scale: 1` at 1.0s delay

## RTL Behavior

- Text alignment: `text-start` (inherits RTL direction from `<html dir="rtl">`)
- CTA subtext remains centered
- No asymmetric elements to mirror

## Acceptance Criteria

- [ ] Renders without error when `bg-blue-wave.jpg` is missing (solid `bg-primary-dark-blue` fallback)
- [ ] CTA button links to contact section
- [ ] All text comes from i18n keys (no hardcoded strings)
- [ ] Reduced motion: no entrance animation, content immediately visible
- [ ] Visible at 320px mobile without horizontal overflow
