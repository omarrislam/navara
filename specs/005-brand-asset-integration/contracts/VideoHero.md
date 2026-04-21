# Component Contract: VideoHero

**Location**: `src/components/ui/VideoHero.jsx`
**Type**: UI component — full-bleed video background for page heroes

---

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `src` | string | Yes | — | Path to video file, e.g. `/brand/video-hero.mp4` |
| `poster` | string | No | `undefined` | Path to fallback image shown before video loads and on reduced-motion |
| `overlayClassName` | string | No | `'from-navara-blue/90 via-navara-blue/60 to-navara-blue/90'` | Tailwind gradient classes for the dark overlay div |
| `reduced` | bool | No | `false` | When `true`, suppresses video and renders static poster image instead |

---

## Rendered Structure

```
<div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
  {/* Mobile: empty source suppresses video on ≤767px */}
  {!reduced && (
    <video autoPlay muted loop playsInline preload="none" poster={poster}
           className="absolute inset-0 w-full h-full object-cover">
      <source media="(max-width: 767px)" src="" />
      <source src={src} type="video/mp4" />
    </video>
  )}
  {/* Static fallback for reduced-motion */}
  {reduced && poster && (
    <img src={poster} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" loading="eager" />
  )}
  {/* Base gradient overlay — always rendered */}
  <div className={`absolute inset-0 bg-gradient-to-b ${overlayClassName}`} />
  {/* Scroll-driven fade layer */}
  <motion.div className="absolute inset-0 bg-navara-blue" style={{ opacity: overlayOpacity }} />
  {/* Ambient orbs */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-navara-turquoise/10 blur-[120px]" />
    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-navara-orange/8 blur-[100px]" />
  </div>
</div>
```

---

## Behaviour

- `overlayOpacity` is a Framer Motion transform: `useTransform(scrollY, [0, 600], [0, 0.35])`
- On mobile (≤767px), the empty `<source>` prevents video loading; poster image is shown via the `poster` attribute
- PropTypes must be declared for all props
- Component is `aria-hidden` — purely decorative

---

## Usage Examples

```jsx
// Home hero — primary video
<VideoHero
  src="/brand/video-hero.mp4"
  poster="/brand/ab-figure.png"
  reduced={shouldReduceMotion}
/>

// HowWeWork hero — secondary video with darker overlay
<VideoHero
  src="/brand/video-secondary.mp4"
  poster="/brand/ab-burst.png"
  overlayClassName="from-navara-blue/95 via-navara-blue/75 to-navara-blue/90"
  reduced={shouldReduceMotion}
/>
```

---

## Acceptance Criteria

- [ ] Video plays muted, looped, inline on desktop load
- [ ] On mobile (≤767px), video does not download; poster image is visible
- [ ] When `reduced=true`, video is not rendered; poster image appears at 20% opacity
- [ ] Overlay gradient maintains text legibility at all scroll positions
- [ ] Component renders with `aria-hidden="true"`
