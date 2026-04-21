# Research: Visual Identity & Creative Asset Integration

**Feature**: 005-brand-asset-integration | **Date**: 2026-04-20

All NEEDS CLARIFICATION items from the spec resolved below.

---

## R-001 — Video hero browser compatibility and mobile fallback

**Decision**: Native `<video autoPlay muted loop playsInline preload="none" poster>` with an empty `<source media="(max-width: 767px)" src="">` as the first source child to suppress autoplay on mobile.

**Rationale**: Universally supported in all target browsers. The empty source trick is the correct approach because the browser reads sources in order — on ≤767px it matches the media query and finds `src=""`, stopping. The poster image is shown instead. This avoids JS-based conditional rendering which causes a hydration flash.

**Alternatives considered**:
- JS `window.innerWidth` check inside the component — flash risk on first render
- CSS `display: none` on video — browser still downloads the file
- `<picture>` element — not applicable to `<video>`

---

## R-002 — Parallax backdrop implementation with Framer Motion 12.x

**Decision**: Use `useScroll({ target: sectionRef })` which returns `scrollYProgress` (0–1 over the element's scroll lifetime). Apply `useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])` to the `motion.img` `y` style property. The `sectionRef` is passed as a prop from the parent section.

**Rationale**: `useScroll({ target })` is the Framer Motion 12 idiomatic API for element-relative scroll. It eliminates the need to compute `element.offsetTop` manually (which the spec's inline code snippet did). Works correctly on dynamic viewport changes and page resizes.

**Alternatives considered**:
- Manual `offsetTop` computation (from spec snippet) — brittle on resize, not needed
- CSS `transform: translateY` on `scroll-timeline` — poor browser support

---

## R-003 — Hero video scroll fade-out

**Decision**: Add a second `motion.div` overlay inside `VideoHero` that goes from `opacity: 0` to `opacity: 0.35` as `scrollY` goes from `0` to `600`. This is additive over the base gradient overlay which stays at its defined opacity for text legibility.

**Rationale**: The spec's original approach of animating the gradient div from `0.6 → 0.95` would make the gradient nearly opaque at rest, crushing the video visibility. A separate additive dark layer achieves the scroll-fade effect while keeping the base gradient's text-legibility opacity constant.

**Alternatives considered**:
- Animating base overlay opacity — makes text unreadable at low opacity
- CSS scroll-driven animation — poor support, no Framer Motion integration

---

## R-004 — Stagger reveal — inline variants vs shared module

**Decision**: Define `container`/`item` variant objects inline in each page that needs them. Three lines per page, not a shared module.

```js
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }
```

**Rationale**: Creating a `src/animations/variants.js` module creates a shared dependency between all pages where variants may need per-page customization. Three lines inline is explicit, no import chain, and consistent with the existing approach in `Home.jsx` (`staggerContainer`/`wordVariant`).

**Alternatives considered**:
- Shared `variants.js` module — overengineered for 2–3 pages that need stagger
- Extending `FadeUp` with a stagger prop — would break the single-element contract

---

## R-005 — Decorative float animation and reduced-motion gate

**Decision**: Float is rendered in each page component with `shouldReduceMotion` from `useReducedMotion()`. When `shouldReduceMotion` is true, `animate` prop is omitted or set to `{}`.

```jsx
<motion.img
  src="/brand/ab-lightbeam.png"
  alt="" aria-hidden="true"
  className="absolute right-0 top-1/4 w-48 opacity-30 pointer-events-none"
  animate={shouldReduceMotion ? {} : { y: [0, -12, 0] }}
  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
  loading="lazy"
/>
```

**Rationale**: `useReducedMotion` is already imported in `Home.jsx`. Passing `reduced` down would require prop-drilling through `PhotoBackdrop`. The accent images are rendered directly in the page component so the hook is accessible without drilling.

---

## R-006 — Asset copy method

**Decision**: Manual `cp` (or Windows copy) commands run during setup task A1. Files land in `frontend/public/brand/`. No Git LFS, no build script.

**Rename table** (confirmed from spec):

| Source (`navara_assets/Links/`) | Destination (`frontend/public/brand/`) |
|---------------------------------|----------------------------------------|
| `Video Project 1.mp4` | `video-hero.mp4` |
| `Video Project.mp4` | `video-secondary.mp4` |
| `Artboard 2@4x.png` | `ab-phone.png` |
| `Artboard 4@4x.png` | `ab-texture.png` |
| `Artboard 5@4x.png` | `ab-figure.png` |
| `Artboard 11@4x.png` | `ab-lightbeam.png` |
| `Artboard 12@4x.png` | `ab-burst.png` |
| `Artboard 13@4x.png` | `ab-glitch.png` |
| `New Graphic Poster 1.png` | `poster-arch.png` |

**Rationale**: Vite serves `public/` as-is. No import = no bundling = no content-hash filename. Files are referenced by fixed paths like `/brand/video-hero.mp4`. This is the correct pattern for large media files.

---

## R-007 — `Section` component and `PhotoBackdrop` compatibility

**Existing `Section.jsx`** already has `relative overflow-hidden` on the `<section>` element. `PhotoBackdrop` uses `absolute inset-0`, so it will be correctly clipped. No `Section` changes needed.

**However**: `Section` renders children inside `<div className="max-w-[1200px] mx-auto px-6 ... relative isolate">`. `PhotoBackdrop` must be placed as a **direct child of `<section>`**, not inside the `max-w` container div. This means `PhotoBackdrop` cannot be a child of `<Section>` — it must be used inside raw `<section>` elements or the Section component must be extended.

**Resolution**: Add a `backdrop` prop to `Section` that renders a `PhotoBackdrop` outside the inner container div:

```jsx
export default function Section({ id, variant, paddingY, className, children, backdrop }) {
  return (
    <section id={id} className={`${bg} ${paddingY} relative overflow-hidden ${className}`}>
      {backdrop}
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 relative isolate">{children}</div>
    </section>
  )
}
```

This keeps `Section` as the layout owner and allows `PhotoBackdrop` to bleed to the full section edge.

**Impact**: `Section.jsx` also needs a minor prop addition (low risk). Pages pass `backdrop={<PhotoBackdrop .../>}` to `Section`.

**Alternatives considered**:
- Converting all section uses to raw `<section>` — too disruptive, 30+ sections across 6 pages
- Absolute-positioning `PhotoBackdrop` inside the content container — would be clipped to 1200px max-width, not full-bleed
