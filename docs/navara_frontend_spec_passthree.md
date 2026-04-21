# Feature Spec: 004 — Creative Elevation Pass Three

**Type:** Major UI/UX Creative & Animation Overhaul
**Target:** Navara Frontend — React 18 + Tailwind CSS v4 + Framer Motion 11
**Reference:** https://www.digitalgravity.ae/ (specifically: button hover animations, nav link underline interaction, `whatWeDo__slider`, `line-shade-wrapper`)
**Priority:** Critical — client reviewed pass two and felt the elevation barely landed
**Constraint:** Fully responsive, mobile-first. All i18n keys preserved. No TypeScript. JavaScript ES2022+.

---

## Context — Why Pass Three

Passes 001 (baseline build) and 002/003 (creative-elevation) delivered the structural scaffolding — animated orbs, logo marquee, video testimonials, count-up stats, glassmorphism navbar, case-study cards. The DOM is in place and acceptance criteria technically pass, but the **perceived polish gap vs. the reference is still large**. The site reads as "a competent React starter with animations bolted on" rather than "an agency that sells premium creative."

The client re-reviewed the live site and stated plainly that **too little visibly changed** between passes. Pass three is not about adding more features — it is about making the existing structure *feel alive*. The brief is specific and the reference is the single source of truth for the motion language.

Pass-three goals, in priority order:

1. **Buttons must have a layered hover animation** — a coloured fill sweeps across, the label swaps / slides, something tactile. Current buttons only translate-y and change shadow; that is not enough.
2. **Nav links must animate** with the same type of underline/hover micro-interaction the reference uses.
3. **Hero banner must stop feeling boring** — replace the three-orb blur background with an animated wave creative built from `navara_assets/Links/back.png` (or `wave_pattern_01.png` / `wave_pattern_02.png`) that *actually moves*. The orbs are fine to keep as a secondary ambient layer, but the wave must be the hero of the hero.
4. **Implement a `whatWeDo__slider` equivalent** — a horizontally-paged, auto-advancing services/industries slider in the reference's style, replacing or augmenting the current `Services Snapshot` grid.
5. **Implement a `line-shade-wrapper` equivalent** — the reference's thin animated shaded line pattern that runs across section boundaries as a scroll-linked accent. Should be used at section transitions in place of / alongside our current `SectionDivider`.
6. **Overall "alive" pass** — more wave creatives, more scroll-linked motion, more creative use of the brand assets. The wave motif should appear in at least three distinct places across the page (hero, a mid-section decoration, footer watermark).

Everything below is scoped to `frontend/src/pages/Home.jsx` and its direct component dependencies. Inner pages stay untouched unless explicitly listed.

---

## What Is Already Done (Do NOT Redo)

These items from passes 001/002/003 are in place and must be preserved unless pass three explicitly replaces them:

- Hero two-line H1 with word-by-word stagger (`Home.jsx:159-180`) — keep, but treat the background as *additive*, not replaced.
- `FadeUp`, `CountUp`, `RevealText`, `MagneticHover`, `ParallaxSection` animation utilities — keep; extend where needed.
- `LogosMarquee.jsx`, `CaseStudyCard.jsx`, `VideoTestimonialCard.jsx`, `VideoLightbox.jsx` — keep the component APIs, only restyle.
- `SectionDivider.jsx` (variants: `wave`, `slant`, `curve`) — keep, but augment with the new line-shade-wrapper component (do not remove SectionDivider usage).
- Stats section with 4 animated counters — keep.
- Glassmorphism scroll state on `Navbar.jsx` — keep; upgrade the link hover as described below.
- Mobile menu slide-in-from-right with stagger — keep.
- Service card background icon + number badge + hover accent — keep; slider may replace the *grid layout* but individual card styling stays.
- All i18n keys, reduced-motion guards, RTL handling — must continue to function.

---

## Section 1 — Button Motion Overhaul (Critical)

### Current State
`src/components/ui/Button.jsx` defines three variants (primary/secondary/whatsapp). Hover states use only `hover:-translate-y-0.5` + `hover:shadow-lg` + colour swap. No directional animation, no label motion, no reveal.

