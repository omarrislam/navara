# Component Contract: PhotoBackdrop

**Location**: `src/components/ui/PhotoBackdrop.jsx`
**Type**: UI component — absolutely-positioned decorative section background image

---

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `src` | string | Yes | — | Path to image, e.g. `/brand/ab-texture.png` |
| `opacity` | number | No | `0.15` | CSS opacity (0–1) |
| `position` | string | No | `'center'` | CSS `object-position` value |
| `blendMode` | string | No | `undefined` | CSS `mix-blend-mode` value (e.g. `'screen'`) |
| `parallax` | bool | No | `false` | When true, activates scroll-driven y-offset |
| `sectionRef` | React ref | Cond. | — | Required when `parallax=true`; ref to the containing `<section>` element |

---

## Rendered Structure

**Without parallax** (`parallax=false`):
```
<div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
  <img src={src} alt="" loading="lazy"
       className="w-full h-full object-cover select-none"
       style={{ opacity, objectPosition: position, mixBlendMode: blendMode }} />
</div>
```

**With parallax** (`parallax=true`):
```
<div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
  <motion.img src={src} alt="" loading="lazy"
              className="w-full h-full object-cover select-none"
              style={{ opacity, objectPosition: position, mixBlendMode: blendMode, y }} />
</div>
```
where `y = useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])`.

---

## Usage Pattern with `Section` Component

`PhotoBackdrop` must render **outside** the inner max-width container in `Section`. Pass it via the `backdrop` prop:

```jsx
<Section
  variant="white"
  backdrop={<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.08} />}
>
  {/* section content */}
</Section>
```

For raw `<section>` elements (e.g. Home hero, Stats bar, Footer):

```jsx
<section className="bg-navara-dark py-20 relative overflow-hidden">
  <PhotoBackdrop src="/brand/ab-figure.png" opacity={0.20} />
  <div className="max-w-[1200px] mx-auto px-6 md:px-8 relative isolate">
    {/* content */}
  </div>
</section>
```

---

## Acceptance Criteria

- [ ] Image is `aria-hidden="true"`, `alt=""`, `loading="lazy"`
- [ ] Image fills the section edge-to-edge (`object-cover`) regardless of viewport
- [ ] Opacity renders at the specified value without affecting content legibility
- [ ] When `blendMode` is provided, `mix-blend-mode` is applied via inline style
- [ ] When `parallax=true` and `sectionRef` provided, image scrolls at ~85% page speed
- [ ] Component does not intercept pointer events
