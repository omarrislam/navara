# Data Model: Visual Identity & Creative Asset Integration

**Feature**: 005-brand-asset-integration | **Date**: 2026-04-20

---

## Persistent Data

**None.** This feature is purely visual — no new data entities, no state persistence, no API calls. All brand assets are static files served from `public/brand/`.

---

## Component State

### `VideoHero` — internal state

| State | Type | Initial | Description |
|-------|------|---------|-------------|
| *(none)* | — | — | All values derived from props and Framer Motion hooks |

Derived values (not state):
- `scrollY` — from `useScroll()`, drives overlay fade
- `overlayOpacity` — `useTransform(scrollY, [0, 600], [0, 0.35])`

### `PhotoBackdrop` — internal state

| State | Type | Initial | Description |
|-------|------|---------|-------------|
| *(none)* | — | — | All values derived from props |

Derived values (when `parallax=true`):
- `scrollYProgress` — from `useScroll({ target: sectionRef })`
- `y` — `useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])`

### `CTABanner` — no new state

The `backgroundImage` prop addition is purely structural; no new state.

---

## Static Asset Registry

The following files are the "entities" for this feature — static media with defined usage roles:

| Asset File | Visual Role | Used In |
|-----------|-------------|---------|
| `/brand/video-hero.mp4` | Hero video — cinematic city reel | Home hero |
| `/brand/video-secondary.mp4` | Hero video — processual reel | HowWeWork hero |
| `/brand/ab-phone.png` | Product proof — smartphone mockup | Home case studies, About story, Contact form |
| `/brand/ab-texture.png` | Subtle grid texture backdrop | Home services, About approach, Services detail, Footer |
| `/brand/ab-figure.png` | Atmospheric human figure | Home stats, About hero, Industries grid |
| `/brand/ab-lightbeam.png` | Energy accent — volumetric streak | Home why-navara, Services hero, Industries hero |
| `/brand/ab-burst.png` | Premium highlight — starburst | Home process, Services hero, HowWeWork process |
| `/brand/ab-glitch.png` | Tech-edgy accent — glitch portrait | About why-navara, HowWeWork benefits |
| `/brand/poster-arch.png` | Authority backdrop — archway | Home CTA, Contact hero |