### Reference Behavior
Reference buttons use a two-layer approach: the base label is shown; on hover, a coloured panel sweeps in from one edge (usually left → right or bottom → top) behind the label, the label itself slides up slightly or its colour inverts, and an arrow icon either appears or slides in. The effect is cheap (CSS transforms + a single pseudo-element) but feels high-end.

### Required Implementation

Rewrite `Button.jsx` so all three variants share a common "sweep + label-shift" motion system:

- Use a `relative overflow-hidden` wrapper around the button label.
- Add an absolutely-positioned "fill" span that starts at `translate-x-[-101%]` (LTR) or `translate-x-[101%]` (RTL) and animates to `translate-x-0` on hover with a cubic-bezier ease (`[0.7, 0, 0.3, 1]`, duration 450ms).
- The label itself sits in a `relative z-10 inline-flex items-center gap-2`; on hover, translate the label `y: -2px` and fade-in a trailing arrow icon (`ArrowRight` from lucide-react) that slides in from the left by `x: 8px → 0`.
- Primary variant: base is `bg-navara-orange text-white`; sweep fill is `bg-navara-blue`; on hover, text stays white, arrow appears.
- Secondary variant: base is `border-2 border-white text-white`; sweep fill is `bg-white`; hover label colour inverts to `text-navara-blue`.
- WhatsApp variant: base is `bg-[#25D366]`; sweep fill is `bg-[#128C7E]`; arrow appears on hover.
- Every animation must be wrapped such that `prefers-reduced-motion` falls back to the previous translate-y + shadow behavior (no sweep, no label shift).
- RTL: sweep direction mirrors (fill enters from the opposite side, arrow slides from the opposite direction).

### Acceptance
- Hovering the primary CTA on the hero produces a visible blue panel sweeping left→right across the button, the label lifts slightly, and an arrow appears trailing the label.
- Focus-visible state still renders the white focus ring (do not remove a11y affordances).
- No jitter or double-paint — the sweep uses `transform` only (no width animation).
- Tested in Chrome, Firefox, Safari on both LTR and RTL.

---

## Section 2 — Navbar Link Interaction Overhaul

### Current State
`Navbar.jsx:40-45` — desktop nav links only change text colour on hover and show a static 2px underline when active via `after:` pseudo-element.

### Reference Behavior
Reference nav links use either:
- A sliding underline that draws from one side to the other on hover (NOT a fade), OR
- A double-text swap where the label "flips" vertically and a second copy rises from below.

We will implement **both layers combined**: an animated underline that wipes in from the start edge, plus a label that vertically translates upward while a duplicate label rises from below into place on hover.

### Required Implementation

In `Navbar.jsx`, replace the current `activeLinkClass` function and the `<NavLink>` element with a new `NavLinkAnimated` local component:

- Wrap the label in `relative inline-block overflow-hidden h-6`.
- Render the label twice, stacked: top copy at `translate-y-0`, bottom copy at `translate-y-full`.
- On hover: top copy animates to `translate-y-[-100%]`, bottom copy animates to `translate-y-0`. Use Framer Motion with `whileHover` on the parent and variants on the two children, transition duration 300ms, ease `[0.16, 1, 0.3, 1]`.
- Add an underline element: `absolute bottom-[-6px] start-0 h-[2px] bg-navara-turquoise w-full origin-start scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out`. Use Tailwind logical properties (`origin-start`, `start-0`) so RTL mirrors correctly.
- Active route: underline is permanently `scale-x-100` AND label colour is `text-navara-turquoise`.
- Reduced motion: disable the label flip; keep colour change + simple underline.

### Acceptance
- Hovering a desktop nav link produces a visible label swap (current label slides up, duplicate rises from below), AND an underline wipes in from the start edge.
- Active route link shows both the colour change and the persistent underline.
- RTL: underline originates from the right edge.

---

## Section 3 — Hero Wave Background (Critical)

### Current State
`Home.jsx:122-141` renders three `motion.div` blur orbs as the only hero background treatment. Visually flat, too "generic SaaS." The wave pattern used in `SectionDivider` is decent but static.

### Brief
Replace the hero background treatment with a **layered animated wave composition** using the wave assets already in the repo:

