# Contract: LineShadeWrapper

**File**: `frontend/src/components/layout/LineShadeWrapper.jsx`
**Kind**: New component.

## Purpose

Reusable decorative layer that renders a set of thin horizontal (or diagonal) gradient lines inside a section. Each line drifts horizontally on a slow, staggered loop and optionally parallaxes vertically with scroll. Used in four sections on the home page to add a subtle sense of depth and forward momentum.

## Props (PropTypes)

```js
LineShadeWrapper.propTypes = {
  variant: PropTypes.oneOf(['horizontal', 'diagonal']),
  color: PropTypes.string,
  direction: PropTypes.oneOf(['up', 'down', null]),
  density: PropTypes.oneOf(['sparse', 'normal', 'dense']),
}

LineShadeWrapper.defaultProps = {
  variant: 'horizontal',
  color: '#06AED5',
  direction: null,
  density: 'sparse',
}
```

## Render structure

```text
<div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
  {Array.from({ length: lineCount }).map((_, i) => (
    <motion.div
      key={i}
      className={baseLineClass}
      style={{ top: `${(i / lineCount) * 100}%`, background: gradientForColor(color) }}
      animate={reduced ? undefined : { x: pattern[i % pattern.length] }}
      transition={{ duration: 10 + (i % 5), repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
    />
  ))}
</div>
```

## Line-count table

| density | desktop (≥ 768px) | mobile (< 768px) |
|---------|-------------------|------------------|
| sparse | 10 | 5 |
| normal | 20 | 10 |
| dense | 40 | 20 |

Breakpoint check uses `window.matchMedia('(min-width: 768px)')`; re-measured on resize.

## Base line class

`absolute w-full h-px`

For `variant='diagonal'`, add `rotate-[15deg]` and expand `w-[120%] -left-[10%]` so the rotated line still covers the viewport horizontally.

## Gradient

`linear-gradient(to right, transparent 0%, {color}66 50%, transparent 100%)`

The `66` alpha suffix gives ~40% opacity at the line's midpoint without needing a runtime opacity calculation.

## Scroll-linked parallax (only when `direction` is set)

When `direction === 'up'` or `'down'`, wrap each line in a `useTransform(scrollYProgress, [0, 1], direction === 'up' ? [20, -20] : [-20, 20])` and apply to the line's `y`. Use `useScroll({ target: containerRef, offset: ['start end', 'end start'] })` so the parallax is scoped to the section's scroll progress, not the page's.

## Reduced-motion behaviour

- `animate` prop is omitted.
- Scroll-linked `useTransform` is skipped; lines render static.
- Lines remain visible at their initial computed positions.

## RTL behaviour

Symmetric decoration; no direction-specific handling.

## Z-index / placement

- Sits at `z-0` (default positioning).
- Section content should sit at `z-10+`.
- `pointer-events-none` ensures clicks always pass through.

## Usage (reference — these go into Home.jsx, not the component itself)

```jsx
// Hero — below HeroWaveBackdrop, above text
<LineShadeWrapper variant="horizontal" color="#06AED5" density="sparse" />

// Why Navara
<LineShadeWrapper variant="diagonal" color="#FB6107" density="normal" />

// Stats
<LineShadeWrapper variant="horizontal" color="#FB6107" direction="down" density="normal" />

// How We Work Summary
<LineShadeWrapper variant="horizontal" color="#001192" density="sparse" />
```

Each `<LineShadeWrapper />` is wrapped in the section's existing `className="... relative"` container so it positions correctly.

## Contract tests (manual)

- [ ] Four home-page sections each show a visible line-shade layer.
- [ ] Lines drift horizontally on a gentle loop (horizontal variant).
- [ ] Diagonal variant: lines are rotated and still cover the full width.
- [ ] Scroll-linked variants: lines shift subtly as section enters/exits viewport.
- [ ] Line count halves on viewport `< 768px`.
- [ ] Clicks pass through to content below.
- [ ] Reduced motion: static rendering, no drift, no scroll-linking.
- [ ] Content remains fully readable over the lines.
- [ ] No visual clash (colours chosen per-section to avoid clash with existing backgrounds).
