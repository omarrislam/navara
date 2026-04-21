# Implementation Plan: Visual Identity & Creative Asset Integration

**Branch**: `005-brand-asset-integration` | **Date**: 2026-04-20 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/005-brand-asset-integration/spec.md`

---

## Summary

Integrate all nine brand assets (two MP4 videos + seven PNGs) from `navara_assets/Links/` across all six page routes, replacing the static home hero with a full-bleed video hero, adding atmospheric photography backdrops to every section listed in the spec, upgrading global typography clamp values, and implementing scroll-triggered stagger reveals and horizontal slide-in animations for split-layout image panels. Two new reusable components are created (`VideoHero`, `PhotoBackdrop`); one existing component (`CTABanner`) receives a new optional prop. No new runtime dependencies.

---

## Technical Context

**Language/Version**: JavaScript ES2022+, React 19.2 (no TypeScript)
**Primary Dependencies**: Framer Motion 12.38, Tailwind CSS v4, i18next 26, react-i18next 17, react-router-dom 7, lucide-react 1.8
**Storage**: N/A — static asset files served from `frontend/public/brand/`
**Testing**: Visual QA in browser at 375px / 768px / 1280px in LTR and RTL
**Target Platform**: Web — Chrome/Safari/Firefox (modern), mobile via responsive CSS
**Project Type**: Frontend-only SPA (Vite 8, React Router)
**Performance Goals**: CLS = 0 on hero load; video starts within 3s on broadband; no main-thread blocking
**Constraints**: No new runtime package installs; all `<img>` decorative elements lazy-loaded; videos use `preload="none"`; `prefers-reduced-motion` must suppress all animations
**Scale/Scope**: 6 page routes, 9 brand assets, 2 new components, 1 modified component

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Design System Fidelity | ✅ PASS | All color references use canonical tokens (`navara-blue`, `navara-orange`, `navara-turquoise`, `navara-dark`). No ad-hoc hex values introduced. New eyebrow rule uses `bg-navara-orange`. |
| II. Component-First Architecture | ✅ PASS | `VideoHero` and `PhotoBackdrop` are extracted as reusable components before any inline usage. `CTABanner` extended via optional prop (not duplicated). |
| III. Animation Discipline | ✅ PASS | All animations use Framer Motion (`whileInView`, `useScroll`, `useTransform`, `animate`). `useReducedMotion` wraps all motion variants. `viewport: { once: true, amount: 0.2 }` on all scroll-triggered elements. No CSS `animation` added. |
| IV. Frontend-Only Scope | ✅ PASS | Asset copy to `public/brand/` is a file system setup task. No server, API routes, or external state. |
| V. Bilingual-First | ✅ PASS | Zero new i18n strings — this pass is entirely visual. RTL tested via `dir="rtl"` layout: split sections use `lg:grid-cols-2` (mirrors automatically); parallax is vertical-only; `border-s-*` / `ps-*` are RTL-safe logical properties already in use. |

No gate violations. Proceeding to Phase 0.

---

## Project Structure

### Documentation (this feature)

```text
specs/005-brand-asset-integration/
├── plan.md              ← this file
├── research.md          ← Phase 0 output
├── data-model.md        ← Phase 1 output
├── quickstart.md        ← Phase 1 output
├── contracts/           ← Phase 1 output
│   ├── VideoHero.md
│   └── PhotoBackdrop.md
└── checklists/
    └── requirements.md
```

### Source Code Changes

```text
navara_assets/Links/         ← source files (read-only)

frontend/public/brand/       ← NEW — static brand assets
  video-hero.mp4
  video-secondary.mp4
  ab-phone.png
  ab-texture.png
  ab-figure.png
  ab-lightbeam.png
  ab-burst.png
  ab-glitch.png
  poster-arch.png

frontend/src/components/ui/
  VideoHero.jsx              ← NEW component
  PhotoBackdrop.jsx          ← NEW component
  CTABanner.jsx              ← MODIFIED — add backgroundImage prop
  HeroWaveBackdrop.jsx       ← RETIRED from Home use (kept for reference)