- `navara_assets/Links/back.png` (to be copied into `frontend/public/images/hero-wave-back.png`)
- `navara_assets/patterns/wave_pattern_01.png` (to `frontend/public/images/wave-pattern-01.png`)
- `navara_assets/patterns/wave_pattern_02.png` (to `frontend/public/images/wave-pattern-02.png`)

The orbs stay, but move to a lower opacity/lower z-index so they're ambient lighting behind the waves.

### Required Implementation

New component: `src/components/ui/HeroWaveBackdrop.jsx`.

- Accepts `{ reduced }` (boolean).
- Renders four stacked layers inside a single `absolute inset-0 overflow-hidden pointer-events-none` container:
  1. **Backlight orbs layer** (the existing three orbs, kept as-is but at `opacity-70 z-0`).
  2. **Wave layer A** — `wave_pattern_01.png` as an `<img>` at `w-[200%] h-auto absolute bottom-0 left-0 opacity-40 z-10`. Animated via Framer Motion: `animate={{ x: ['0%', '-50%'] }}`, `transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}`. Second identical img placed absolutely right next to it (`left-[100%]`) to create seamless loop.
  3. **Wave layer B** — `wave_pattern_02.png` at `w-[200%] absolute bottom-[-10%] opacity-25 z-20`, animating `x: ['-50%', '0%']` over 48 seconds (opposite direction, slower) for parallax depth.
  4. **Poster layer** — `back.png` as a large decorative element top-right, `w-[60%] max-w-[700px] absolute top-[-10%] right-[-10%] opacity-15 z-30 mix-blend-screen` with a subtle floating animation (`y: [0, -20, 0]`, duration 8s).
- All four layers must be wrapped in `shouldReduceMotion` checks: if reduced, render all layers statically at their initial positions with no animation.
- Wave layers use CSS `transform: translateX()` (GPU accelerated); do not animate `left` or `background-position` (CPU-bound).
- The component is `aria-hidden="true"` entirely.
- Mobile (<768px): scale each layer down to prevent horizontal overflow. Wave images use `w-[250%]` on mobile so they still cover without pixelation issues.

Integrate into `Home.jsx` hero section:
- Remove the three inline `motion.div` orbs from `Home.jsx:122-141`.
- Replace with `<HeroWaveBackdrop reduced={shouldReduceMotion} />`.
- Hero section must keep `relative overflow-hidden` and `min-h-screen flex items-center`.
- Text content stays at `relative z-40` (above all backdrop layers).

### Asset Copy Step (required before implementation)
Copy the three source images from `navara_assets/` into `frontend/public/images/` so Vite can serve them. Reference them via `/images/hero-wave-back.png`, `/images/wave-pattern-01.png`, `/images/wave-pattern-02.png` (public-folder URLs).

### Acceptance
- Hero visible on load shows actively-moving waves (two layers scrolling in opposite directions) + floating decorative poster + ambient orbs.
- No horizontal scroll on any viewport width ≥ 320px.
- `prefers-reduced-motion`: all wave/orb/poster animation is frozen; composition still looks intentional.
- Lighthouse performance on the hero does not regress by more than 3 points vs. current.

---

## Section 4 — `whatWeDo__slider` Equivalent (Services Slider)

### Current State
`Home.jsx:273-301` renders services as a static responsive grid of `<ServiceCard>` elements (5 cards, 3-col desktop / 2-col tablet / 1-col mobile).

### Reference Behavior
The reference `whatWeDo__slider` is a horizontal paged slider where services/industries cards scroll sideways in response to drag/arrow-button/auto-advance. Each card is large, contains an image/icon, a title, a one-line description, and a hover state that zooms the visual. Pagination is by dots or a progress bar at the bottom. The slider auto-advances every few seconds, pausing on hover. On mobile, it becomes a single-column snap-scroll strip.

### Required Implementation

New component: `src/components/ui/ServicesSlider.jsx`.

