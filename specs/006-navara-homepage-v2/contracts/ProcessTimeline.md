# Contract: ProcessTimeline

**File**: `frontend/src/components/ui/ProcessTimeline.jsx`

## Props

None (all content from i18n).

## i18n Keys Used

```
homeV2.process.sectionHeading
homeV2.process.sectionSubheading
homeV2.process.steps[0..4].title
homeV2.process.steps[0..4].description
homeV2.process.ctaButton
```

## Visual Spec

- Background: `bg-white`
- Section padding: `py-24`
- Section headings: centered, `font-handicrafts`

**Desktop layout** (`lg:` breakpoint):
- 5-column grid with connecting gradient line between step circles
- Step circle: `w-20 h-20 rounded-full border-4 border-white shadow-lg`
  - Background: `bg-gradient-to-br from-[#060078] via-[#52379f] to-[#ffa5cd]`
  - Number: `font-handicrafts font-bold text-white text-4xl`
- Connector line: `h-1 flex-1 bg-gradient-to-r from-[#060078] to-[#03c9e0]`
- Step title: `font-somar font-bold`, `clamp(1rem, 1.5vw, 1.5rem)`, `text-primary-dark-blue`, centered
- Step description: `font-somar font-normal text-text-gray`, `clamp(0.875rem, 1.5vw, 1.125rem)`, `max-w-xs text-center`

**Mobile layout** (below `lg:`):
- Single column, vertically stacked
- Connector line becomes vertical: `w-1 h-8 mx-auto bg-gradient-to-b from-[#060078] to-[#03c9e0]`
- Smaller circles: `w-16 h-16`

**CTA below steps**: gradient pill button, centered.

## Animations

- Each step animates in sequentially on scroll
- `viewport: { once: true, amount: 0.2 }`, stagger delay `index * 0.15s`
- Connector lines draw in after the two adjacent circles animate in

## RTL Behavior

- Desktop: step order remains left-to-right (numbers 01→05 are sequential, not language-semantic)
- Connector gradient direction flips: `from-[#03c9e0] to-[#060078]` in RTL

## Acceptance Criteria

- [ ] 5 steps rendered in correct order
- [ ] Connector lines visible between steps on desktop
- [ ] Vertical layout on mobile
- [ ] Sequential scroll animation triggers correctly
- [ ] CTA links to contact section
- [ ] RTL gradient connector direction correct
