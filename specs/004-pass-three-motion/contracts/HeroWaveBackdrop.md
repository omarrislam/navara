# Contract: HeroWaveBackdrop

**File**: `frontend/src/components/ui/HeroWaveBackdrop.jsx`
**Kind**: New component.

## Purpose

Replaces the three inline `motion.div` blur orbs previously rendered in the home hero. Renders a **five-layer** decorative composition — ambient orbs, two counter-drifting wave bands, a floating top-right poster, and a new halftone circular creative accent at the bottom-start — inside a single `aria-hidden` pointer-events-none container.

## Props (PropTypes)

```js
HeroWaveBackdrop.propTypes = {
  reduced: PropTypes.bool,
}

HeroWaveBackdrop.defaultProps = {
  reduced: false,
}
```

Parent passes `reduced={shouldReduceMotion}` (already computed from `useReducedMotion()` in `Home.jsx`).

## Render structure

```text
<div absolute inset-0 overflow-hidden pointer-events-none aria-hidden="true">
  ├── Orb layer (z-0, opacity-70): three motion.div orbs, same positions/colours as pre-pass, animations disabled when reduced.
  ├── Wave band A (z-10, opacity-40): two <img src="/images/wave-pattern-01.png"> elements at w-[200%]/w-[250%], translateX 0% → -50% over 32s linear infinite.
  ├── Wave band B (z-20, opacity-25): two <img src="/images/wave-pattern-02.png"> elements at bottom-[-10%], translateX -50% → 0% over 48s linear infinite.
  ├── Poster (z-30, opacity-15, mix-blend-screen): <img src="/images/hero-wave-back.png"> at top-right, w-[60%] max-w-[700px], y: [0, -20, 0] over 8s easeInOut.
  └── Halftone creative (z-40, opacity-12, mix-blend-screen): <img src="/images/creative-poster-halftone.png"> at bottom-start (bottom-[-5%] start-[-8%]), w-[45%] max-w-[420px], y: [0, -12, 0] over 10s easeInOut AND rotate: [0deg, 6deg, 0deg] over 18s easeInOut. NEW layer from client creative assets.
</div>
```

The halftone circular illustration (`creative-poster-halftone.png`) is the navy halftone curved design from `navara_assets/Links/New Graphic Poster 1.png`. Its circular geometry makes the slow rotation visually distinctive without drawing attention away from the hero text. Position bottom-start creates an asymmetric balance with the top-right `hero-wave-back.png` poster.

## Required CSS classes (Tailwind)

- Container: `absolute inset-0 overflow-hidden pointer-events-none select-none`
- Orbs: kept from pre-pass inline style; dimmed to `opacity-70`.
- Wave A img: `w-[200%] md:w-[200%] sm:w-[250%] h-auto absolute bottom-0 left-0 opacity-40 z-10 select-none`
- Wave A img duplicate: add `left-[100%]` on the second element.
- Wave B img: `w-[200%] sm:w-[250%] absolute bottom-[-10%] left-0 opacity-25 z-20`
- Wave B img duplicate: `left-[100%]`.
- Poster: `w-[60%] max-w-[700px] absolute top-[-10%] right-[-10%] opacity-15 z-30 mix-blend-screen`
- Halftone creative (NEW): `w-[45%] max-w-[420px] absolute bottom-[-5%] start-[-8%] opacity-[0.12] z-40 mix-blend-screen select-none`

## Motion specifics

- Wave A: `animate={{ x: ['0%', '-50%'] }}`, `transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}`
- Wave B: `animate={{ x: ['-50%', '0%'] }}`, `transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}`
- Poster (hero-wave-back): `animate={{ y: [0, -20, 0] }}`, `transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}`
- Halftone creative (NEW): two concurrent animations via Framer Motion `animate` object — `y: [0, -12, 0]` over 10s easeInOut AND `rotate: [0, 6, 0]` over 18s easeInOut, both `repeat: Infinity`. Wrap in a single `<motion.div>` if Framer Motion needs independent timing; the `<img>` itself can be non-animated.
- Orbs: same `x`/`y` loops from the pre-pass inline code; reused verbatim.

## Reduced-motion behaviour

When `reduced` prop is `true`:
- All four layers render at their initial positions.
- No `animate` prop is passed (or passed as `animate={false}`).
- Static composition still reads as deliberate: orbs + two stacked wave bands + poster + negative-space balance.

## RTL behaviour

Waves are horizontally symmetrical decorative bands. No direction handling. Poster remains top-right (decorative — its side isn't meaning-bearing).

## Mobile behaviour

At viewport `< 768px`, wave images use `w-[250%]` so the `-50%` translate still crosses the viewport boundary without exposing a seam. The poster is small enough (60% of viewport) that it never introduces horizontal scroll.

## Accessibility

- Container has `aria-hidden="true"` — screen readers skip it entirely.
- `pointer-events-none` prevents any click interception.
- All `<img>` elements use `alt=""` (decorative).
- `loading` attribute: `eager` on wave images (hero-critical) — they load in parallel with the hero text and should not be deferred.

## Contract tests (manual)

- [ ] Two independent wave layers are visibly drifting in opposite directions on desktop.
- [ ] `hero-wave-back.png` poster element floats gently vertically at top-right.
- [ ] Halftone circular creative floats gently + slowly rotates at bottom-start.
- [ ] Top-right and bottom-start poster elements create visual asymmetric balance without overlapping hero text.
- [ ] Orbs are visible but dimmer than the waves.
- [ ] With reduced motion, no layer is moving; all five layers render statically and composition reads as intentional.
- [ ] No horizontal scroll at 320px, 375px, 768px, 1024px, 1440px, 1920px.
- [ ] Clicking anywhere in the hero passes clicks through to text content below.
- [ ] Screen reader skips all backdrop elements.