- Accepts `{ services }` — an array of `{ titleKey, bodyKey, icon, imageUrl?, accentColor? }`.
- Desktop layout (≥ 1024px): shows exactly **3 cards visible at a time** in a horizontal viewport. Extra cards off-screen to the right. Prev/Next arrow buttons positioned flanking the slider (or in the top-right of the section header).
- Tablet layout (768-1023px): 2 cards visible.
- Mobile layout (< 768px): 1 card visible with `snap-x snap-mandatory overflow-x-auto` native scroll; slider controls hidden.
- Auto-advance: every 5 seconds, the track shifts by one card width. Pauses on hover, on pointer-down (user dragging), and when the page is not visible (use `document.visibilityState`).
- Drag-to-swipe: Framer Motion `drag="x"` with `dragConstraints` + `dragElastic: 0.1`. On drag end, snap to the nearest card index based on drag offset.
- Pagination dots: rendered below the slider, one per card. Active dot is `bg-navara-orange w-6`, inactive dots are `bg-navara-blue/20 w-2`. Clicking a dot jumps to that index.
- Use the existing `ServiceCard.jsx` component for each slide (do not duplicate its style). Pass `animationDelay={0}` since the slider controls enter/exit animation.
- Reduced motion: disables auto-advance and drag elasticity. Dots still clickable.
- RTL: slider direction reverses — first card appears on the right, arrow directions swap.

Integrate into `Home.jsx`:
- Replace the `<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">` + mapped `ServiceCard` block at lines 285-289 with `<ServicesSlider services={SERVICES} />`.
- Keep the H2, subheading, and the "View all services" CTA below.

### Acceptance
- Services section shows 3 cards at a time on desktop with an auto-advance that cycles through all 5 services every 25 seconds.
- Prev/Next arrow buttons or drag gestures navigate the slider smoothly.
- Pagination dots track the active index.
- On mobile, the slider degrades to a native snap-scroll strip (no custom controls).
- Hover pauses auto-advance.
- RTL flips direction correctly.

---

## Section 5 — `line-shade-wrapper` Equivalent (Section-Boundary Line Accent)

### Current State
`SectionDivider.jsx` is used between some sections with three shape variants (wave, slant, curve). It's a solid-coloured SVG shape — functional as a separator but not decorative as a motif.

### Reference Behavior
The reference's `line-shade-wrapper` is a horizontal repeating line pattern (thin, often with a gradient from opaque to transparent) that spans the width of a section at its boundary. The lines subtly shift or parallax on scroll, giving the illusion of depth and forward momentum. Sometimes angled diagonally.

### Required Implementation

New component: `src/components/layout/LineShadeWrapper.jsx`.

- Accepts `{ variant, color, direction, density }`:
  - `variant`: `'horizontal'` | `'diagonal'` (default `'horizontal'`)
  - `color`: Tailwind-compatible hex or token (default `'#06AED5'` — navara-turquoise)
  - `direction`: `'up'` | `'down'` (parallax scroll direction)
  - `density`: `'sparse'` | `'normal'` | `'dense'` (number of lines)
- Renders an `absolute inset-0 overflow-hidden pointer-events-none` container.
- Inside, renders N horizontal lines (10/20/40 based on density) as `<motion.div>` elements:
  - Each line: `absolute w-full h-px` with a `bg-gradient-to-r` from `transparent` to the `color` at 40% opacity to `transparent`.
  - Spaced evenly via inline `style={{ top: \`${(i / N) * 100}%\` }}`.
  - Each line gets a slightly different horizontal offset animation (parallax feel): lines near the top move `x: [-10, 10]` over 12s, lines near the bottom move `x: [10, -10]` over 10s, etc.
- Scroll-linked variant: when `direction` is set, use `useScroll` + `useTransform` to shift line opacity or vertical position based on section scroll progress.
- Diagonal variant: same but each line is rotated 15deg and extends beyond the viewport width.
- Reduced motion: renders static lines, no animation, no scroll-linking.

### Usage
Place `LineShadeWrapper` as a child of four key sections:
1. Immediately inside the hero section (below `HeroWaveBackdrop`, above text content) at low density / sparse / navara-turquoise.
2. Inside the "Why Navara" (blue) section at diagonal variant / navara-orange at 20% opacity.
3. Inside the "Stats" (dark) section at normal density / navara-orange / down direction.
4. Inside the "How We Work Summary" section at sparse / navara-blue at 10% opacity.

Do NOT remove `SectionDivider` usage — `LineShadeWrapper` layers *inside* sections, not between them.

