# Research: Creative & Animation Elevation

**Feature**: 003-creative-elevation  
**Date**: 2026-04-18  
**Status**: Complete — all unknowns resolved

---

## 1. Infinite Marquee Loop — CSS vs. Framer Motion

**Decision**: CSS `@keyframes marqueeScroll` with DOM duplication  
**Rationale**: An infinite seamless marquee requires the track to contain two identical copies of the logo list side-by-side. The animation translates the full track by `-50%` over a fixed duration, creating the illusion of infinite scroll. CSS handles this natively at 60fps without JS. Framer Motion's JS-driven animation loop has a reset frame that causes a visible 1–2px jump when the loop restarts.  
**Implementation pattern**:
```jsx
// Render logos twice inside a single flex container
<div className="marquee-wrapper overflow-hidden">
  <div className="marquee-track">
    {logos.map(logo => <LogoItem key={logo.id} {...logo} />)}
    {logos.map(logo => <LogoItem key={`dup-${logo.id}`} aria-hidden="true" {...logo} />)}
  </div>
</div>
```
**Alternatives considered**:
- Framer Motion `animate={{ x: [0, -trackWidth] }}` — rejected: requires JS measurement of track width, causes reset flash
- React-based interval-driven position update — rejected: too expensive, not 60fps
- `react-fast-marquee` library — rejected: adding a dependency for 15 lines of CSS is unnecessary

---

## 2. Video Lightbox — Native `<video>` vs. Embed

**Decision**: Native HTML5 `<video>` element for direct file URLs; YouTube/Vimeo iframe for external URLs  
**Rationale**: The client will upload videos via the dashboard (mp4/mov/webm) or paste a YouTube/Vimeo URL. The VideoLightbox must handle both. Detection: if `videoUrl` matches `youtube.com`, `youtu.be`, or `vimeo.com` pattern → render `<iframe>`. Otherwise → render `<video autoplay controls>`.  
**URL normalization for YouTube**: `https://youtube.com/watch?v=ID` → `https://www.youtube.com/embed/ID?autoplay=1`  
**URL normalization for Vimeo**: `https://vimeo.com/ID` → `https://player.vimeo.com/video/ID?autoplay=1`  
**Alternatives considered**:
- Always use native `<video>` — rejected: hosted YouTube/Vimeo videos can't be loaded in a `<video>` tag due to CORS
- Use a video embed library — rejected: adds weight; 30 lines of URL detection is sufficient

---

## 3. Framer Motion Glassmorphism on Navbar

**Decision**: `useScroll` hook with `useTransform` to drive a `backgroundColor` motion value  
**Rationale**: Framer Motion's `useScroll` returns a `scrollYProgress` value (0–1) but for precise pixel-based triggers, `useScroll`'s `scrollY` (absolute pixels) is more appropriate. Use `useMotionValueEvent` to track `scrollY` and toggle a `scrolled` state at 80px. Apply conditional Tailwind classes based on this state with a CSS `transition-all duration-300`.
```jsx
const { scrollY } = useScroll()
const [scrolled, setScrolled] = useState(false)
useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 80))
// Apply: scrolled ? 'bg-navara-blue/90 backdrop-blur-md border-b border-white/10' : 'bg-navara-blue'
```
**Alternatives considered**:
- `useTransform` to interpolate backgroundColor directly — rejected: Tailwind utility approach is simpler and respects constitution's CSS-first preference
- `IntersectionObserver` on a sentinel element — viable but heavier; `useScroll` is already in the project

---

## 4. Animated SVG Connector Line in ProcessStep

**Decision**: SVG `<line>` with `pathLength` Framer Motion animation triggered by `useInView`  
**Rationale**: The horizontal connector between process steps is currently a plain `<div>` with `bg-navara-turquoise`. Replacing it with an SVG `<line>` allows Framer Motion to animate `pathLength` from 0 → 1 (draw-on effect) when the section enters the viewport.  
**Implementation**: Each ProcessStep renders its own connector SVG absolutely positioned. The SVG is a `<line x1="0" y1="0" x2="100%" y2="0">` with `stroke-dasharray="1"` and Framer Motion `initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}`.  
**Alternatives considered**:
- CSS `scaleX` on the existing div — works but is less precise; can't control the draw direction
- A single SVG spanning all 5 steps — rejected: complex coordinate math per screen width

