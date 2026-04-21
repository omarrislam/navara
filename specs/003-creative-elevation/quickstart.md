# Quickstart: Creative & Animation Elevation

**Feature**: 003-creative-elevation  
**Date**: 2026-04-18

---

## Development Setup

No new dependencies are required. The existing project already has:
- `framer-motion` — all animation primitives
- `lucide-react` — icons (Camera, Play, X, ChevronDown, etc.)
- `react-i18next` — all string translations
- Tailwind CSS v4 — all utility classes

```bash
cd frontend
npm install       # no changes needed
npm run dev       # starts Vite dev server at http://localhost:5173
```

---

## Implementation Order

Work in this order to avoid broken intermediate states:

### Step 1 — Data & CSS Foundation
1. Update `mockDashboard.js` — add `accentColor` to `CASE_STUDIES`, add `videoUrl` + `thumbnailUrl` to `TESTIMONIALS`
2. Add CSS keyframes to `globals.css` — `marqueeScroll`, `shimmer`, `.clip-reveal`
3. Update `en.json` and `ar.json` — hero copy changes, stats section keys

### Step 2 — New Animation Utilities
4. Create `CountUp.jsx`
5. Create `RevealText.jsx`
6. Create `MagneticHover.jsx`
7. Create `ParallaxSection.jsx`

### Step 3 — New UI Components
8. Create `LogosMarquee.jsx`
9. Create `CaseStudyCard.jsx`
10. Create `VideoLightbox.jsx`
11. Create `VideoTestimonialCard.jsx`
12. Create `SectionDivider.jsx`

### Step 4 — Modify Existing Components
13. Update `ServiceCard.jsx` — background icon, number badge, accent border
14. Update `ProcessStep.jsx` — animated SVG connector, vertical mobile timeline
15. Update `StatCounter.jsx` — replace with CountUp
16. Update `Navbar.jsx` — glassmorphism scroll state, mobile slide-in
17. Update `Footer.jsx` — logo watermark, social icons

### Step 5 — Wire Up Home.jsx
18. Update hero section — new H1 structure, orbs background, scroll indicator
19. Replace logos section with `<LogosMarquee>`
20. Insert stats section between Why Navara and How We Work
21. Replace case study placeholders with `<CaseStudyCard>`
22. Replace testimonial cards with `<VideoTestimonialCard>`

### Step 6 — Dashboard Updates
23. Update `DashboardLogos.jsx` — image upload per row
24. Update `DashboardCaseStudies.jsx` — image upload + `accentColor` picker
25. Update `DashboardTestimonials.jsx` — video URL/upload, thumbnail, new fields

### Step 7 — Verification
26. Visual check: LTR (EN) at 375px, 768px, 1280px
27. Visual check: RTL (AR) at 375px, 768px, 1280px
28. Test `prefers-reduced-motion` in browser DevTools
29. Test `npm run build` — zero errors
30. Test `npm run lint` — zero errors

---

## Key Files at a Glance

| File | Change | Why |
|------|--------|-----|
| `mockDashboard.js` | Add 2 fields | video + accent data |
| `globals.css` | Add 3 keyframes | marquee, shimmer, reveal |
| `en.json` / `ar.json` | Modify hero, add stats | new copy |
| `Home.jsx` | Heavy edit | hero, stats, all new components |
| `Navbar.jsx` | Glassmorphism + mobile | UX quality |
| `ServiceCard.jsx` | Visual enhancement | design elevation |
| `ProcessStep.jsx` | SVG connector | timeline |
| 9 new component files | Created | all new components |
| 3 dashboard files | Image/video upload | content management |

---

## Testing Checklist

```
[ ] Hero: 2-line headline visible, word stagger animates, orbs visible in bg
[ ] Hero: body paragraph NOT rendered
[ ] Logos: marquee scrolls, pauses on hover, shimmer on empty
[ ] Stats: 4 counters animate on scroll entry
[ ] Case studies: image card renders with overlay OR dark premium placeholder
[ ] Testimonials: play button visible, lightbox opens and closes (ESC + X + backdrop)
[ ] Navbar: glassmorphism activates past 80px scroll
[ ] Navbar mobile: slides from right on mobile
[ ] ServiceCard: bg icon visible, number badge visible, orange left border on hover
[ ] ProcessStep: horizontal on lg+, vertical on mobile
[ ] All: RTL layout correct (marquee dir=ltr override, process steps RTL)
[ ] All: prefers-reduced-motion disables animations
[ ] Build: npm run build — no errors
[ ] Lint: npm run lint — no errors
```

---

## Common Gotchas

**Marquee on RTL pages**: The marquee container must have `dir="ltr"` set explicitly, otherwise the browser's RTL text direction reverses the CSS animation direction.

**Framer Motion `useInView` vs `whileInView`**: For CountUp and RevealText, use `useInView` hook (not `whileInView` prop) so you can imperatively trigger the count animation via `animate()`. `whileInView` doesn't allow imperative animation calls.

**Tailwind v4 opacity modifiers**: `bg-navara-turquoise/20` requires that `navara-turquoise` is defined as a CSS custom property in `@theme`. It already is in `globals.css`. If you see a missing class, verify the `@theme` block is not overridden.

**base64 vs blob URL for videos**: `URL.createObjectURL()` produces a blob URL that only works in the current browser session. Don't store it in `mockDashboard.js` directly — only pass it to the component as a local state value from the dashboard.

**Focus trap in VideoLightbox**: Use `useEffect` + `querySelectorAll('[tabindex], a, button, input'...)` to trap focus. Don't rely on a library for this — it's ~15 lines of native code.
