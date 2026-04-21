# Feature Spec: 005 — Visual Identity & Creative Asset Integration Pass

**Type:** Full-site creative overhaul — video hero, brand photography, motion elevation
**Reference:** https://www.digitalgravity.ae/
**Priority:** Critical — client wants 70–80% design/animation parity with the reference while preserving Navara's brand identity
**Constraint:** JavaScript ES2022+, no TypeScript, React 19.2, Framer Motion 12.38, Tailwind CSS v4. All i18n keys preserved. RTL-safe. Mobile-first.

---

## Overview

This pass integrates all brand assets from `navara_assets/Links/` across all six pages and aligns the site's visual language with the Digital Gravity reference: full-bleed video hero, atmospheric photography backdrops, parallax depth layers, cinematic section transitions, and a heavier-weight typographic style. The changes are **page-spanning** — every route receives creative treatment.

### Asset Inventory

| File | Description | Tone |
|------|-------------|------|
| `Video Project 1.mp4` | Architectural/city motion reel, dark mood | Hero-grade, cinematic |
| `Video Project.mp4` | Secondary motion reel, slightly warmer | Supporting, processual |
| `Artboard 2@4x.png` | Smartphone with Navara branding on screen | Product/proof |
| `Artboard 4@4x.png` | Abstract grid / texture pattern | Texture accent |
| `Artboard 5@4x.png` | Blurred human figure, moody light | Atmospheric |
| `Artboard 11@4x.png` | Light beam / volumetric streak | Energy accent |
| `Artboard 12@4x.png` | Light burst / starburst flare | Premium highlight |
| `Artboard 13@4x.png` | Glitch / distortion face portrait | Tech-edgy accent |
| `New Graphic Poster 1.png` | Architectural archway / grand scale | Authority, scale |
| `back.png` | Wave/texture backing (existing) | Ambient |

