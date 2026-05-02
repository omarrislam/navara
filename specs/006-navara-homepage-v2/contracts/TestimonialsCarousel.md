# Contract: TestimonialsCarousel

**File**: `frontend/src/components/ui/TestimonialsCarousel.jsx`

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `testimonials` | array of Testimonial | yes | — | See data-model.md |
| `autoPlayInterval` | number (ms) | no | 5000 | Auto-advance interval |

## i18n Keys Used

```
homeV2.testimonials.sectionHeading
homeV2.testimonials.sectionSubheading
```

## Visual Spec

- Background: subtle gradient `from-[#c6cbe1]/10 to-[#ffa5cd]/10`
- Section padding: `py-24`
- Section headings: centered, `font-handicrafts`

**Card:**
- `bg-white rounded-[20px] p-12 shadow-[0_10px_40px_rgba(0,0,0,0.1)]`
- Max-width: `max-w-[600px] mx-auto`
- Quote icon (decorative): large `"` character, `text-[120px] text-primary-cyan/20 absolute -top-4 start-6 font-serif leading-none`
- Quote text: `font-somar font-normal italic text-text-dark`, `clamp(1rem, 2vw, 1.25rem)`, `leading-[1.8]`
- Client row: `flex items-center gap-4 mt-8`
  - Photo: `w-16 h-16 rounded-full object-cover`
  - Initials fallback: `w-16 h-16 rounded-full bg-primary-cyan text-white font-somar font-bold text-xl flex items-center justify-center`
  - Name: `font-somar font-semibold text-text-dark text-lg`
  - Title: `font-somar font-normal text-text-gray text-base`
- Results badge (when present): `absolute top-6 end-6 bg-gradient-to-r from-[#060078] to-[#03c9e0] text-white text-sm font-somar font-semibold px-3 py-1 rounded-full`

**Controls:**
- Arrow buttons: `w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center`, hover `border-primary-cyan text-primary-cyan`
- Dot indicators: `w-3 h-3 rounded-full bg-gray-200`, active `bg-gradient-to-r from-[#060078] to-[#03c9e0]`
- Arrows hidden when only 1 testimonial

## State & Behavior

- `activeIndex`: 0-based integer, wraps circularly
- Auto-play: advances every `autoPlayInterval` ms; pauses on `mouseenter`, resumes on `mouseleave`
- Card transition: Framer Motion `AnimatePresence` with `opacity: 0, x: 50` → `opacity: 1, x: 0` (RTL: `x: -50` → `x: 0`)

## Acceptance Criteria

- [ ] Renders with 1 testimonial (no arrows shown, no auto-play)
- [ ] Auto-play pauses on hover
- [ ] Arrow navigation wraps correctly (last → first, first → last)
- [ ] Results badge absent when `resultsBadge` is null
- [ ] Initials fallback shown when `clientPhoto` is null
- [ ] All heading text from i18n
- [ ] RTL: entrance animation direction flipped