### Acceptance
- Each of the four target sections shows a subtle layered line pattern that animates/parallaxes on scroll or time.
- Lines are non-interactive (`pointer-events-none`).
- No visual clash with existing content — lines sit behind (`z-0`) while content sits above (`z-10+`).
- Mobile: lines still render but with reduced count to prevent clutter.

---

## Section 6 — Additional "Alive" Touches

### 6.1 Wave Motif Reuse
Apart from the hero, render a large decorative `wave_pattern_02.png` at very low opacity as a scroll-parallax background element in:
- The "Why Navara" section — positioned bottom-right, rotated 180deg, at `opacity-[0.07]`, floating with `y: [0, -15, 0]` 6s loop.
- The Footer — full-width wave at `opacity-[0.05]` above the footer content, static by default.

### 6.2 Scroll-Linked Progress Accent
On `Home.jsx`, add a `motion.div` fixed to the right edge of the viewport (bottom-16 right-8, `hidden lg:block`) that shows a thin vertical line with a filled portion tracking `scrollYProgress`. Height `h-40`, width `w-[2px]`, `bg-navara-orange/60`. Hidden on mobile.

### 6.3 Section Heading Reveal
Wrap every `<h2>` in `Home.jsx` that currently uses `<FadeUp>` with `<RevealText as="h2">` instead (the clip-path reveal) — this is more dramatic than a fade. Keep existing className and i18n key.

### 6.4 CTA Buttons Magnetic Wrapping
Every primary and secondary button on the page (hero, services CTA, case study CTA, final CTA banner) must be wrapped in `<MagneticHover strength={0.3}>`. Currently only hero CTAs have this.

### 6.5 Cursor-Reactive Orb (Desktop Only)
Optional stretch: a small trailing orb that follows cursor position with spring physics on the hero section only. Pointer-fine media-query gated. Hidden on touch / reduced motion.

---

## Section 7 — File Change Summary

### New files
- `frontend/src/components/ui/HeroWaveBackdrop.jsx`
- `frontend/src/components/ui/ServicesSlider.jsx`
- `frontend/src/components/layout/LineShadeWrapper.jsx`
- `frontend/public/images/hero-wave-back.png` (copied from `navara_assets/Links/back.png`)
- `frontend/public/images/wave-pattern-01.png` (copied from `navara_assets/patterns/wave_pattern_01.png`)
- `frontend/public/images/wave-pattern-02.png` (copied from `navara_assets/patterns/wave_pattern_02.png`)

### Files to modify
- `frontend/src/components/ui/Button.jsx` — complete motion rewrite (Section 1)
- `frontend/src/components/layout/Navbar.jsx` — animated link swap + underline (Section 2)
- `frontend/src/pages/Home.jsx` — swap orbs for `HeroWaveBackdrop`; swap services grid for `ServicesSlider`; add `LineShadeWrapper` to four sections; wrap h2s in `RevealText`; wrap all CTAs in `MagneticHover`; add scroll progress accent
- `frontend/src/components/layout/Footer.jsx` — add decorative wave overlay
- `frontend/src/styles/globals.css` — any additional keyframes (minimal; most motion via Framer Motion)

### Files NOT to touch
- `frontend/src/pages/Services.jsx`, `About.jsx`, `Industries.jsx`, `HowWeWork.jsx`, `Contact.jsx`
- Any dashboard file (`frontend/src/pages/dashboard/*`)
- i18n locale JSONs (no new copy required for this pass)
- Data model (`mockDashboard.js`)
- Existing animation utilities beyond where specified

---

## Section 8 — Constraints & Non-Goals

### Constraints
- No new animation library (no GSAP, no ScrollTrigger, no Lottie). Framer Motion + CSS only.
- No TypeScript migration.
- No breakage of `prefers-reduced-motion` or RTL behavior. Every new motion must guard against both.
- No new i18n keys — all pass-three changes are visual / motion layer only.
- All new components follow the existing PropTypes convention used in the codebase.
- No bundle-size regression > 30KB gzipped (mostly the wave PNG assets should be optimized to < 150KB each).

### Non-Goals
- No dashboard changes. The dashboard is considered done as of pass two.
- No content/copy changes. The client will provide new copy in a later phase.
- No changes to inner pages (Services, About, Industries, HowWeWork, Contact) — hero/home-only pass.
- No video/audio assets.
- No refactor of existing animation utilities — only additive.
- No cursor-effects library (the optional trailing orb in 6.5 is vanilla Framer Motion if implemented at all).