All assets should be **copied into `frontend/public/brand/`** (served as static files, not bundled through Vite's asset pipeline) so they can be referenced with `/brand/video-hero.mp4` etc. Rename for clarity:

```
public/brand/
  video-hero.mp4           ← Video Project 1.mp4
  video-secondary.mp4      ← Video Project.mp4
  ab-phone.png             ← Artboard 2@4x.png
  ab-texture.png           ← Artboard 4@4x.png
  ab-figure.png            ← Artboard 5@4x.png
  ab-lightbeam.png         ← Artboard 11@4x.png
  ab-burst.png             ← Artboard 12@4x.png
  ab-glitch.png            ← Artboard 13@4x.png
  poster-arch.png          ← New Graphic Poster 1.png
```

---

## Reference Design Principles (Digital Gravity)

Study these and apply them Navara-identity-first:

1. **Full-bleed video backgrounds** — the hero is nearly 100vh, video plays muted/looped with a dark gradient overlay (not a flat color block). Text is centered and large.
2. **Section photography backdrops** — inner sections use full-width photography with `position: absolute; inset: 0; object-fit: cover` at 15–35% opacity, layered under the content. Creates depth without overwhelming.
3. **Heavy typographic weights** — headings feel architectural. Navara uses `font-glancyr font-bold` already; push `clamp` max sizes up to 5–6rem on desktop.
4. **Asymmetric text/media splits** — many sections pair a 50–60% text block with a 40–50% image/video panel, not centered blobs.
5. **Minimal chrome, maximal whitespace** — no decorative borders, no card shadows in hero-adjacent sections. Let photography + typography breathe.
6. **Scroll-triggered stagger reveals** — every visible element on a new section stagger-fades in on scroll. Nothing is immediately visible; everything "arrives."
7. **Color accent isolation** — one accent color per visual zone. On dark backgrounds: navara-turquoise for eyebrows, navara-orange for primary CTAs and line accents. Never both together.
8. **Horizontal rule accents** — thin `1px` lines in `navara-orange` or `navara-turquoise` used sparingly to separate eyebrow copy from heading. Like a micro-divider.

---

## Page-by-Page Implementation

---

### 1. Home (`/`)

#### 1.1 Hero — Video Background

**Replace `HeroWaveBackdrop` with a full-bleed video hero.**

```jsx
// src/components/ui/VideoHero.jsx — new component
export default function VideoHero({ reduced }) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {!reduced && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/brand/video-hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/brand/ab-figure.png"
        />
      )}
      {/* Gradient overlay — dark navara-blue top, near-opaque at center to preserve text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-navara-blue/90 via-navara-blue/60 to-navara-blue/90" />
      {/* Ambient orbs kept as secondary layer (z above video, z below content) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-navara-turquoise/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-navara-orange/8 blur-[100px]" />
      </div>
    </div>
  )
}
```

**Motion**: On `reduced`, show a static `bg-navara-blue` with the figure as a faint `<img>` backdrop.

**Hero layout** — switch from fully centered to a slight left-lean on desktop:
```
Max-width container, text align: left on lg, center on mobile.
H1 font-size: clamp(2.8rem, 8vw, 6rem)
Add a thin navara-orange 1px horizontal rule between eyebrow and H1.
Eyebrow: navara-turquoise, uppercase, tracking-widest, text-sm
```

**Bottom of hero** — add a slow-scroll indicator (animated ChevronDown bouncing) that disappears after first scroll.

---

#### 1.2 Services Snapshot

- Keep the `ServicesSlider` component.
- Add `ab-texture.png` as an absolute-positioned backdrop behind the section at **8% opacity**. This gives a subtle grid/texture depth.
- The section background changes from `white` to `slate-50/navara-blue-5%` so the texture reads.

---

#### 1.3 Stats Section (Why Navara / Count-Up)

- Replace/augment current section background with `ab-figure.png` at **20% opacity**, object-cover, absolute behind the content.
- Keep the existing dark overlay. The blurred figure creates a human-presence depth.
- Stats counters remain; add a thin `navara-orange` left-border line on each stat block.

```jsx
// Stat card treatment
<div className="border-s-2 border-navara-orange ps-4">
  <CountUp ... />
  <p>...</p>
</div>
```

---

#### 1.4 Why Navara Section

- Add `ab-lightbeam.png` as a decorative element, absolutely positioned at the right edge of the section, 30% opacity, partially clipped. Creates a sense of light entering the frame.
- No other background change — keep the current clean white/light background.

---

#### 1.5 How We Work Section (Process Steps)

- Place `ab-burst.png` as a section backdrop at **12% opacity**, scaled large (120% width), fixed behind the section. The starburst creates energy.
- The section background transitions from `navara-blue` to `navara-dark` subtly using a gradient.

---

#### 1.6 Case Studies / Testimonials

- No photography backdrop (too much visual noise). Keep clean.
- Add `ab-phone.png` as a **floating visual element** in the case-studies section — positioned right side of the heading area, partially off-screen, at 70% opacity. Size: ~200px wide.

---

#### 1.7 CTA Banner

- Add `poster-arch.png` as a full-bleed backdrop to the CTA Banner at **15% opacity** with `object-cover`. The architectural archway creates authority scale behind the call-to-action.
- Update `CTABanner.jsx` to accept an optional `backgroundImage` prop.

---

### 2. About (`/about`)

#### 2.1 Page Hero

- Replace `Section variant="gradient"` hero backdrop with `ab-figure.png` full-bleed at 25% opacity (same technique as home stats).
- Keep the `gradient` dark overlay. Text stays white and legible.
- Add the thin navara-orange rule before the H1.

#### 2.2 Our Story Section

- Split layout: 55% text / 45% image panel on desktop. Image: `ab-phone.png` (smartphone with Navara branding = "our digital product"). Mobile: stacked.
- Animation: image panel slides in from the right (`x: 60 → 0, opacity: 0 → 1`) on `whileInView`.

```jsx
// Story section layout
<div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
  <div> {/* text */} </div>
  <motion.div
    initial={{ opacity: 0, x: 60 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className="relative"
  >
    <img src="/brand/ab-phone.png" alt="" aria-hidden="true"
      className="w-full max-w-sm mx-auto lg:max-w-none rounded-2xl object-contain" />
    {/* Decorative accent: thin navara-turquoise border-l-4 on a pseudo-overlay card behind the image */}
  </motion.div>
</div>
```

#### 2.3 Approach Pillars Section

- Add `ab-texture.png` backdrop, 6% opacity. Very subtle grid presence.
- Pillar cards get a left-border `border-s-2 border-navara-turquoise` treatment.

#### 2.4 Team / Credentials Section (if exists)

- Add `ab-glitch.png` as a tech-edgy accent: absolutely positioned, right side, 15% opacity, slightly rotated `rotate-12`, with a `mix-blend-mode: screen` so it composites over the dark background.

---

### 3. Services (`/services`)

#### 3.1 Page Hero

- Backdrop: `ab-burst.png` at 15% opacity, centered, scaled 150%. The starburst radiates outward behind the page title — premium energy.
- Same dark overlay pattern. Typography: push H1 to `clamp(3rem, 8vw, 5.5rem)`.

#### 3.2 Services Grid / Detail Sections

- For the "main service" showcase sections (if there are expanded service detail blocks), alternate background treatments:
  - Dark section (navara-blue): add `ab-lightbeam.png` at right edge, 20% opacity.
  - Light section (white): add `ab-texture.png`, 5% opacity.

#### 3.3 Proof Section

- `poster-arch.png` as a decorative aside in a secondary column. The architectural scale communicates "we build at scale."
- Layout: 60% text + 40% image, `object-cover`, `rounded-2xl`.

---

### 4. Industries (`/industries`)

#### 4.1 Page Hero

- Backdrop: `ab-lightbeam.png` at 25% opacity, left-positioned. Volumetric streak creates directional energy pointing toward the content.

#### 4.2 Industries Grid

- Current: chip-style or card list. Add a background photography layer to the section:
  - `ab-figure.png` at 10% opacity, full-bleed.
  - Keep current cards but add a subtle `backdrop-blur-sm` to glassmorphism the cards over the backdrop.

#### 4.3 Industry Detail Sections (if any)

- Use `ab-texture.png` between industry blocks as thin full-width texture dividers (20px height, 100% width, `object-cover`, very low opacity).

---

### 5. How We Work (`/how-we-work`)

#### 5.1 Page Hero

- Backdrop: `Video Project.mp4` (secondary video) — muted, loop, object-cover, at 30% opacity under a navara-blue overlay.
- This creates a processual, "in motion" feel appropriate for "how we work."
- Same `VideoHero` component as home, but pass `src="/brand/video-secondary.mp4"` and overlay opacity `from-navara-blue/95 via-navara-blue/75 to-navara-blue/90`.

#### 5.2 Process Steps Section

- Add `ab-burst.png` as a background element, centered, 8% opacity.
- Process step connectors (if line-dividers exist): animate them in sequentially on scroll using `useInView` + stagger.

#### 5.3 Tech / Tools Stack (if exists)

- Add `ab-glitch.png` accent — small, top-right corner, 20% opacity. The digital-distortion effect suggests cutting-edge tooling.

---

### 6. Contact (`/contact`)

#### 6.1 Page Hero

- Backdrop: `poster-arch.png` — the architectural arch is a strong visual metaphor for "reach us / enter." Full-bleed at 20% opacity.
- Very dark overlay: `from-navara-blue/95 to-navara-blue/85`.

#### 6.2 Contact Form Section

- Clean, no photography backdrop. Form needs to breathe.
- Add `ab-phone.png` floating to the right of the form on desktop (partially visible), 50% opacity. Suggests digital accessibility.

#### 6.3 Footer / Map Section

- `ab-texture.png` at 5% opacity as a full-bleed backing for the footer. Very subtle, adds material depth.

---

## New Components Required

### `VideoHero.jsx`
`src/components/ui/VideoHero.jsx`

Props:
- `src` (string, required) — video source path
- `poster` (string, optional) — fallback image
- `overlayClassName` (string, optional) — Tailwind classes for overlay gradient
- `reduced` (bool) — reduced motion fallback

### `PhotoBackdrop.jsx`
`src/components/ui/PhotoBackdrop.jsx`

Reusable absolutely-positioned photo background layer for sections.

Props:
- `src` (string, required) — image path
- `opacity` (number, default 0.15) — CSS opacity
- `position` (string, default `'center'`) — object-position value
- `blendMode` (string, optional) — CSS mix-blend-mode

```jsx
export default function PhotoBackdrop({ src, opacity = 0.15, position = 'center', blendMode }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <img
        src={src}
        alt=""
        className="w-full h-full object-cover select-none"
        style={{ opacity, objectPosition: position, mixBlendMode: blendMode }}
        loading="lazy"
      />
    </div>
  )
}
```

---

## Animation Patterns (Reference-Aligned)

### Scroll Reveal — Standard
Every section's primary heading + body text stagger in on first scroll intersection.

```jsx
// Standard section stagger — apply in each page
const sectionContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } }
}
const sectionItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
}
```

### Photo Backdrop — Parallax Depth
Image backdrops scroll at 60% the page speed for a mild parallax sense of depth.

```jsx
// In PhotoBackdrop — add parallax with useScroll + useTransform
import { useScroll, useTransform, motion } from 'framer-motion'
const { scrollY } = useScroll()
const y = useTransform(scrollY, [sectionTop, sectionTop + 800], [0, -120])
// Apply as motion.img style={{ y }}
```

This requires the `ref` of the section element to compute `sectionTop`. Use `useRef` + `element.offsetTop`.

### Hero Video — Scroll Fade-Out
As the user scrolls past the hero, the video overlay opacity increases (video fades to solid navara-blue):

```jsx
const { scrollY } = useScroll()
const overlayOpacity = useTransform(scrollY, [0, 600], [0.6, 0.95])
// Apply to the gradient overlay div as motion.div style={{ opacity: overlayOpacity }}
```

### Section Entry — Horizontal Slide (for image panels)
Image panels on split-layout sections slide in from the opposite side of the text:

- Text on left → image slides from right (`x: 60 → 0`)
- Text on right → image slides from left (`x: -60 → 0`)
- Transition: `duration: 0.7, ease: [0.16, 1, 0.3, 1]`
- `viewport: { once: true, amount: 0.2 }`

### Decorative Assets — Idle Float
For decorative accent images (lightbeam, burst, glitch) that are purely visual:

```jsx
<motion.img
  animate={{ y: [0, -12, 0], opacity: [0.15, 0.2, 0.15] }}
  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
/>
```

Wrap in `shouldReduceMotion` check — skip animation if true.

---

## Typography Upgrades

These apply globally, enforce in each page:

| Element | Current | Target |
|---------|---------|--------|
| Page H1 | `clamp(2.5rem, 6vw, 4rem)` | `clamp(2.8rem, 8vw, 5.5rem)` |
| Hero H1 | `clamp(2.2rem, 7vw, 5rem)` | `clamp(2.8rem, 8vw, 6rem)` |
| Section H2 | `clamp(1.8rem, 4vw, 2.8rem)` | `clamp(2rem, 5vw, 3.5rem)` |
| Eyebrow | `text-sm tracking-widest` | `text-xs tracking-[0.2em] uppercase font-semibold` |

Add a thin `1px` navara-orange horizontal rule between eyebrow and heading:
```jsx
<span className="block w-8 h-px bg-navara-orange mb-4" aria-hidden="true" />
```

---

## Section Background Strategy (Summary)

| Section | Dark/Light | Backdrop Asset | Opacity |
|---------|-----------|---------------|---------|
| Home Hero | Dark | `video-hero.mp4` | N/A (video) |
| Home Services | Light | `ab-texture.png` | 8% |
| Home Stats/Why | Dark | `ab-figure.png` | 20% |
| Home Why Navara | Light | `ab-lightbeam.png` | 20% (edge) |
| Home How We Work | Dark | `ab-burst.png` | 12% |
| Home CTA Banner | Dark | `poster-arch.png` | 15% |
| About Hero | Dark | `ab-figure.png` | 25% |
| About Story | White | — | — |
| About Approach | Light | `ab-texture.png` | 6% |
| Services Hero | Dark | `ab-burst.png` | 15% |
| Industries Hero | Dark | `ab-lightbeam.png` | 25% |
| Industries Grid | Light | `ab-figure.png` | 10% |
| HowWeWork Hero | Dark | `video-secondary.mp4` | N/A (video) |
| HowWeWork Process | Dark | `ab-burst.png` | 8% |
| Contact Hero | Dark | `poster-arch.png` | 20% |
| Contact Form | Light | — | — |
| Footer | Dark | `ab-texture.png` | 5% |

---

## Acceptance Criteria

1. **Video hero**: `video-hero.mp4` plays on load in the home hero (muted, looped, no controls). Falls back to `ab-figure.png` poster on reduced-motion.
2. **All 9 brand assets used**: Each asset appears at least once across the site with a purposeful visual role.
3. **No page unchanged**: Every route (`/`, `/about`, `/services`, `/industries`, `/how-we-work`, `/contact`) has at least one new creative treatment.
4. **Performance**: Images use `loading="lazy"`. Videos use `preload="none"`. No layout shift from asset loading.
5. **Accessibility**: All decorative images have `alt=""` and `aria-hidden="true"`. Video has no `autoplay` audio. Reduced-motion shows static fallbacks.
6. **RTL parity**: Split-layout sections mirror correctly under RTL. Parallax direction is neutral (vertical only).
7. **Mobile**: Photography backdrops are `object-cover`, `object-position: center`. Video hero falls back to poster image on mobile if bandwidth is a concern (use `<source media="(max-width: 767px)" src="">` to disable video on small screens if needed).
8. **Visual hierarchy preserved**: Typography, color tokens, and brand palette unchanged. Assets add depth; they don't override content legibility.

---

## Implementation Order

1. **Setup**: Copy assets to `frontend/public/brand/`. Create `VideoHero.jsx` and `PhotoBackdrop.jsx`.
2. **Home Hero**: Replace `HeroWaveBackdrop` with `VideoHero`. Update layout to left-lean on desktop.
3. **Home Remaining Sections**: Apply backdrops per the table above, section by section.
4. **About Page**: Story split layout + backdrops.
5. **Services Page**: Hero + section backdrops.
6. **Industries Page**: Hero + grid backdrop.
7. **HowWeWork Page**: Secondary video hero + process backdrops.
8. **Contact Page**: Arch hero backdrop + form layout.
9. **Global Typography**: Increase clamp maximums. Add eyebrow rules.
10. **Animation Polish**: Horizontal slide-ins for image panels. Float animation for accent assets.
11. **QA**: Mobile, RTL, reduced-motion, Lighthouse performance.