frontend/src/pages/
  Home.jsx                   ← MODIFIED
  About.jsx                  ← MODIFIED
  Services.jsx               ← MODIFIED
  Industries.jsx             ← MODIFIED
  HowWeWork.jsx              ← MODIFIED
  Contact.jsx                ← MODIFIED

frontend/src/components/layout/
  Footer.jsx                 ← MODIFIED — add ab-texture.png backdrop
```

**Structure Decision**: Single frontend SPA. All brand asset files go to `public/brand/` (not bundled through Vite) so they are referenced as static paths (`/brand/filename`). New UI components go to `src/components/ui/` alongside existing components.

---

## Phase 0: Research

*See [research.md](./research.md) for full findings.*

### R-001 — Video element browser compatibility and mobile fallback strategy

**Decision**: Use native `<video>` with `autoPlay muted loop playsInline preload="none" poster={posterSrc}`. On `prefers-reduced-motion`, render only the poster `<img>` at low opacity. To suppress video on mobile bandwidth, add a `<source media="(max-width: 767px)" src="">` empty source before the main source — this causes mobile browsers to skip video loading while keeping the poster image.

**Rationale**: No additional polyfills needed; all target browsers support these attributes. The empty `<source>` trick is a widely-used bandwidth optimization that avoids conditional rendering complexity.

**Alternatives considered**: Using `<picture>` — not applicable to video. Using JS `window.innerWidth` check — avoided because it causes a flash on hydration.

---

### R-002 — Framer Motion `useScroll` + `useTransform` for parallax backdrops

**Decision**: `PhotoBackdrop` will optionally accept a `parallax` boolean. When enabled, it uses `useScroll({ target: sectionRef })` with `useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])` applied to a `motion.img` via `style={{ y }}`. The section wrapper passes a `ref` down.

**Rationale**: `useScroll({ target })` automatically computes scroll progress relative to the element — no need to compute `element.offsetTop` manually. This is the Framer Motion 12.x idiomatic approach.

**Alternatives considered**: Manual `offsetTop` computation from the spec — rejected because it breaks on dynamic viewport changes and is not needed when using `target` option.

---

### R-003 — Hero video scroll fade-out

**Decision**: In `VideoHero`, use `useScroll()` (page-level, no target) + `useTransform(scrollY, [0, 600], [0, 0.35])` to add an incrementally opaque overlay div on top of the gradient. This darkens the video as the user scrolls without affecting the text content layer.

**Rationale**: The spec describes `overlayOpacity` going from `0.6 → 0.95` but that controls the gradient overlay which must stay partially opaque for text legibility at rest. The additional scroll-fade layer is an additive dark fill div that goes from `opacity 0 → 0.35` on scroll, allowing the base gradient to remain as-is.

**Alternatives considered**: Animating the gradient div's opacity directly — rejected because dropping base overlay opacity below 0.6 makes hero text unreadable.

---

### R-004 — Stagger-reveal animation variant pattern

**Decision**: Create a shared `sectionReveal` variant object (`container` + `item`) used inline in each page section. No centralized animation file to avoid overengineering — these three lines are readable inline.

```js
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }
```

Wrapping `motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}` on section content divs.

**Rationale**: The existing `FadeUp` component already handles single-element reveals. Stagger variants are needed for multi-child sections. Adding stagger to `FadeUp` would break existing usage.

**Alternatives considered**: Creating a new `StaggerReveal` wrapper component — rejected because the variants need to flow down to named children across different section structures, making a generic wrapper harder to use correctly than inline variants.

---

### R-005 — Decorative float animation and reduced-motion gate

**Decision**: Float animation is applied as a `motion.img animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}`. The `shouldReduceMotion` flag from `useReducedMotion()` is passed from the parent page component; when true, `animate` is set to `{}` (static position).

**Rationale**: Keeps the float logic in the parent page where `useReducedMotion` is already being consumed, rather than adding a hook call inside `PhotoBackdrop`.

---

### R-006 — Asset copy method

**Decision**: One-time manual copy using Windows `copy` / `cp` commands during setup task. Rename files per the spec mapping. Files land in `frontend/public/brand/`. No build script or Git LFS needed for this project scale.

**Rationale**: Assets are already in `navara_assets/Links/`. The `public/` directory is served as-is by Vite — no import needed. Manual copy is transparent and reproducible from the spec rename table.

---

## Phase 1: Design & Contracts

*See [contracts/](./contracts/) for full component contracts.*

### Component Design

#### `VideoHero.jsx` — full-bleed video background

```
Location: src/components/ui/VideoHero.jsx
```

Responsibilities:
- Renders `<video autoPlay muted loop playsInline preload="none" poster>` at `absolute inset-0 w-full h-full object-cover`
- On mobile (≤767px): renders an empty `<source>` before the video source to suppress autoplay; poster image shows
- On `reduced=true`: renders poster `<img>` at 20% opacity instead of video
- Renders a dark gradient overlay div (configurable via `overlayClassName`)
- Renders ambient orb layer (moved from `HeroWaveBackdrop`)
- Renders a scroll-driven additional darkening layer via `useScroll` + `useTransform`

Props:
- `src` (string, required) — `/brand/video-hero.mp4`
- `poster` (string, optional) — `/brand/ab-figure.png`
- `overlayClassName` (string, optional) — gradient Tailwind classes
- `reduced` (bool, default false) — reduced-motion flag

---

#### `PhotoBackdrop.jsx` — section photo background layer

```
Location: src/components/ui/PhotoBackdrop.jsx
```

Responsibilities:
- `absolute inset-0 overflow-hidden pointer-events-none aria-hidden`
- `motion.img` (or plain `img` when `parallax=false`) with `object-cover`, configurable opacity, position, blend-mode
- Optional `parallax` prop: when true, uses `useScroll({ target: ref })` + `useTransform` for a y-shift of `-15%` at full scroll

Props:
- `src` (string, required)
- `opacity` (number, default 0.15)
- `position` (string, default `'center'`) — object-position
- `blendMode` (string, optional) — mix-blend-mode
- `parallax` (bool, default false)
- `sectionRef` (React ref, required when `parallax=true`)

---

#### `CTABanner.jsx` — existing component, extended

Add optional `backgroundImage` prop:
- When provided, renders a `PhotoBackdrop` with `src={backgroundImage}` at `opacity={0.15}` as the first child of the `<section>`
- The section must be `relative overflow-hidden` (already is via Tailwind)
- Existing gradient background (`bg-navara-gradient`) stays; photo layers beneath it

---

### Section-by-Section Change Map

| Location | Change | Asset | Opacity |
|----------|--------|-------|---------|
| `Home.jsx` — Hero `<section>` | Replace `<HeroWaveBackdrop>` with `<VideoHero src="/brand/video-hero.mp4" poster="/brand/ab-figure.png" reduced={shouldReduceMotion}>` | `video-hero.mp4` | N/A |
| `Home.jsx` — Hero layout | Switch hero content div from `text-center` to `lg:text-start`; H1 clamp → `clamp(2.8rem, 8vw, 6rem)`; add eyebrow rule; left-lean on desktop | — | — |
| `Home.jsx` — Services Snapshot `<Section>` | Add `<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.08}>` as first child of section | `ab-texture.png` | 8% |
| `Home.jsx` — Stats Bar `<section>` | Add `<PhotoBackdrop src="/brand/ab-figure.png" opacity={0.20}>` | `ab-figure.png` | 20% |
| `Home.jsx` — Stats — each stat block | Add `border-s-2 border-navara-orange ps-4` wrapper | — | — |
| `Home.jsx` — Why Navara `<Section variant="blue">` | Add `<motion.img>` for `ab-lightbeam.png` absolutely at right edge, 30% opacity, idle float animation | `ab-lightbeam.png` | 30% |
| `Home.jsx` — How We Work Summary `<Section>` | Add `<PhotoBackdrop src="/brand/ab-burst.png" opacity={0.12}>` (scaled 120% via `className`) | `ab-burst.png` | 12% |
| `Home.jsx` — Case Studies `<Section>` | Add `<motion.img>` for `ab-phone.png`, 70% opacity, positioned right of heading area | `ab-phone.png` | 70% |
| `Home.jsx` — CTA Banner | Pass `backgroundImage="/brand/poster-arch.png"` to `<CTABanner>` | `poster-arch.png` | 15% |
| `About.jsx` — Hero `<Section variant="gradient">` | Add `<PhotoBackdrop src="/brand/ab-figure.png" opacity={0.25}>` inside Section | `ab-figure.png` | 25% |
| `About.jsx` — Hero | Add eyebrow orange rule before H1 | — | — |
| `About.jsx` — Story `<Section>` | Replace `FadeUp`-wrapped `img` panel with `motion.div` slide-in from right (`x: 60 → 0`), `src="/brand/ab-phone.png"` | `ab-phone.png` | 100% (full) |
| `About.jsx` — Approach `<Section>` | Add `<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.06}>` | `ab-texture.png` | 6% |
| `About.jsx` — Approach pillar cards | Add `border-s-2 border-navara-turquoise ps-4` to each pillar's text container | — | — |
| `About.jsx` — Why Navara `<Section variant="blue">` | Add `<motion.img>` for `ab-glitch.png`, right side, 15% opacity, `rotate-12`, `mix-blend-mode: screen` | `ab-glitch.png` | 15% |
| `Services.jsx` — Hero `<Section variant="gradient">` | Add `<PhotoBackdrop src="/brand/ab-burst.png" opacity={0.15} position="center">` with `scale-150` via className | `ab-burst.png` | 15% |
| `Services.jsx` — Hero H1 | clamp → `clamp(3rem, 8vw, 5.5rem)` | — | — |
| `Services.jsx` — alternating service detail blocks | Even-index (dark bg implied sections): `<PhotoBackdrop src="/brand/ab-lightbeam.png" opacity={0.20}>`. Light sections: `<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.05}>` — applied to the Service Philosophy / CTA band sections | `ab-lightbeam.png`, `ab-texture.png` | 20% / 5% |
| `Industries.jsx` — Hero `<Section variant="gradient">` | Add `<PhotoBackdrop src="/brand/ab-lightbeam.png" opacity={0.25} position="left center">` | `ab-lightbeam.png` | 25% |
| `Industries.jsx` — Industry Cards `<Section>` | Add `<PhotoBackdrop src="/brand/ab-figure.png" opacity={0.10}>` + `backdrop-blur-sm` to `IndustryCard` wrapper | `ab-figure.png` | 10% |
| `HowWeWork.jsx` — Hero `<section>` | Replace wave pattern div with `<VideoHero src="/brand/video-secondary.mp4" poster="/brand/ab-burst.png" overlayClassName="from-navara-blue/95 via-navara-blue/75 to-navara-blue/90" reduced={shouldReduceMotion}>` | `video-secondary.mp4` | N/A |
| `HowWeWork.jsx` — Process Steps `<Section>` | Add `<PhotoBackdrop src="/brand/ab-burst.png" opacity={0.08}>` | `ab-burst.png` | 8% |
| `HowWeWork.jsx` — Benefits `<Section>` | Add `<motion.img>` for `ab-glitch.png`, top-right corner, 20% opacity, screen blend mode | `ab-glitch.png` | 20% |
| `Contact.jsx` — Hero `<Section variant="gradient">` | Add `<PhotoBackdrop src="/brand/poster-arch.png" opacity={0.20}>` + override overlay to `from-navara-blue/95 to-navara-blue/85` via className | `poster-arch.png` | 20% |
| `Contact.jsx` — Form section | Add `<motion.img>` for `ab-phone.png`, right of form on desktop, 50% opacity | `ab-phone.png` | 50% |
| `Footer.jsx` | Add `<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.05}>` as first child inside `<footer>` | `ab-texture.png` | 5% |

### Typography Upgrade Map

Applied globally across all page H1s and H2s:

| Element | Before | After |
|---------|--------|-------|
| Hero H1 (Home) | `clamp(2.2rem, 7vw, 5rem)` | `clamp(2.8rem, 8vw, 6rem)` |
| Page H1 (all others) | `clamp(2.5rem, 6vw, 4rem)` | `clamp(2.8rem, 8vw, 5.5rem)` |
| Section H2 | `clamp(2rem, 5vw, 3rem)` | `clamp(2rem, 5vw, 3.5rem)` |
| Eyebrow `<p>` | `text-sm tracking-widest` | `text-xs tracking-[0.2em] uppercase font-semibold` |
| Eyebrow rule | absent | `<span className="block w-8 h-px bg-navara-orange mb-4" aria-hidden="true" />` |

### Agent Context

*Run `.specify/scripts/powershell/update-agent-context.ps1` after plan completion.*

---

## Implementation Order

### Task Group A — Setup (prerequisite for all else)

1. **A1** — Copy and rename all 9 brand assets from `navara_assets/Links/` to `frontend/public/brand/` per rename table
2. **A2** — Create `src/components/ui/VideoHero.jsx`
3. **A3** — Create `src/components/ui/PhotoBackdrop.jsx`
4. **A4** — Extend `CTABanner.jsx` with `backgroundImage` prop

### Task Group B — Home Page

5. **B1** — Replace `HeroWaveBackdrop` with `VideoHero`; update hero layout (left-lean on desktop, eyebrow rule, H1 clamp upgrade, scroll indicator already exists)
6. **B2** — Services Snapshot: add `PhotoBackdrop ab-texture.png 8%`
7. **B3** — Stats Bar: add `PhotoBackdrop ab-figure.png 20%`; add orange left-border to stat blocks
8. **B4** — Why Navara: add `ab-lightbeam.png` float accent at right edge
9. **B5** — How We Work Summary: add `PhotoBackdrop ab-burst.png 12%`
10. **B6** — Case Studies: add `ab-phone.png` floating element
11. **B7** — CTA Banner: pass `backgroundImage="/brand/poster-arch.png"`

### Task Group C — About Page

12. **C1** — Hero: add `PhotoBackdrop ab-figure.png 25%`; add eyebrow rule
13. **C2** — Story section: slide-in image panel with `ab-phone.png`
14. **C3** — Approach section: `PhotoBackdrop ab-texture.png 6%` + turquoise left-borders on pillars
15. **C4** — Why Navara section: `ab-glitch.png` accent with screen blend mode

### Task Group D — Services Page

16. **D1** — Hero: `PhotoBackdrop ab-burst.png 15%` scaled 150%; H1 clamp → `clamp(3rem, 8vw, 5.5rem)`
17. **D2** — Service detail alternating backgrounds: `ab-lightbeam.png` / `ab-texture.png`

### Task Group E — Industries Page

18. **E1** — Hero: `PhotoBackdrop ab-lightbeam.png 25%` left-positioned
19. **E2** — Industry cards grid: `PhotoBackdrop ab-figure.png 10%` + `backdrop-blur-sm` on cards

### Task Group F — How We Work Page

20. **F1** — Hero: replace wave pattern with `VideoHero` secondary video
21. **F2** — Process steps: `PhotoBackdrop ab-burst.png 8%`
22. **F3** — Benefits section: `ab-glitch.png` accent top-right, screen blend mode

### Task Group G — Contact Page

23. **G1** — Hero: `PhotoBackdrop poster-arch.png 20%` + darker overlay
24. **G2** — Form section: `ab-phone.png` floating right of form on desktop

### Task Group H — Footer + Global Typography

25. **H1** — Footer: `PhotoBackdrop ab-texture.png 5%`
26. **H2** — Typography: audit all 6 pages and update H1/H2 clamp values + eyebrow styles per upgrade table

### Task Group I — Animation Polish

27. **I1** — Stagger-reveal variants: apply `container`/`item` variants to multi-child section content on all 6 pages where content currently uses individual `FadeUp` per child
28. **I2** — Horizontal slide-in: About Story panel; verify any other split-layout image panels across pages

### Task Group J — QA

29. **J1** — Mobile (375px): verify all backdrop images display, video poster shows, no layout shift
30. **J2** — Tablet (768px): verify split layouts stack, typography scales correctly
31. **J3** — Desktop (1280px): verify left-lean hero, all accent positions, split layouts
32. **J4** — RTL (Arabic): switch language, verify split-layout mirroring, parallax direction, `border-s-*` alignment
33. **J5** — Reduced motion: enable `prefers-reduced-motion`, verify all animations suppressed, video replaced by poster, floats static
34. **J6** — Asset audit: confirm all 9 brand assets appear at least once

---

## Complexity Tracking

No constitution violations. No complexity justification required.