---

## Section 9 — Acceptance Criteria (Must Pass)

- [ ] **Buttons**: Primary, secondary, WhatsApp all show a coloured sweep-fill + label-lift + trailing arrow animation on hover. Reduced-motion users see only colour change.
- [ ] **Navbar**: Desktop nav links exhibit the label-swap-upward + underline-wipe-in behavior on hover. Active route persists the underline and turquoise colour. RTL mirrors correctly.
- [ ] **Hero backdrop**: Shows moving wave layers (two counter-scrolling wave patterns) + decorative poster + ambient orbs. Respects `prefers-reduced-motion`. No horizontal overflow on any viewport.
- [ ] **Services slider**: Services section renders as a horizontal slider with 3 visible cards on desktop, auto-advance every 5s, drag-to-navigate, pagination dots, and degrades to snap-scroll on mobile.
- [ ] **LineShadeWrapper**: Four sections (hero, why-navara, stats, how-we-work) each contain a subtle animated line-shade layer. No content overlap issues.
- [ ] **Wave motif reuse**: Wave PNG appears decoratively in at least 3 places (hero, why-navara or footer, stats or footer).
- [ ] **Scroll progress accent**: Thin vertical scroll indicator visible on desktop in the right edge.
- [ ] **RevealText on h2**: Every h2 in Home.jsx uses the RevealText clip reveal.
- [ ] **Magnetic CTAs**: All primary/secondary CTA buttons page-wide are wrapped in MagneticHover.
- [ ] **Build + lint clean**: `npm run build` and `npm run lint` from `frontend/` produce zero errors and zero new warnings.
- [ ] **Lighthouse performance**: Home page Lighthouse mobile performance score does not drop by more than 3 points vs. current.
- [ ] **Reduced motion**: With OS-level reduced-motion active, zero continuous animation is visible on the home page (static wave, static orbs, no auto-advance slider, no count-up, no scroll parallax).
- [ ] **RTL**: Arabic locale renders correctly — slider direction flips, button sweep mirrors, navbar underline originates from right, waves still cover without clipping.
- [ ] **Viewport parity**: Home page renders cleanly at 375px (iPhone SE), 768px (iPad portrait), 1024px (iPad landscape), 1440px (desktop), and 1920px (full HD).

---

## Section 10 — Inspiration Anchors (Exact Reference Points)

When in doubt, mimic these specific behaviors from https://www.digitalgravity.ae/:

- **Buttons**: every CTA on their site uses the "sweep fill + label lift + arrow slide-in" pattern. Open their site and hover any primary button.
- **Nav links**: hover any top-nav link — see the label-flip + underline-wipe.
- **Hero**: their hero uses a layered moving visual, not a blurry gradient.
- **`whatWeDo__slider`**: scroll to their "What We Do" section, inspect the DOM for `class*="whatWeDo__slider"`. The interaction is a 3-up horizontal slider with auto-advance and dots.
- **`line-shade-wrapper`**: inspect the DOM for any element with `line-shade` in the class. These are the horizontal line patterns that layer inside sections as scroll decoration.

The reference is inspiration, not a pixel-copy. Implementation uses our brand palette (`navara-blue`, `navara-orange`, `navara-turquoise`) and our type system (Glancyr, Sherika).

---

## Section 11 — Rollout Order (Recommended)

1. **Setup**: Copy wave assets to `frontend/public/images/`. (10 min)
2. **Button rewrite** (highest visible impact per unit effort). (60 min)
3. **Navbar link animation**. (45 min)
4. **HeroWaveBackdrop**. (90 min)
5. **LineShadeWrapper** + integration into 4 sections. (60 min)
6. **ServicesSlider**. (120 min)
7. **Wave motif reuse + scroll progress + RevealText swap + MagneticHover page-wide**. (60 min)
8. **Polish pass**: RTL sweep, reduced-motion audit, Lighthouse check, Chrome/Firefox/Safari smoke test. (60 min)
9. **Build + lint + commit**. (15 min)

Total: ~8 hours of focused implementation. Recommend committing after each step to allow easy rollback if any item doesn't land well.
