# Phase 1 — Data Model

This feature is presentational and introduces no persisted data. The "models" below are the in-memory shapes that flow between the four new or rewritten components and their consumers. All shapes are validated at runtime via PropTypes (matching the codebase's existing convention), not via a type system.

---

## 1. ServiceEntry

Represents a single slide in `ServicesSlider`. Sourced unchanged from the existing `SERVICES` array in `frontend/src/pages/Home.jsx`. No new fields are required.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `titleKey` | string | yes | i18n key for the service title (e.g., `home.services.card1.title`). |
| `bodyKey` | string | yes | i18n key for the body copy. |
| `icon` | React component | yes | A Lucide icon component reference (e.g., `BarChart2`). |
| `imageUrl` | string \| null | no | Optional cover image URL. Not used in v1 of this pass (current data has none); the slider tolerates its absence. Reserved for future expansion. |
| `accentColor` | string | no | Optional brand-hex override. Not used in v1. |

**Validation rules**:
- `titleKey` and `bodyKey` MUST be non-empty strings that resolve against the loaded i18n bundle (both `en` and `ar`).
- `icon` MUST be a component type (`PropTypes.elementType`).
- Array of `ServiceEntry` MUST contain at least one element; the slider renders nothing gracefully if empty.

**Source of truth**: `SERVICES` constant in `frontend/src/pages/Home.jsx`. No separate file.

**State transitions**: none — immutable array.

---

## 2. ServicesSliderState

Internal state of `ServicesSlider.jsx`. Managed via `useState` / `useRef` / `useEffect`. Not exposed to parents.

| Field | Type | Initial | Notes |
|-------|------|---------|-------|
| `activeIndex` | number | 0 | Zero-based index of the card currently featured at the left/start edge of the visible window. |
| `visibleCount` | number (1 \| 2 \| 3) | derived | Computed from `matchMedia` at mount and on resize. 3 ≥ 1024px, 2 ≥ 768px, else 1 (mobile falls back to native scroll-snap and does not render custom track). |
| `isPaused` | boolean (ref) | false | True while the track is hovered, the pointer is down, or `document.visibilityState !== 'visible'`. |
| `isDragging` | boolean | false | True during a drag gesture. Used to suppress auto-advance and to prevent click-on-dot while mid-drag. |

**State transitions**:
- `tick()`: if `!isPaused && !shouldReduceMotion`, increment `activeIndex` (decrement in RTL), wrapping at length boundary.
- `onHoverEnter()` / `onHoverLeave()`: flip `isPaused`.
- `onPointerDown()` / `onPointerUp()`: flip `isPaused`.
- `onVisibilityChange()`: flip `isPaused` to match `document.hidden`.
- `onDragEnd({ offset })`: compute nearest index from `offset.x / (cardWidth + gap)`, clamp to `[0, length - visibleCount]`, set `activeIndex`, reset `isDragging`.
- `onDotClick(i)`: set `activeIndex = i`, reset auto-advance timer.
- `onResize()`: recompute `visibleCount`, clamp `activeIndex` if it now exceeds `length - visibleCount`.

**Invariants**:
- `activeIndex ∈ [0, services.length - visibleCount]` on desktop/tablet; on mobile the slider is not rendered so the index is unused.
- Auto-advance interval fires at most once every 5000ms.

---

## 3. WaveLayerConfig

Describes one wave-drift layer inside `HeroWaveBackdrop.jsx`. Used only as a constant table within the component (not exported). Captured here so a future pass can adjust counts or sources without reading the implementation.

| Field | Type | Example | Notes |
|-------|------|---------|-------|
| `src` | string | `/images/wave-pattern-01.png` | Public-folder URL. |
| `baseOpacity` | number | `0.4` | Applied via Tailwind opacity utility or inline `style.opacity`. |
| `driftRange` | [string, string] | `['0%', '-50%']` | Framer Motion `animate.x` start and end. |
| `driftDuration` | number | `32` | Seconds per loop. |
| `zIndex` | number | `10` | Stacking order inside the backdrop. |
| `bottomOffset` | string | `'0'` or `'-10%'` | Anchor at section bottom. |
| `widthDesktop` | string | `'w-[200%]'` | Tailwind width token. |
| `widthMobile` | string | `'w-[250%]'` | Tailwind width token at `<768px`. |

**Canonical values used by this pass**:
- Layer A: `{ src: '/images/wave-pattern-01.png', baseOpacity: 0.4, driftRange: ['0%', '-50%'], driftDuration: 32, zIndex: 10, bottomOffset: '0', widthDesktop: 'w-[200%]', widthMobile: 'w-[250%]' }`
- Layer B: `{ src: '/images/wave-pattern-02.png', baseOpacity: 0.25, driftRange: ['-50%', '0%'], driftDuration: 48, zIndex: 20, bottomOffset: '-10%', widthDesktop: 'w-[200%]', widthMobile: 'w-[250%]' }`
- Poster (hero-wave-back): rendered via a separate code path because its animation is `y`-axis float, not `x`-axis drift.
- Halftone creative (NEW): also a separate float code path — `{ src: '/images/creative-poster-halftone.png', zIndex: 40, position: 'bottom-start', opacity: 0.12, floatY: [0, -12, 0], floatDuration: 10, rotateDeg: [0, 6, 0], rotateDuration: 18 }`. The `rotateDeg` animation is the distinctive new behaviour on this layer — the circular halftone geometry makes the rotation visually compelling without being distracting. Uses `mix-blend-screen` to blend into the hero background.

---

## 4. CreativeAssetEntry *(new — inline decoration for section backgrounds)*

Describes one of the new artboard illustrations placed as a floating mid-page decoration. These are **not** components; each entry translates directly to a `<motion.img>` with inline config. Captured here for reference by any future pass that revisits placement.

| Field | Type | Example | Notes |
|-------|------|---------|-------|
| `src` | string | `/images/creative-artboard-05.png` | Public-folder URL. |
| `positionClasses` | string | `'absolute top-[-5%] end-[-6%]'` | Tailwind logical properties (RTL-safe). |
| `sizeClasses` | string | `'w-[35%] max-w-[360px]'` | Keeps the asset proportional at all viewports. |
| `opacity` | number | `0.08` | Inline style opacity (below 0.12 for all decorative uses). |
| `floatY` | [number, number, number] | `[0, -18, 0]` | Framer Motion `animate.y` keyframes. |
| `floatDuration` | number | `9` | Seconds per float loop. Stagger values across sections to avoid synchronised movement. |

**Canonical placements in this pass**:

| Section | Asset file | `positionClasses` | `sizeClasses` | `opacity` | `floatY` | `floatDuration` |
|---------|-----------|-------------------|---------------|-----------|---------|-----------------|
| Hero (HeroWaveBackdrop) | `creative-poster-halftone.png` | `bottom-[-5%] start-[-8%]` | `w-[45%] max-w-[420px]` | 0.12 | [0, -12, 0] | 10 (+6deg rotate) |
| Why Navara | `creative-artboard-05.png` | `top-[-5%] end-[-6%]` | `w-[35%] max-w-[360px]` | 0.08 | [0, -18, 0] | 9 |
| Stats band | `creative-artboard-10.png` | `bottom-[-8%] start-[-4%]` | `w-[28%] max-w-[280px]` | 0.10 | [0, 14, 0] | 11 |
| How We Work summary | `creative-artboard-01.png` | `top-[10%] end-[-3%]` | `w-[22%] max-w-[240px]` | 0.07 | [0, -10, 0] | 13 |

**All creative asset `<motion.img>` elements must carry**: `pointer-events-none select-none aria-hidden="true" alt=""` — identical accessibility contract to wave layers.

---

## 5. LineShadeConfig

Props passed to `LineShadeWrapper.jsx`. Each of the four placements in `Home.jsx` provides its own config.

| Field | Type | Default | Notes |
|-------|------|---------|-------|
| `variant` | `'horizontal' \| 'diagonal'` | `'horizontal'` | Diagonal variant rotates lines 15deg. |
| `color` | string | `'#06AED5'` (navara-turquoise) | Hex or brand-token hex. Passed into the gradient via inline style. |
| `direction` | `'up' \| 'down' \| null` | `null` | When set, lines scroll-parallax on Y. When null, only X-drift animation runs. |
| `density` | `'sparse' \| 'normal' \| 'dense'` | `'sparse'` | Maps to line counts `10 / 20 / 40` on desktop, `5 / 10 / 20` on mobile (halved). |

**Canonical placements in this pass**:
- Hero: `{ variant: 'horizontal', color: '#06AED5', direction: null, density: 'sparse' }`
- Why Navara: `{ variant: 'diagonal', color: '#FB6107', direction: null, density: 'normal' }` (orange at reduced opacity — opacity fold-in is internal to the wrapper)
- Stats: `{ variant: 'horizontal', color: '#FB6107', direction: 'down', density: 'normal' }`
- How We Work: `{ variant: 'horizontal', color: '#001192', direction: null, density: 'sparse' }`

**Validation rules**:
- `variant`, `direction`, `density` MUST be PropTypes.oneOf their enumerated values.
- `color` MUST be a CSS-parseable colour string (no runtime validation beyond type).

**Line-count derivation**:
- `sparse` → 10 lines (desktop), 5 (mobile)
- `normal` → 20 lines (desktop), 10 (mobile)
- `dense` → 40 lines (desktop), 20 (mobile)

Breakpoint check for halving MUST use the same `(min-width: 768px)` MediaQuery convention as the slider.

---

## 6. ButtonProps

Public API of `Button.jsx` post-rewrite. Preserved identically to the pre-pass API; no call site needs to change.

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| `variant` | `'primary' \| 'secondary' \| 'whatsapp'` | no | `'primary'` | Drives base colour and sweep fill colour pair. |
| `size` | `'md' \| 'sm'` | no | `'md'` | Tailwind padding tokens. |
| `href` | string | no | — | If provided, renders as `<a>`. |
| `calLink` | string | no | — | If provided, renders as `<button>` with `data-cal-link` (Cal.com popup). |
| `external` | boolean | no | `false` | When true with `href`, adds `target="_blank"` + `rel`. |
| `onClick` | function | no | — | Click handler. |
| `disabled` | boolean | no | `false` | Disables interaction and dims the button. |
| `children` | node | yes | — | The label. |
| `className` | string | no | `''` | Additional utility classes. |
| `ariaLabel` | string | no | — | a11y label override. |

**No new props are introduced.** The sweep layer, label lift, and trailing arrow are internal implementation details — `children` remains the only content hook.

**Sweep fill colour pairs (internal to `Button.jsx`)**:
- `primary`: base `bg-navara-orange`, sweep `bg-navara-blue`, label stays white, arrow white.
- `secondary`: base `border-white text-white`, sweep `bg-white`, label colour inverts to `text-navara-blue` on hover, arrow inherits label colour.
- `whatsapp`: base `bg-[#25D366]`, sweep `bg-[#128C7E]`, label stays white, arrow white. The leading WhatsApp icon stays on the left edge (pre-existing behaviour); the trailing arrow is added after `children`.

---

## 7. ScrollProgressAccentState

Internal to `Home.jsx`. Not an exported component; captured here for reference.

| Field | Type | Notes |
|-------|------|-------|
| `scrollYProgress` | MotionValue<number> | From `useScroll()`. Maps 0 at top of page to 1 at bottom. |

`scaleY` of the inner fill element is bound to `scrollYProgress` via direct MotionValue subscription. No intermediate state.

---

## 8. NavLinkAnimatedProps

Local to `Navbar.jsx`. Not exported.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `to` | string | yes | Route path. |
| `label` | string | yes | Translated label (already resolved via `t(key)` by caller). |

**Render-prop behaviour**: Uses `react-router-dom`'s `NavLink` internally. Exposes `isActive` from `NavLink` to drive the persistent underline + colour.

---

## Summary of data-model changes

- **Zero new persisted data** introduced.
- **Zero changes to `data/mockDashboard.js`** (dashboard, logos, case studies, testimonials).
- **Zero changes to `locales/en.json` and `locales/ar.json`**.
- **New in-memory shapes**: four (`ServicesSliderState`, `WaveLayerConfig`, `LineShadeConfig`, `CreativeAssetEntry`). All are transient, component-scoped or inline constants.
- **New public assets**: 4 creative illustrations (`creative-poster-halftone.png`, `creative-artboard-01.png`, `creative-artboard-05.png`, `creative-artboard-10.png`) added to `frontend/public/images/` alongside the 3 existing wave PNGs.
- **Existing shape reused unchanged**: `ServiceEntry`.
- **Existing shape preserved unchanged**: `ButtonProps`.