---

## 5. CountUp Implementation

**Decision**: Extend existing `StatCounter.jsx` with `useMotionValue` + `useSpring` + `useInView`  
**Rationale**: Framer Motion provides `useMotionValue`, `useSpring`, and `animate()` that together create a smooth counting animation. The `useInView` hook triggers the count on viewport entry. Numbers with `+` suffix or `%` suffix need string-to-number parsing.
```jsx
const count = useMotionValue(0)
const rounded = useTransform(count, (v) => {
  const suffix = raw.endsWith('%') ? '%' : raw.endsWith('+') ? '+' : ''
  return Math.floor(v) + suffix
})
// On inView: animate(count, targetNumber, { duration: 2, ease: 'easeOut' })
```
**Alternatives considered**:
- `react-countup` library — rejected: unnecessary dependency for this use case
- CSS `@property` animation — rejected: limited browser support in 2026, no easy i18n number formatting

---

## 6. Base64 Image Storage in Mock Dashboard

**Decision**: `FileReader.readAsDataURL()` → base64 string stored in component state (not persisted across sessions)  
**Rationale**: For the MVP, image/video uploads are stored in React state using FileReader. The base64 string becomes the `imageUrl`/`thumbnailUrl` prop value. This is session-only (no localStorage), which is acceptable since the client will use a real backend in future.  
**File size limits enforced in UI**: Logo ≤ 500KB, case study screenshot ≤ 2MB, video ≤ 100MB. Validated on `onChange` before FileReader processes.  
**Video handling**: For files >10MB, direct base64 is impractical. Use `URL.createObjectURL(file)` instead — produces a blob URL that works within the browser session without the memory penalty of base64.

---

## 7. RTL Marquee Direction

**Decision**: Reverse marquee direction with `dir="ltr"` override on the marquee container when Arabic is active  
**Rationale**: In RTL mode, CSS `translateX(-50%)` still moves left, but content reads right-to-left. The visual effect is acceptable without modification since logos have no inherent reading direction. However, the marquee wrapper should be `dir="ltr"` forced to prevent the browser from reversing the scroll direction on RTL pages.
```jsx
<div className="marquee-wrapper overflow-hidden" dir="ltr">
```
**Alternatives considered**:
- Reverse keyframe for RTL (`translateX(0) → translateX(50%)`) — rejected: unnecessarily complex; logos don't need RTL direction

---

## 8. MagneticHover — Desktop-Only

**Decision**: Only activate magnetic effect on `pointer: fine` devices (desktop/mouse)  
**Rationale**: Magnetic hover uses `onMouseMove` event and applies `x`/`y` Framer Motion transforms. On touch devices this event doesn't fire meaningfully. Use a `window.matchMedia('(pointer: fine)')` check on mount to disable the effect on touch screens.  
**Framer Motion spring config**: `stiffness: 150, damping: 15, mass: 0.1` — responsive but not jittery.

---

## 9. SectionDivider SVG Variants

**Decision**: Three SVG clip variants: `diagonal`, `wave`, `curve`  
**Rationale**: SVG shape dividers must use `preserveAspectRatio="none"` and `width="100%" height="60"` to stretch responsively. The fill color must match the destination section's background.  
**Variants**:
- `diagonal`: `<polygon points="0,0 100,0 100,100 0,60">`  — clean, modern
- `curve`: `<path d="M0,0 C400,80 800,0 1200,60 L1200,0 L0,0 Z">` — elegant
- `wave`: Two sine curves — most visually interesting

---

## 10. VideoTestimonialCard — Thumbnail Fallback

**Decision**: If `thumbnailUrl` is null and video is a YouTube/Vimeo URL, auto-generate thumbnail via public thumbnail endpoint  
**Rationale**: YouTube provides `https://img.youtube.com/vi/{ID}/maxresdefault.jpg`. Vimeo requires API access — skip for MVP, show camera icon placeholder instead.  
**YouTube auto-thumbnail logic**:
```js
function getYouTubeThumbnail(url) {
  const match = url.match(/(?:v=|youtu\.be\/)([^&?/]+)/)
  return match ? `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg` : null
}
```
