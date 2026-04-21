# Contract: ServicesSlider

**File**: `frontend/src/components/ui/ServicesSlider.jsx`
**Kind**: New component.

## Purpose

Replaces the static 3-column services grid in `Home.jsx`. Renders the five-item service list as a horizontal paged slider with auto-advance, drag-to-swipe, and pagination dots on desktop/tablet; falls back to native `scroll-snap` strip on mobile.

## Props (PropTypes)

```js
ServicesSlider.propTypes = {
  services: PropTypes.arrayOf(
    PropTypes.shape({
      titleKey: PropTypes.string.isRequired,
      bodyKey: PropTypes.string.isRequired,
      icon: PropTypes.elementType.isRequired,
      imageUrl: PropTypes.string,
      accentColor: PropTypes.string,
    }),
  ).isRequired,
  autoAdvanceMs: PropTypes.number,
}

ServicesSlider.defaultProps = {
  autoAdvanceMs: 5000,
}
```

## Render structure (desktop/tablet)

```text
<section> (existing wrapper in Home.jsx supplies this)
  <div className="relative">
    <motion.div className="flex gap-8" drag="x" dragConstraints={...}>
      {services.map((s, i) => (
        <div key={s.titleKey} style={{ flex: `0 0 calc((100% - (visibleCount - 1) * gap) / visibleCount)` }}>
          <ServiceCard {...s} number={i + 1} animationDelay={0} />
        </div>
      ))}
    </motion.div>
    <div className="flex justify-center gap-2 mt-8">
      {services.map((_, i) => (
        <button key={i} aria-label={`Go to slide ${i + 1}`} aria-current={i === activeIndex || undefined}
                className={i === activeIndex ? 'h-2 w-6 rounded-full bg-navara-orange' : 'h-2 w-2 rounded-full bg-navara-blue/20'}
                onClick={() => goTo(i)} />
      ))}
    </div>
  </div>
</section>
```

## Render structure (mobile, `<768px`)

```text
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6">
  {services.map((s, i) => (
    <div key={s.titleKey} className="flex-[0_0_85%] snap-start">
      <ServiceCard {...s} number={i + 1} animationDelay={0} />
    </div>
  ))}
</div>
```

No custom controls, no dots, no drag gesture — native CSS scroll does the work.

## Behaviour: desktop/tablet

- `visibleCount` derived from `matchMedia('(min-width: 1024px)')` → 3, else `matchMedia('(min-width: 768px)')` → 2, else fall back to mobile layout.
- `activeIndex` clamp: `[0, services.length - visibleCount]`.
- Track translate: `motion.div` `animate={{ x: -(activeIndex * (cardWidth + gap)) }}` with `transition={{ type: 'spring', stiffness: 300, damping: 32 }}`.
- Drag: `drag="x"`, `dragConstraints={{ left: -(maxIndex * (cardWidth + gap)), right: 0 }}`, `dragElastic={0.1}`.
- On `onDragStart`: set `isDragging = true`, set `isPaused = true`.
- On `onDragEnd({ offset })`: compute `newIndex = clamp(activeIndex + Math.round(-offset.x / (cardWidth + gap)), 0, maxIndex)`, set `activeIndex = newIndex`, set `isDragging = false`, set `isPaused = false` after 1500ms.
- Auto-advance: `setInterval(() => { if (!isPaused.current && !shouldReduceMotion) goTo((activeIndex + 1) % (maxIndex + 1)) }, autoAdvanceMs)`. Cleared on unmount.
- Visibility listener: `document.addEventListener('visibilitychange', ...)` to toggle `isPaused`.
- Hover listeners on track container: `onMouseEnter` / `onMouseLeave` to toggle `isPaused`.

## Behaviour: RTL

- When `i18n.language === 'ar'`, auto-advance decrements (loops via `(activeIndex - 1 + length) % length`).
- Drag axis remains horizontal but `newIndex` calculation inverts sign on `offset.x`.
- Track starting position: card index 0 is on the right; the `motion.div` track is flex-reversed via `flex-row-reverse` under RTL (or via setting `dir="rtl"` on the container — Tailwind picks up logical directions automatically for `flex-row`).
- Dot order is left-to-right as indices 0..n in LTR, right-to-left in RTL — native to the `<div>` container's direction.

## Reduced-motion behaviour

- Auto-advance disabled (interval still runs but early-returns).
- Drag disabled (`drag={false}`).
- Track translate transition collapses to `transition={{ duration: 0 }}` — dot clicks produce instant jumps.
- Dots remain clickable and fully accessible.
- Mobile snap-scroll behaviour is unchanged (native browser kinematics).

## Cleanup

- `clearInterval(tickRef.current)` on unmount.
- `document.removeEventListener('visibilitychange', handler)` on unmount.
- `window.removeEventListener('resize', handler)` on unmount.

## Keyboard a11y

- Each dot is a `<button>` with `aria-label={`Go to slide ${i + 1}`}` and `aria-current` when active.
- Cards inside the track contain native `<a>` elements (the "View all services" link lives outside the slider); focus order steps through all cards regardless of visual position so keyboard users can reach off-screen cards.
- Tab order remains sensible: dots follow cards.

## Contract tests (manual)

- [ ] Desktop (≥ 1024px): 3 cards visible.
- [ ] Tablet (768–1023px): 2 cards visible.
- [ ] Mobile (< 768px): native snap-scroll, no custom dots rendered.
- [ ] Auto-advance fires every 5s when idle.
- [ ] Hover pauses; mouse-leave resumes.
- [ ] Pointer-down pauses; release resumes after a brief delay.
- [ ] Tab backgrounded → auto-advance pauses; returning → resumes.
- [ ] Drag moves the track elastically; release snaps to nearest index.
- [ ] Dot click jumps directly to that index.
- [ ] Active dot renders orange and wider; inactive dots render dim blue.
- [ ] RTL: first card on right, auto-advance moves cards rightward.
- [ ] Reduced motion: no auto-advance, no drag, dots still navigate instantly.
- [ ] Loops cleanly from last card back to first on auto-advance.
