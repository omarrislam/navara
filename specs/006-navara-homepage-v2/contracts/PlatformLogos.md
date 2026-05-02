# Contract: PlatformLogos

**File**: `frontend/src/components/ui/PlatformLogos.jsx`

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `logos` | array of `{ name, src, alt }` | yes | — | Logo data array |

## i18n Keys Used

```
homeV2.logos.heading
```

## Visual Spec

- Background: `bg-white` or `bg-bg-light`
- Section padding: `py-20`
- Heading: `font-somar font-semibold text-center`, `clamp(1.25rem, 2.5vw, 1.75rem)`, `text-primary-dark-blue`
- Logo grid: `grid grid-cols-3 md:grid-cols-6 gap-8`, logos centered in each cell
- Logo images: `h-[80px] object-contain grayscale opacity-60`, transition on hover to `grayscale-0 opacity-100`
- Hover transition: `transition-all duration-300`

## Acceptance Criteria

- [ ] Renders minimum 6 logos in correct grid
- [ ] Grayscale default, color on hover
- [ ] Logo alt text provided for each logo
- [ ] Missing image shows nothing (no broken image icon visible)
- [ ] RTL: grid order unchanged (logos are not language-specific)
