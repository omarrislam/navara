# Phase 0 — Research: Pass-Three Motion Overhaul

This phase resolves the "how" behind each of the six major motion upgrades. There are no `NEEDS CLARIFICATION` markers in the spec; the research below instead validates library capability, fixes the one mismatch between the source brief and the live codebase (React/Framer versions), and records design trade-offs.

---

## R1. Animation library strategy

**Decision**: Continue using Framer Motion exclusively. No new motion dependency.

**Rationale**: The codebase already ships Framer Motion 12.38 (the brief's stated target was Framer Motion 11 — 12.x is a superset API-compatible with 11 for every motion surface this pass touches). Every behaviour the spec requires — sweep-fill on hover, vertical label swap, wave horizontal drift, drag-to-swipe on a slider, clip-path reveal, scroll-linked parallax, magnetic hover — is natively supported by `motion.*` primitives plus `useScroll`, `useTransform`, `useMotionValue`, `useSpring`, and `whileHover`. Bringing in a carousel library (embla-carousel, swiper, keen-slider) would violate Principle III and add 20–40KB gzipped without removing meaningful complexity: Framer's `drag="x"` + `dragConstraints` + manual snap math handles the 5-item slider cleanly.

**Alternatives considered**:
- **embla-carousel-react**: ~8KB gzipped, mature API. Rejected because Framer Motion drag already covers the use case and the slider auto-advance requires tight integration with `document.visibilityState` and hover pause that we would need to bolt on top anyway.
- **swiper**: too large (~40KB) and its default styling fights Tailwind v4.
- **Pure CSS scroll-snap only**: would cover mobile cleanly but the desktop 3-up auto-advance with pagination dots and drag elasticity cannot be expressed in CSS alone.

---

## R2. React and Framer Motion version reality check

**Decision**: Implement against React 19.2 and Framer Motion 12.38 (the installed versions), not the spec's stated "React 18 + Framer Motion 11".

**Rationale**: `frontend/package.json` at HEAD ships `react@^19.2.4` and `framer-motion@^12.38.0`. The spec's header is a carry-over from the earlier passes' stated stack. Framer Motion 12 is API-compatible with the spec's usage (`motion.div`, `whileHover`, `useReducedMotion`, `useScroll`, `useTransform`, `drag`, `AnimatePresence`). React 19's new `useActionState` and Suspense improvements are not required by this pass but do not constrain us.

**Alternatives considered**: None. Downgrading to match the spec header would be gratuitous churn.

---

## R3. Button sweep-fill + label-lift + trailing arrow pattern

**Decision**: Render the button as a `relative overflow-hidden` wrapper containing (a) an absolutely-positioned sweep layer that transforms `translate-x` from -101%/+101% (LTR/RTL) to 0 on `group-hover`, (b) a `relative z-10` label group that holds the text and a trailing `ArrowRight` icon, both animated with Framer Motion `whileHover` variants. Hover state is driven by a Framer Motion parent with `whileHover` (not CSS `:hover`) so we can coordinate the three concurrent sub-animations with identical easing and duration.

**Rationale**:
- Transform-only animation satisfies the "no layout-triggering properties" constraint (FR-022) and avoids compositor-thrashing paints.
- A single sweep `<span>` keeps DOM overhead trivial per button (one extra node).
- Framer Motion's `whileHover` provides a cleaner parent-child variant propagation than coordinating `group-hover:` Tailwind utilities across three elements with different easings. It also respects `useReducedMotion` at the library level, so the reduced-motion fallback is one conditional instead of per-element `motion-reduce:` utilities.
- Cubic-bezier `[0.7, 0, 0.3, 1]` duration 450ms for the sweep matches the brief's specified easing — chosen because it feels decisive at the edges but holds speed mid-sweep (better premium feel than a linear or stock `easeInOut`).
- The arrow icon appears on hover by animating both `opacity` from 0 → 1 and `x` from `-8px → 0` (LTR) or `+8px → 0` (RTL) — no width change, so the button does not jitter in size.

**Alternatives considered**:
- **Pure CSS with `:hover` + a pseudo-element**: works for the sweep, but coordinating the label lift + arrow fade with the same easing is boilerplate-heavy and diverges from the codebase's Framer Motion norm.
- **Width-animated sweep**: rejected — width transitions are layout-triggering and the spec explicitly forbids animating width (FR-022).
- **Label colour-inversion mid-sweep**: deferred; only the secondary variant inverts label colour (white-background sweep against a previously-white label), matching the brief.

**Reduced-motion fallback**: When `useReducedMotion()` returns true, the Button renders with the previous `hover:-translate-y-0.5 + hover:shadow-lg + bg-opacity-swap` style. No sweep, no label lift, no arrow fade. This preserves the earlier-passes behaviour for accessibility-sensitive users.

**RTL handling**: Sweep starts at `translate-x-[101%]` (instead of `-101%`). Arrow slides in from `+8px → 0` (instead of `-8px → 0`). The `gap-2` between label and arrow plus the logical `start/end` inset convention is direction-agnostic by default.

---

## R4. Navbar link — dual-copy vertical swap + underline wipe

**Decision**: Replace the existing `activeLinkClass` / `<NavLink>` inline pattern with a new local component `NavLinkAnimated` defined inside `Navbar.jsx`. It renders two copies of the label inside a clipped wrapper and a gradient underline span. The two labels are animated with Framer Motion `whileHover` on the parent; the underline uses `scale-x` on an `origin-start` span (Tailwind logical property so RTL mirrors).

**Rationale**:
- Keeping `NavLinkAnimated` local (not extracted to `components/layout/`) is deliberate: it's Navbar-specific and has no other reuse site. Extraction would add a file for a single consumer.
- `react-router-dom`'s `NavLink` is preserved as the underlying element — we wrap the animated content inside the render prop so `isActive` is still exposed for the persistent-underline / persistent-colour case.
- Label height is fixed to `h-6` with `overflow-hidden` so the clipped second copy (translated `y: 100%` → `y: 0`) has a stable frame to slide through.
- The underline uses `scale-x-0` → `scale-x-100` on `origin-start` — RTL-friendly without conditional logic.

**Alternatives considered**:
- **Extract `NavLinkAnimated` to `components/layout/`**: rejected for single-consumer reasons above.
- **Use only the underline (drop the label flip)**: rejected — the spec explicitly combines both effects.
- **Use only the label flip (drop the underline)**: rejected — the underline is the active-route indicator, which must persist without hover.

**Reduced-motion fallback**: Label flip is disabled; colour change and static underline behaviour (current behaviour) are retained.

**RTL handling**: Underline `origin-start` Tailwind class handles it. No JS branch needed.

---

## R5. Hero wave backdrop — layered composition

**Decision**: Introduce `HeroWaveBackdrop` that renders four z-stacked layers inside a single `aria-hidden` pointer-events-none container: (0) ambient orbs retained from the existing hero inline code but dimmed; (10) `wave-pattern-01.png` drifting `x: 0% → -50%` over 32s linear; (20) `wave-pattern-02.png` drifting `x: -50% → 0%` over 48s linear; (30) `hero-wave-back.png` floating `y: 0 → -20 → 0` over 8s `easeInOut` with `mix-blend-screen`. Each drifting wave is a pair of duplicate `<img>` elements laid side-by-side (`left-[100%]` + `left-0`) so the `-50%` translate completes exactly one frame before wrapping, producing a seamless loop.

**Rationale**:
- `translateX` only — composited, no paint storms even with two large PNGs.
- Opposite directions at different speeds produce cheap perceived parallax depth.
- `mix-blend-screen` on the poster layer lets its mid-tones drop out against the `navara-blue` hero background, so the poster reads as decorative backlighting rather than a literal picture.
- Ambient orbs are preserved — removing them entirely would contradict the brief ("orbs stay but move to lower opacity / lower z-index").
- `w-[200%]` (desktop) / `w-[250%]` (mobile) ensures the wave always overflows the viewport during the drift cycle, eliminating seams.
- The component takes a `reduced` boolean prop rather than calling `useReducedMotion` internally. This matches the source brief's proposed API and lets the parent component pre-compute the flag once (the parent already owns it).

**Alternatives considered**:
- **SVG wave with `path d=` morph**: more expressive but a larger implementation surface; the existing PNGs already carry the brand wave language and reuse them reinforces identity.
- **CSS `@keyframes` + `background-position`**: rejected — `background-position` is not GPU-composited in every browser and violates FR-022.
- **Canvas WebGL shader**: absurdly over-engineered for the brief. Rejected.

**Reduced-motion fallback**: All four layers render at their initial static positions. The composition still reads as deliberate (layered waves + orbs + poster) even without drift.

**RTL handling**: Waves are symmetrical decorative bands — no direction-specific meaning. The poster's `right-[-10%]` is kept as-is; optionally a future pass could flip this to `end-[-10%]`, but per the spec "waves still cover without clipping" is the only RTL requirement and the existing overflow bounds already ensure that.

**Asset pipeline**: The three PNGs must be copied from `navara_assets/Links/back.png` and `navara_assets/patterns/wave_pattern_0{1,2}.png` into `frontend/public/images/` before the component is wired in. This is a file-copy step, not a build-pipeline change — Vite serves `public/*` as static assets at `/` without further configuration. Images must be inspected for size and, if individual file is >150KB gzipped-equivalent, optimised with a lossless PNG compressor. (The brief's ≤30KB-gzipped code-weight budget is separate from the PNG asset weight; images are handled as network requests by the browser cache, not counted against the JS bundle.)

---

## R6. Services slider — drag-to-swipe + auto-advance + dots

**Decision**: Build `ServicesSlider` as a Framer Motion `motion.div` track with `drag="x"`, `dragConstraints` computed from `(cardWidth + gap) * (totalCards - visibleCount)`, and `dragElastic: 0.1`. Auto-advance runs via a `useEffect` interval that calls a shared `goTo(index)` function the dots also call. A `pausedRef` boolean (true on hover, true on pointer-down, true when `document.visibilityState !== 'visible'`) gates the interval tick. Visible-count is selected from a `matchMedia` listener at `(min-width: 1024px)` (3), `(min-width: 768px)` (2), else falls back to native snap-scroll (`snap-x snap-mandatory overflow-x-auto`) with no custom controls rendered.

**Rationale**:
- Framer's `drag` gives elastic resistance and inertia for free; we only need to implement snap-on-end by examining `event.offset.x` in `onDragEnd` and selecting the nearest card index.
- `matchMedia` + `useEffect` listener is the minimum-viable responsive switch — it's a single subscription, cleaned up on unmount.
- Mobile deliberately falls back to native CSS snap-scroll. This is the accessibility-correct answer (native scroll kinematics, native momentum, native haptic feedback on iOS) and the spec explicitly requires it.
- Pagination dots are clickable `<button>` elements (keyboard-reachable), rendering the `aria-current` on the active dot for screen-reader clarity.
- Auto-advance interval uses `setInterval(5000)`; pause is a simple ref-gated early return inside the tick — cheaper than clearing/re-creating the interval on every pause/resume.
- `document.visibilityState` listener is attached once in an effect, pauses the slider when the tab is hidden (FR-008).

**Alternatives considered**:
- **Third-party carousel**: see R1.
- **CSS-only paged slider with scroll-snap on desktop**: rejected — loses the required auto-advance and drag-elastic feel.
- **`requestAnimationFrame` loop** instead of `setInterval`: overkill for a 5-second cadence; `setInterval` is simpler and the 1-second drift per hour it introduces is immaterial for a marketing page.

**Reduced-motion fallback**: Auto-advance is disabled. Drag is disabled (track becomes a static row). Dots remain clickable and the track `translateX` is set immediately to the target position on dot click — no tween. The mobile snap-scroll fallback is identical with or without reduced motion, because it's native browser behaviour.

**RTL handling**: Auto-advance direction is reversed (advance decrements instead of incrementing the index). Drag axis remains horizontal, but the snap calculation inverts the offset sign. The initial resting state of the track places card index 0 on the right side (`x: 0` effectively translates to `end: 0` via logical-property handling in the parent). We use `i18n.language === 'ar'` to read RTL state; this matches Navbar's pattern.

**Loop handling**: When auto-advance would step past the last card, it wraps cleanly to index 0 with an instantaneous opacity-masked transition to avoid a visible "reverse scroll" from card 5 back to card 1. In practice the animation library does this by toggling a `wrap` flag on the target x and easing to it. The alternative — a physical wrap via card duplication — is heavier than the visual problem warrants.

---

## R7. LineShadeWrapper — layered line decoration

**Decision**: `LineShadeWrapper` renders a `pointer-events-none` absolute-inset container that produces N line elements (10/20/40 based on `density`), each a `w-full h-px` absolutely positioned via `style.top`, filled with a horizontal gradient from `transparent` to the `color` at ~40% alpha to `transparent`. Each line is a `motion.div` that animates `x` between two small negative/positive offsets over slightly staggered durations (10–14s) in a non-synchronous loop. The `diagonal` variant rotates each line 15deg and widens by 20% so the rotated line still covers the viewport. When `direction` is `up` or `down`, the wrapper wraps each line in a `useTransform`-driven `y` shift from `scrollYProgress`.

**Rationale**:
- `density` is mapped to `{ sparse: 10, normal: 20, dense: 40 }` — the brief's exact counts.
- Using `motion.div`-per-line is justifiable at these counts: 10–40 compositor-only elements per wrapper, and only four wrappers on the page, ≤160 motion elements total. This is well within Framer Motion's safe range. We reduce the count on mobile (0.5× multiplier, rounded) per FR-012.
- The `top: ${(i / N) * 100}%` inline style is the cleanest way to distribute lines evenly across the wrapper's height. This is one of the approved `style={{}}` carve-outs (dynamic values Tailwind cannot express directly).
- The gradient is middle-weighted (`transparent → 40%-alpha → transparent`) so lines appear as soft beams rather than hard hairlines.
- Scroll-linked `useTransform` on `scrollYProgress` for the `up`/`down` variant creates a subtle forward-motion illusion without any imperative scroll listener.

**Alternatives considered**:
- **Single SVG with filter effects**: fewer DOM nodes but the scroll-linked and per-line timing differences cost more complexity in SVG than in DOM motion.
- **Pre-rendered CSS `linear-gradient` background lines**: static only — no per-line timing, violates the "lines subtly shift or parallax on scroll" brief.

**Reduced-motion fallback**: Per-line `x` animation and scroll-linked `y` are dropped; lines are rendered at their initial static positions.

**RTL handling**: Lines are symmetrical and direction-agnostic. No handling required.

**Placement**: `LineShadeWrapper` layers **inside** a section (behind content, above the section background). `SectionDivider` usage between sections is preserved — they don't conflict.

---

## R8. Scroll-progress accent (desktop only)

**Decision**: In-file `ScrollProgressAccent` sub-component inside `Home.jsx`. It renders a `motion.div` fixed at `right-8 bottom-16` (or equivalent RTL inversion — `start-8` when RTL), hidden on `< lg` breakpoints via `hidden lg:block`, width `2px`, height `40`, background `navara-orange/60`, with an inner `motion.div` whose `scaleY` is driven by `useScroll().scrollYProgress` with `origin-top`.

**Rationale**:
- The Navbar already has a scroll-progress bar (horizontal). This is a **second**, orthogonal, right-edge vertical accent. Not a duplicate — it's a different surface, different axis, different affordance.
- Keeping it local to `Home.jsx` is correct: the spec explicitly says "on `Home.jsx`", so no other page will render this accent. Extracting to `components/ui/` would invite misuse on pages where it wasn't required.
- Hidden on mobile per FR-014 — a floating vertical line on a narrow screen would compete with content.

**Alternatives considered**:
- **Extract to a reusable component**: rejected — single consumer, see above.
- **Use an SVG `<path>` with `stroke-dasharray` tied to scroll**: heavier surface than needed for a straight line.

**Reduced-motion fallback**: The accent is rendered fully static — either at zero fill or at a proxy of current scroll position on mount (no live tracking). Simpler to render at 100% filled statically, which conveys "progress exists" without continuous motion; that is what the spec implies.

**RTL handling**: Switch `right-8` → `start-8` equivalent. Alternatively, render it at `end-8` using Tailwind logical utilities.

---

## R9. Magnetic CTA wrap-everywhere

**Decision**: Wrap every primary and secondary CTA on `Home.jsx` in `<MagneticHover strength={0.3}>`. The existing `MagneticHover` component already correctly gates itself to `(pointer: fine)` and reduced-motion — no changes to it.

**Rationale**: Zero-cost extension. `MagneticHover` already exists, already returns `<>{children}</>` on coarse-pointer or reduced-motion devices. All we do is add it at the call sites where it isn't yet wrapped (hero CTAs are already wrapped; services "View all services" link, case-studies CTA, `CTABanner` internal CTAs, and `how-we-work-summary` link are not).

**Alternatives considered**: None material.

---

## R10. h2 → RevealText conversion

**Decision**: Every `<h2>` inside `Home.jsx` currently wrapped in `<FadeUp className="text-center mb-*">` becomes `<RevealText as="h2" className="font-glancyr font-semibold text-navara-blue ...">...`. The outer `FadeUp` is removed for those headings since `RevealText` handles the entry animation.

**Rationale**:
- `RevealText` already exists with the clip-path wipe.
- The current `FadeUp > h2` structure renders two motion boundaries. Replacing with `RevealText as="h2"` collapses them into one and gives the dramatic wipe the brief asks for.
- `RevealText` already gates reduced motion (renders plain `<Tag>` in that case).

**Alternatives considered**:
- **Keep `FadeUp` wrapping `RevealText`**: rejected — the dual fade + wipe is visually noisy and both animations compete for attention.

**RTL handling**: Clip-path `inset(0 0 100% 0)` → `inset(0 0 0% 0)` is vertical (top-to-bottom reveal) and direction-agnostic. No change.

---

## R11. Footer wave watermark + mid-section wave reuse

**Decision**:
- In `Footer.jsx`, add a second absolute-positioned wave `<img>` above the existing logo watermark, sized `w-full h-auto absolute top-0 inset-x-0 opacity-[0.05]`, using `wave-pattern-02.png`. Static by default.
- In `Home.jsx`'s `why-navara` section, add an absolute-positioned `wave-pattern-02.png` with `bottom-right` anchoring, `rotate-180`, `opacity-[0.07]`, and a gentle `y: [0, -15, 0]` 6s float via Framer Motion (reduced-motion-gated).

**Rationale**: Satisfies FR-013 (three distinct wave locations — hero + why-navara + footer). Both are single-element additions; no new component needed. Opacity kept well below 10% to avoid any legibility interference (FR-013 Acceptance: "does not reduce the legibility of any footer text or link").

**Alternatives considered**:
- **Put the mid-section wave inside the stats section instead of why-navara**: equivalent. `why-navara` was chosen because it's a solid-coloured (blue) section where the overlay contrast is weakest — safer visually. The spec allows one-for-one section substitution via its Assumptions note.

**Reduced-motion fallback**: Both wave additions render static.

**RTL handling**: `rotate-180` already produces a near-symmetric result. Anchor is `end-*` / `start-*` logical; no direction-specific content.

---

## R12. Build / performance budget verification

**Decision**: After implementation, run `npm run build` from `frontend/` and inspect the Vite build output for bundle size. The expected delta is <5KB gzipped of new JS (two new components plus the modified Button and Navbar are trivial in size). The three new PNGs are network assets, not in-bundle.

**Rationale**: The brief sets a 30KB-gzipped-regression ceiling. The new motion code is small; the real risk is an oversized wave PNG. Each PNG should be checked in with <150KB file size. If any exceed this, run them through a lossless optimiser (e.g., `oxipng`, `pngquant`, or a web-based optimiser) before commit.

**Alternatives considered**:
- **Convert PNGs to WebP**: would cut size meaningfully, but complicates the asset copy step and the brief explicitly references `.png` paths. Deferred.

---

## Summary of resolved clarifications

None of the items above originated as `NEEDS CLARIFICATION` markers in `spec.md` — the spec passed the checklist clean on first review. The research above instead validates approach feasibility, fixes one stack-version mismatch between the brief and the live codebase (R2), and documents trade-offs for future pass-four reviewers.
