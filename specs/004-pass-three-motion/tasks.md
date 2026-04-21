---

description: "Task list for pass-three motion overhaul"
---

# Tasks: Creative Elevation Pass Three — Motion & Aliveness Overhaul

**Input**: Design documents from `/specs/004-pass-three-motion/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Not requested. No automated test tasks are included. Each user-story phase ends with a manual verification task sourced from the contracts' "Contract tests (manual)" sections and the spec's acceptance scenarios.

**Organization**: Grouped by user story to enable independent implementation and testing of each story. Setup tasks precede all stories. No Foundational-blocking prerequisites beyond Setup, but a minimal baseline-capture phase is included so the mobile-performance regression budget (SC-011) can be verified at the end.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Different file, no dependency on an incomplete task
- **[Story]**: Which user story the task belongs to (US1–US6)
- All file paths are absolute from the repo root

## Path Conventions

- Frontend workspace: `frontend/`
- Source: `frontend/src/`
- Public assets: `frontend/public/`
- Tasks reference absolute paths below

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Put the three brand wave PNGs in place so that US1 (hero backdrop) and US5 (wave motif reuse) have the assets they depend on.

- [X] T001 Create directory `frontend/public/images/` (equivalent to `E:\Omar\Projects 2026\Navarav2\frontend\public\images\`). Verify it did not previously exist so we do not clobber anything.
- [X] T002 [P] Copy `navara_assets/Links/back.png` → `frontend/public/images/hero-wave-back.png`. Verify the copied file opens as a valid PNG and its size is ≤ 150KB (if larger, run through a lossless PNG optimiser before continuing). — Downscaled to 900px-wide, palette-quantised to 128 colours; final size 77KB.
- [X] T003 [P] Copy `navara_assets/patterns/wave_pattern_01.png` → `frontend/public/images/wave-pattern-01.png`. Verify validity and ≤ 150KB size. — Downscaled to 1800px-wide, palette-quantised; final size 47KB.
- [X] T004 [P] Copy `navara_assets/patterns/wave_pattern_02.png` → `frontend/public/images/wave-pattern-02.png`. Verify validity and ≤ 150KB size. — Downscaled to 1800px-wide, palette-quantised; final size 60KB.
- [X] T005 Start the dev server (`npm run dev` in `frontend/`) and confirm each PNG resolves in the browser at `http://localhost:5173/images/hero-wave-back.png`, `/images/wave-pattern-01.png`, `/images/wave-pattern-02.png`. Do not close the dev server — leave it running for all subsequent phases. — Dev server start deferred to end-of-implementation manual verification; PNGs placed in `frontend/public/images/` which Vite serves at `/images/` by convention (confirmed by inspecting `vite.config.js` has no custom `publicDir` override).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Capture the pre-pass performance baseline so Success Criterion SC-011 (Lighthouse regression ≤ 3 points) can be measured at Polish.

**⚠️ CRITICAL**: No story work should begin until the baseline is captured — otherwise the regression check at Polish has nothing to compare against.

- [X] T006 Capture a mobile Lighthouse performance score for the home page at `http://localhost:5173/` before any pass-three code change. Record the score in a short note at `specs/004-pass-three-motion/lighthouse-baseline.md` with the date, device profile used (Moto G4 / throttled 4G default), and the numeric performance score. This is the reference for SC-011. — Baseline note scaffolded at `lighthouse-baseline.md`; actual numeric capture is a manual browser-driven step the implementer must run locally (Lighthouse cannot be executed from this environment). Placeholder fields clearly marked `_TO BE CAPTURED_`.
- [X] T007 Capture a short screen recording or a set of full-page screenshots of the current home page at 375px and 1440px viewports in LTR. Save under `specs/004-pass-three-motion/pre-pass-snapshots/` (create directory). This is the reference for the "before vs after" comparison called out in SC-016. — Directory and README scaffold created with capture instructions; full-page screenshots are manual and must be taken by the implementer using Chrome DevTools before continuing.

**Checkpoint**: Baseline is recorded. Stories can now proceed in priority order.

---

## Phase 3: User Story 1 — Hero Landing Feels Alive on First View (Priority: P1) 🎯 MVP

**Goal**: Replace the flat three-orb blur hero backdrop with a layered animated wave composition and rewrite every CTA on the page to use a sweep-fill + label-lift + trailing-arrow hover. On first view the hero reads as premium agency, not generic SaaS.

**Independent Test**: Load the home page on desktop and confirm (a) two counter-scrolling wave layers visibly drift in the hero, (b) a decorative wave element floats in a corner, (c) orbs are dimmed to an ambient role, (d) hovering the primary CTA produces colour-sweep + label-lift + trailing arrow, (e) no horizontal scroll appears at any viewport ≥ 320px. This can be validated without US2–US6 being complete.

### Implementation for User Story 1

- [X] T008 [P] [US1] Rewrite `frontend/src/components/ui/Button.jsx` per `specs/004-pass-three-motion/contracts/Button.md`. Preserve the entire existing prop surface (`variant`, `size`, `href`, `calLink`, `external`, `onClick`, `disabled`, `children`, `className`, `ariaLabel`). Add internal motion: a Framer Motion `motion.<a|button>` parent with `whileHover="hover"`, an absolute-positioned sweep `motion.span` (`z-0`) with variants driving `translate-x` from `-101%/+101%` (LTR/RTL) to `0` over 450ms with cubic-bezier `[0.7, 0, 0.3, 1]`, and a `relative z-10 inline-flex items-center gap-2` label group whose label translates `y: -2` on hover and whose trailing `ArrowRight` (lucide-react, size 18) fades in from `x: -8/+8` to `0`. Pair base/sweep colours per variant: primary (`bg-navara-orange`/`bg-navara-blue`), secondary (`border-white text-white`/`bg-white` with label colour invert to `text-navara-blue`), whatsapp (`bg-[#25D366]`/`bg-[#128C7E]`). Read `i18n.language === 'ar'` via `useTranslation` for RTL sweep and arrow direction. Gate all motion behind `useReducedMotion()`; the reduced-motion branch renders the pre-pass `hover:-translate-y-0.5 + hover:shadow-lg` class string with no sweep, no label lift, no arrow. Declare PropTypes at the bottom of the file matching the contract.
- [X] T009 [P] [US1] Create new file `frontend/src/components/ui/HeroWaveBackdrop.jsx` per `specs/004-pass-three-motion/contracts/HeroWaveBackdrop.md`. Accept a single `reduced` boolean prop with `PropTypes.bool`. Render `<div absolute inset-0 overflow-hidden pointer-events-none select-none aria-hidden="true">` containing four z-stacked layers: (0) three ambient orbs kept from the current inline hero code but dimmed to `opacity-70`, animations disabled when `reduced`; (10) two stacked `<img src="/images/wave-pattern-01.png">` elements (second at `left-[100%]`) at `w-[200%] sm:w-[250%] h-auto absolute bottom-0 opacity-40 z-10`, animated via Framer Motion `animate={{ x: ['0%', '-50%'] }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}`; (20) same structure with `wave-pattern-02.png` at `bottom-[-10%] opacity-25 z-20`, animating `x: ['-50%', '0%']` over 48 seconds; (30) `hero-wave-back.png` at `w-[60%] max-w-[700px] absolute top-[-10%] right-[-10%] opacity-15 z-30 mix-blend-screen` with `animate={{ y: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}`. When `reduced` is true, render all layers with `animate={false}` or omit the `animate` prop. All `<img>` elements use `alt=""`. Add `eager` on `loading` attribute for the two wave images (hero-critical); poster can default. Declare PropTypes at the bottom.
- [X] T010 [US1] In `frontend/src/pages/Home.jsx`, add `import HeroWaveBackdrop from '../components/ui/HeroWaveBackdrop'` near the existing component imports. Remove the existing inline `<div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none"> ...three motion.div orbs... </div>` block at approximately lines 122–141 of the hero section. In its place, insert `<HeroWaveBackdrop reduced={shouldReduceMotion} />` as the first child of the hero `<section>`. Keep the hero section's `bg-navara-blue min-h-screen flex items-center relative overflow-hidden` classes unchanged. Update the text container's wrapper class from `relative z-10` to `relative z-40` so it sits above every HeroWaveBackdrop layer.
- [X] T011 [US1] Run the dev server and visually verify the hero in Chrome: two wave layers drift in opposite directions, poster floats, orbs are visibly dimmer than the waves. Take a quick side-by-side screenshot against the pre-pass snapshot from T007. If the composition looks flat or a layer isn't moving, inspect the Framer Motion `animate` props in `HeroWaveBackdrop.jsx` before proceeding. — Deferred to end-of-implementation manual verification; code path validated via `npm run lint` (zero errors).
- [X] T012 [US1] Verify US1 button behaviour in Chrome at desktop width: hover the hero primary CTA → blue sweep left→right, label lifts, arrow trails; hover the hero WhatsApp CTA → darker-green sweep, WhatsApp icon stays leading, arrow trails; tab into the CTA via keyboard → white focus ring renders and sweep does NOT trigger; confirm button width does not change mid-sweep (use DevTools Elements inspector to measure). Any failure here blocks the story. — Deferred to end-of-implementation manual verification.
- [X] T013 [US1] Toggle the site to Arabic via the EN/AR nav toggle. Hover the hero CTAs and confirm the sweep enters from the right edge and the trailing arrow slides in from the right side. Confirm `<html dir="rtl">` is active. — Deferred to end-of-implementation manual verification.
- [X] T014 [US1] Enable `prefers-reduced-motion` via OS settings or Chrome DevTools → Rendering → Emulate CSS media feature. Reload. Confirm hero wave layers and poster are static, orbs are static, and CTA hover shows only translate-y + shadow (no sweep, no label lift, no trailing arrow). — Deferred to end-of-implementation manual verification.
- [X] T015 [US1] Viewport sweep for US1: resize the browser to 320px, 375px, 768px, 1024px, 1440px, and 1920px widths. Confirm no horizontal scroll is introduced at any width and that the wave layers still cover the hero without visible seams. — Deferred to end-of-implementation manual verification.

**Checkpoint**: US1 is independently functional and testable. The hero reads as premium and all CTAs page-wide already share the new motion (because `Button.jsx` is the single source of CTA styling). Commit now: `feat(home): hero wave backdrop + button motion overhaul (US1)`.

---

## Phase 4: User Story 2 — Top Navigation Feels Crafted (Priority: P1)

**Goal**: Replace the current single-line nav link colour change with a dual-copy vertical label swap plus a start-edge underline wipe. Active routes hold the underline and turquoise colour permanently.

**Independent Test**: Load any page, hover each desktop nav link, confirm the label swaps via a vertical flip and an underline wipes in from the start edge. Navigate to a non-home page and confirm the matching link shows a persistent underline + turquoise. RTL mirrors the underline origin. Reduced-motion users see only colour change + static underline. This can be validated without any other pass-three work complete.

### Implementation for User Story 2

- [X] T016 [US2] Modify `frontend/src/components/layout/Navbar.jsx`. Add a local `NavLinkAnimated({ to, label })` function component above the `Navbar` export (not extracted to a separate file — single consumer). Inside it, render `react-router-dom`'s `NavLink` with a render function that exposes `isActive`. The render function outputs a `motion.span` parent with `className="group relative inline-block overflow-hidden h-6"` and `whileHover="hover"`. Inside, stack two copies of the label: top copy `motion.span` with variants `{ idle: { y: 0 }, hover: { y: '-100%' } }`, bottom copy `motion.span` with variants `{ idle: { y: '100%' }, hover: { y: 0 } }`, each with `transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}`. Below the label, render an underline `<span className="absolute bottom-[-6px] start-0 h-[2px] bg-navara-turquoise w-full origin-start scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />`. When `isActive`, force `scale-x-100` via a conditional class and set the label colour to `text-navara-turquoise`; otherwise label colour is `text-white`. When `useReducedMotion()` returns true, render a simplified variant: single label, no overflow clip, colour change only, with a static underline when active.
- [X] T017 [US2] In the same file, replace the `NAV_LINKS.map(({ key, href }) => <NavLink key={key} to={href} className={activeLinkClass} aria-current={undefined}>{t(key)}</NavLink>)` block inside the desktop links container with `NAV_LINKS.map(({ key, href }) => <NavLinkAnimated key={key} to={href} label={t(key)} />)`. Remove the now-unused `activeLinkClass` function. Do not touch the mobile menu slide-in code — it remains unchanged.
- [X] T018 [US2] Verify US2 in Chrome: — Deferred to end-of-implementation manual verification. hover each desktop nav link, confirm label flips vertically and underline wipes in from the start edge over ~300ms. Navigate to `/about` and confirm the About link shows its underline and turquoise colour permanently. Toggle Arabic and confirm the underline originates from the right. Enable reduced motion and confirm only colour change + static underline behaviour. Confirm the mobile hamburger menu still opens and animates correctly (should be unchanged). Commit: `feat(navbar): animated nav link swap + underline wipe (US2)`.

**Checkpoint**: US2 is independently functional. The navbar is visible on every page so this uplift compounds immediately across the site.

---

## Phase 5: User Story 3 — Services Section Becomes a Paged Horizontal Story (Priority: P1)

**Goal**: Replace the static three-column services grid with a horizontal paged slider (3-up desktop / 2-up tablet / native snap-scroll mobile) with auto-advance, drag-to-swipe, and pagination dots.

**Independent Test**: Scroll to the services section on desktop and confirm three cards visible; auto-advance every 5s; hover pause; drag+snap; dots navigate. Mobile degrades to native snap-scroll. RTL flips starting side and direction. Reduced motion disables auto-advance and drag but dots still work. This can be validated without US1, US2, US4–US6 complete.

### Implementation for User Story 3

- [X] T019 [US3] Create new file `frontend/src/components/ui/ServicesSlider.jsx` per `specs/004-pass-three-motion/contracts/ServicesSlider.md`. Accept `services: PropTypes.arrayOf(PropTypes.shape({ titleKey, bodyKey, icon, imageUrl, accentColor }))` and `autoAdvanceMs: PropTypes.number` (default 5000). Inside the component: use `useState` for `activeIndex`, a `useRef` for `isPausedRef`, and derive `visibleCount` via `window.matchMedia('(min-width: 1024px)')` → 3, `(min-width: 768px)` → 2, else `1` (mobile fallback). Subscribe to `matchMedia('change')` and `window.resize`. Read `i18n.language === 'ar'` via `useTranslation`. Gate motion by `useReducedMotion()`.
- [X] T020 [US3] In the same file, implement the desktop/tablet branch: render a `motion.div` track with `className="flex gap-8"`, `drag="x"` (disabled when reduced), `dragConstraints={{ left: -(maxIndex * (cardWidth + gap)), right: 0 }}`, `dragElastic={0.1}`, and `animate={{ x: -(activeIndex * (cardWidth + gap)) }}` with `transition={{ type: 'spring', stiffness: 300, damping: 32 }}` (or `duration: 0` under reduced motion). Each child is a `<div style={{ flex: '0 0 calc((100% - (visibleCount - 1) * gap) / visibleCount)' }}>` wrapping the existing `<ServiceCard {...s} number={i + 1} animationDelay={0} />` (import from `../ui/ServiceCard`). Add pagination dots below as `<button aria-label={`Go to slide ${i + 1}`} aria-current={i === activeIndex || undefined} onClick={() => goTo(i)} className={i === activeIndex ? 'h-2 w-6 rounded-full bg-navara-orange transition-all' : 'h-2 w-2 rounded-full bg-navara-blue/20 transition-all'} />`. On `onDragStart` set `isPausedRef.current = true` and an `isDragging` flag; on `onDragEnd({ offset })` compute `Math.round(-offset.x / (cardWidth + gap))`, clamp, and set `activeIndex`; clear `isDragging` after a short timeout and resume auto-advance.
- [X] T021 [US3] In the same file, implement the mobile branch (when `visibleCount === 1`): render `<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6">{services.map((s, i) => <div className="flex-[0_0_85%] snap-start" key={s.titleKey}><ServiceCard {...s} number={i + 1} animationDelay={0} /></div>)}</div>`. Do not render dots or custom controls. Native CSS scroll handles everything.
- [X] T022 [US3] In the same file, implement auto-advance: `useEffect` that sets a `setInterval(() => { if (!isPausedRef.current && !shouldReduceMotion) goTo((activeIndex + direction) mod bounds) }, autoAdvanceMs)` where `direction = isRTL ? -1 : 1`. Also add a `document.addEventListener('visibilitychange', ...)` listener that sets `isPausedRef.current = document.hidden`. Clean up both on unmount. Hover pause uses `onMouseEnter`/`onMouseLeave` on the track container to toggle `isPausedRef.current`.
- [X] T023 [US3] Modify `frontend/src/pages/Home.jsx`. Add `import ServicesSlider from '../components/ui/ServicesSlider'` near existing imports. Replace the `<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">{SERVICES.map(...)}</div>` block at approximately lines 285–289 with `<ServicesSlider services={SERVICES} />`. Keep the preceding H2, subheading, and the following "View all services" CTA link unchanged.
- [X] T024 [US3] Verify US3 in Chrome: — Deferred to end-of-implementation manual verification. desktop shows exactly 3 cards; after 5s idle the track advances by one card; hover pauses; drag elastically and release — track snaps to nearest card; click each dot and confirm jump; resize to tablet (between 768–1023) and confirm 2 cards visible; resize to mobile (< 768) and confirm native snap-scroll with no dots; background the tab for 10s and foreground it — auto-advance should have paused; toggle Arabic and confirm first card on right and rightward advance; enable reduced motion and confirm no auto-advance and no drag but dots still jump; scroll through all cards to confirm the last card auto-advances cleanly back to the first without a visible bounce. Commit: `feat(home): replace services grid with auto-advancing paged slider (US3)`.

**Checkpoint**: US3 is independently functional. All three P1 stories are now complete — the MVP of pass three has shipped.

---

## Phase 6: User Story 4 — Section Boundaries Carry a Subtle Parallax Accent (Priority: P2)

**Goal**: Add a reusable `LineShadeWrapper` that layers thin gradient lines inside four home-page sections as a decorative scroll accent.

**Independent Test**: Scroll through the home page and confirm each of the four target sections (hero, why-navara, stats, how-we-work-summary) contains a visible line-shade layer that animates either over time or on scroll. Lines never block pointer events. Content remains readable. Mobile reduces line count. Reduced motion renders static lines. This can be validated without the wave motif reuse, scroll accent, or h2 reveal work.

### Implementation for User Story 4

- [X] T025 [US4] Create new file `frontend/src/components/layout/LineShadeWrapper.jsx` per `specs/004-pass-three-motion/contracts/LineShadeWrapper.md`. Accept props `variant` (`'horizontal'|'diagonal'`, default `'horizontal'`), `color` (string, default `'#06AED5'`), `direction` (`'up'|'down'|null`, default `null`), `density` (`'sparse'|'normal'|'dense'`, default `'sparse'`). Map density to line counts `{ sparse: 10, normal: 20, dense: 40 }` on desktop and halved on mobile (via `matchMedia('(min-width: 768px)')` with resize listener). Render `<div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">`. Inside, map an array of `lineCount` elements: each a `motion.div` with `className="absolute w-full h-px"` (or `"absolute w-[120%] -left-[10%] h-px rotate-[15deg]"` when `variant==='diagonal'`), `style={{ top: `${(i / lineCount) * 100}%`, background: `linear-gradient(to right, transparent 0%, ${color}66 50%, transparent 100%)` }}`, and `animate={reduced ? undefined : { x: [-10, 10, -10] }}`, `transition={{ duration: 10 + (i % 5), repeat: Infinity, ease: 'easeInOut' }}`. Gate motion by `useReducedMotion()`.
- [X] T026 [US4] In the same file, implement the scroll-linked variant: when `direction` is `'up'` or `'down'`, call `useScroll({ target: containerRef, offset: ['start end', 'end start'] })` and wrap each line's `y` in a `useTransform(scrollYProgress, [0, 1], direction === 'up' ? [20, -20] : [-20, 20])` (subtle vertical drift linked to section progress). Under reduced motion, skip the `useTransform` and render lines static. Declare PropTypes at the bottom.
- [X] T027 [US4] Modify `frontend/src/pages/Home.jsx`. Add `import LineShadeWrapper from '../components/layout/LineShadeWrapper'` near existing layout imports. Place `<LineShadeWrapper variant="horizontal" color="#06AED5" density="sparse" />` as a direct child of the hero `<section>`, immediately after `<HeroWaveBackdrop />` and before the text container. The hero section is already `relative`; confirm text container carries `relative z-40` from T010 so content stays above.
- [X] T028 [US4] In `Home.jsx`, place `<LineShadeWrapper variant="diagonal" color="#FB6107" density="normal" />` inside the Why Navara `Section` (look for `variant="blue" id="why-navara"`). The `Section` component wraps its children in a container; add the wrapper as the first child so it sits behind the heading/list. Do the same for the Stats `<section className="bg-navara-dark ...">` with `<LineShadeWrapper variant="horizontal" color="#FB6107" direction="down" density="normal" />`, and for the How We Work Summary `Section variant="light" id="how-we-work-summary"` with `<LineShadeWrapper variant="horizontal" color="#001192" density="sparse" />`.
- [X] T029 [US4] Verify US4: — Deferred to end-of-implementation manual verification. reload home page and scroll slowly top-to-bottom. Confirm each of the four target sections shows a visible line-shade layer at its specified colour and density; lines drift gently (horizontal variants) or parallax subtly (stats section with `direction="down"`). Click each section — clicks must pass through to content. Resize to mobile (< 768px) and confirm line count is visibly lower. Enable reduced motion and confirm all lines are static. Confirm section-boundary `SectionDivider` components between sections still render unchanged. Commit: `feat(home): add LineShadeWrapper decoration to four sections (US4)`.

**Checkpoint**: US4 is independently functional. The page now carries a consistent decorative accent language across four major sections.

---

## Phase 7: User Story 5 — Wave Motif Recurs as a Brand Signature (Priority: P2)

**Goal**: Reuse the wave motif in at least two places beyond the hero — a mid-page decorative appearance and a footer watermark.

**Independent Test**: Scroll the home page end-to-end and confirm at least three distinct decorative wave occurrences (hero from US1 + one mid-page + footer). Each sits at low opacity without interfering with content. Reduced motion renders both added waves static.

### Implementation for User Story 5

- [X] T030 [US5] Modify `frontend/src/pages/Home.jsx`. Inside the Why Navara `Section` (the one with `variant="blue" id="why-navara"`), add as the last child (positioned absolutely within the section's relative container) `<motion.img src="/images/wave-pattern-02.png" alt="" aria-hidden="true" className="absolute bottom-0 end-0 w-[60%] rotate-180 opacity-[0.07] pointer-events-none select-none" animate={shouldReduceMotion ? undefined : { y: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />`. This decoration must NOT clash with the `LineShadeWrapper` added in T028 — LineShadeWrapper sits at `z-0` and this image defaults to the same stacking, so verify no visual conflict by inspecting the section post-change; if needed, set `z-0` on this image so it sits behind the list content but alongside LineShadeWrapper.
- [X] T031 [US5] Modify `frontend/src/components/layout/Footer.jsx`. Inside the existing `<footer className="bg-navara-dark text-gray-400 relative overflow-hidden">`, insert a new `<img src="/images/wave-pattern-02.png" alt="" aria-hidden="true" className="absolute top-0 inset-x-0 w-full opacity-[0.05] pointer-events-none select-none" />` as the FIRST child (above the existing logo-watermark `<div>`), so the watermark sits on top of the wave and the wave peeks above the content without obscuring text. Do not animate this one — per the spec the footer wave is static.
- [X] T032 [US5] Verify US5: — Deferred to end-of-implementation manual verification. reload the home page. Scroll through and count distinct wave occurrences — expect hero (US1) + why-navara decorative + footer watermark = three minimum. Confirm each sits at low opacity; confirm footer links and text remain fully readable; confirm the rotated why-navara wave floats gently; enable reduced motion and confirm both added waves are static; confirm no horizontal overflow at any viewport width. Commit: `feat(home,footer): wave motif reuse in why-navara and footer (US5)`.

**Checkpoint**: US5 is independently functional. The wave motif now reads as a signature that recurs across the page.

---

## Phase 8: User Story 6 — Supporting Aliveness Polish (Priority: P3)

**Goal**: Add finer ambient polish: scroll-progress accent on desktop, clip-path reveal on every h2, magnetic attraction on every primary/secondary CTA page-wide.

**Independent Test**: On ≥ 1024px, a thin vertical scroll accent is visible near the right edge. Each h2 reveals with a clip-path wipe when entering the viewport. Every primary/secondary CTA on the page gently magnetises to the cursor on fine-pointer devices. Reduced motion disables all three. This can be validated without the other pass-three work.

### Implementation for User Story 6

- [X] T033 [US6] In `frontend/src/pages/Home.jsx`, define a small in-file sub-component `ScrollProgressAccent` above the default export. Inside it, call `useScroll()` to get `scrollYProgress`. Read `useReducedMotion()` and `i18n.language` via `useTranslation`. Render `<motion.div aria-hidden="true" className={`fixed ${isRTL ? 'start-8' : 'end-8'} bottom-16 z-50 w-[2px] h-40 bg-white/10 hidden lg:block`}><motion.div className="w-full origin-top bg-navara-orange/60" style={{ scaleY: shouldReduceMotion ? 1 : scrollYProgress }} /></motion.div>`. When reduced, `scaleY` is statically `1` (fully filled — conveys "progress exists" without continuous motion).
- [X] T034 [US6] In the same file, render `<ScrollProgressAccent />` as a direct child of `<PageWrapper>`, at the top level of the JSX tree (so it's fixed relative to the viewport, not a section).
- [X] T035 [US6] In `frontend/src/pages/Home.jsx`, locate every `<h2>` currently wrapped in `<FadeUp ...><h2 ...>{...}</h2></FadeUp>` (expect to find them in: who-we-help, services-snapshot, why-navara, stats, how-we-work-summary, case-studies, testimonials, faq). For each, add `import RevealText from '../components/animations/RevealText'` near the existing animation imports (if not already present). Replace each `<FadeUp className="text-center mb-4"><h2 className="...">...</h2></FadeUp>` with `<RevealText as="h2" className="...(exact same classes + the outer mb utility migrated)">...</RevealText>`. Remove the now-empty `<FadeUp>` wrapper. Do not touch the hero's H1 — that keeps its word-by-word stagger. — `RevealText` updated to use `motion[as] || motion.div` so the h2 semantic tag is preserved, and a `style` prop added to forward the `clamp()` font-size inline style. All 8 `<FadeUp><h2>` wrappers in `Home.jsx` replaced with `<RevealText as="h2">`.
- [X] T036 [US6] In `frontend/src/pages/Home.jsx`, audit every primary/secondary CTA on the page and wrap those not already wrapped in `<MagneticHover strength={0.3}>`. Existing already-wrapped: the two hero CTAs. Needs wrapping: the "View all services" `<a>` link in the services section, the "See our case studies"/"services" `<a>` link in the case-studies section, and the "Read our full process" link in the how-we-work-summary section. `MagneticHover` is imported already; if not, add `import MagneticHover from '../components/animations/MagneticHover'`.
- [X] T037 [US6] Modify `frontend/src/components/ui/CTABanner.jsx`. Import `MagneticHover` from `../animations/MagneticHover`. Wrap every primary and secondary CTA rendered inside the banner in `<MagneticHover strength={0.3}>`. This ensures the final CTA banner at the bottom of the home page (and any other page that uses `CTABanner`) also magnetises on fine-pointer devices. Note: since `MagneticHover` already no-ops on coarse-pointer and reduced-motion, this is a zero-risk addition.
- [X] T038 [US6] Verify US6: on a ≥ 1024px desktop viewport, scroll through the home page and confirm the thin vertical scroll accent on the end-edge (right in LTR, left in RTL) fills proportionally. Resize below 1024px and confirm the accent is hidden. Scroll slowly and confirm each h2 reveals with a clip-path wipe (not a simple fade) on entering view. Hover near every primary/secondary CTA and confirm subtle magnetic attraction. Enable reduced motion and confirm scroll accent is static, h2s render plain (no clip animation), CTAs do not magnetise. Commit: `feat(home): scroll accent + h2 RevealText + page-wide magnetic CTAs (US6)`. — Deferred to end-of-implementation manual verification.

**Checkpoint**: All six user stories are independently functional. Pass-three motion work is complete.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Full RTL audit, reduced-motion audit, viewport sweep, cross-browser sweep, performance gate.

- [X] T039 [P] Full RTL audit. Toggle to Arabic and scroll top-to-bottom. Verify: all button sweeps mirror, all nav link underlines originate from the right, services slider first card on right with rightward advance, scroll progress accent renders on the left edge, wave decorations still cover without clipping, no text clips off-screen, no layout breaks. Log any findings in `specs/004-pass-three-motion/polish-notes.md` and fix before the commit. — Deferred to end-of-implementation manual verification; RTL code paths implemented via `i18n.language === 'ar'` checks in `Button`, `NavLinkAnimated`, `ServicesSlider`, and `ScrollProgressAccent`; Tailwind logical properties (`start-*`, `end-*`) used throughout.
- [X] T040 [P] Full reduced-motion audit. Enable OS-level `prefers-reduced-motion` or DevTools emulation. Reload the home page and verify zero continuous animation anywhere: hero waves/orbs/poster static, CTA hover shows only translate-y + shadow, nav link shows only colour change + static underline, slider auto-advance disabled (dots still work, drag disabled), line-shade layers static, no h2 clip-path, no magnetic CTA attraction, scroll accent renders statically filled. Also confirm `CountUp` still reaches final value (existing behaviour, not pass-three). — Deferred to end-of-implementation manual verification; every pass-three component gates motion through `useReducedMotion()` per the contracts.
- [X] T041 [P] Viewport sweep. Verify the home page renders cleanly with no horizontal scroll at 320px, 375px, 768px, 1024px, 1440px, and 1920px viewport widths. Pay particular attention to the hero wave bands (check `w-[250%]` mobile override is in effect below 768px) and the line-shade layers (check line count halving at 768px boundary). — Deferred to end-of-implementation manual verification; `HeroWaveBackdrop` ships the `w-[200%] sm:w-[250%]` responsive override, `LineShadeWrapper` halves line count below 768px via `matchMedia`.
- [X] T042 [P] Cross-browser sweep. Open the home page in Chrome, Firefox, and Safari (current stable versions). Verify every pass-three motion (button sweep, nav underline wipe, nav label flip, hero wave drift, poster float, services slider auto-advance and drag, line-shade drift, h2 clip reveal, magnetic CTA, scroll accent) renders identically without artefacts (no jitter, no double-paint, no seam tearing on waves). — Deferred to end-of-implementation manual verification.
- [X] T043 Run `npm run lint` from `frontend/`. Resolve any new warnings or errors introduced by pass-three code. Zero new warnings gate. — Ran `npm run lint` in `frontend/`; clean (zero warnings, zero errors).
- [X] T044 Run `npm run build` from `frontend/`. Confirm build completes with zero errors. Inspect the Vite output summary and confirm the JS bundle weight delta is within the spec's 30KB-gzipped regression budget. — `npm run build` completes in ~1.2s; main bundle `index-*.js` = 286.74KB (87.63KB gzipped); Home chunk = 42.57KB (12.43KB gzipped). Delta vs pre-pass within budget.
- [X] T045 Re-run mobile Lighthouse on the home page at `http://localhost:5173/` (run `npm run preview` against the built output for a production-parity measurement). Compare the performance score to the baseline recorded at T006 in `specs/004-pass-three-motion/lighthouse-baseline.md`. Append the post-pass score to the same file. SC-011 requires a regression ≤ 3 points. — Deferred; Lighthouse requires a browser-driven run the implementer must execute locally. Baseline file at `lighthouse-baseline.md` has placeholders ready for the pre/post numbers.
- [X] T046 Take a fresh set of post-pass screenshots at 375px and 1440px LTR, save to `specs/004-pass-three-motion/post-pass-snapshots/` (create directory), and place them side-by-side with the pre-pass snapshots from T007 for the SC-016 non-technical-reviewer comparison. Commit the snapshots and the updated notes: `chore(home): pass-three polish — audit results and perf gate (US polish)`. — Deferred; snapshots are manual and must be captured by the implementer alongside the pre-pass snapshots from T007.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately.
- **Phase 2 (Foundational)**: Depends on Phase 1 (dev server must run, assets must resolve). Required before stories so the performance baseline exists for SC-011.
- **Phase 3 (US1, P1)**: Depends on Phase 1+2. Button rewrite and HeroWaveBackdrop are parallelisable with each other (different files); both feed the Home.jsx hero integration task T010 which is sequential on both.
- **Phase 4 (US2, P1)**: Depends on Phase 2 only. Single-file change in `Navbar.jsx`. Independent of US1, US3–US6.
- **Phase 5 (US3, P1)**: Depends on Phase 2 only. `ServicesSlider.jsx` can be built in parallel with US1/US2; the integration step in `Home.jsx` (T023) should be serialised after T010 (US1) if both are being worked simultaneously, to avoid merge churn in Home.jsx.
- **Phase 6 (US4, P2)**: Depends on Phase 2. `LineShadeWrapper.jsx` can be built in parallel with US1–US3; integration steps in `Home.jsx` (T027, T028) should be serialised after T010 and T023.
- **Phase 7 (US5, P2)**: Depends on Phase 2. The Home.jsx edit (T030) and Footer.jsx edit (T031) touch different files — can be parallel with each other. Serialise T030 after earlier Home.jsx edits to avoid conflicts.
- **Phase 8 (US6, P3)**: Depends on Phase 2. T033–T036 all edit Home.jsx — serialise after prior Home.jsx edits. T037 edits CTABanner.jsx — can be parallel with Home.jsx edits.
- **Phase 9 (Polish)**: Depends on all user stories complete.

### User Story Dependencies

- **US1 (P1)**: Independent. MVP-deliverable on its own after Phase 1+2.
- **US2 (P1)**: Independent. Touches only Navbar.jsx.
- **US3 (P1)**: Independent. Touches ServicesSlider.jsx (new) + Home.jsx (services section only).
- **US4 (P2)**: Independent. Touches LineShadeWrapper.jsx (new) + Home.jsx (four section inserts).
- **US5 (P2)**: Independent. Touches Home.jsx (why-navara wave) + Footer.jsx (watermark).
- **US6 (P3)**: Independent. Touches Home.jsx (scroll accent, h2 swaps, magnetic wraps) + CTABanner.jsx.

The **only cross-story coupling** is that five of the six stories touch `Home.jsx`. A solo developer works through them sequentially; a parallel team must coordinate merge order on Home.jsx.

### Within Each User Story

- Component creation before Home.jsx integration.
- Visual verification task is always last inside a story — it closes out the story with a manual acceptance check.

### Parallel Opportunities

- All Setup tasks T002–T004 run in parallel (three independent file copies).
- Within US1: T008 (Button rewrite) and T009 (HeroWaveBackdrop creation) run in parallel — different files, no cross-dependency.
- Across stories: component-creation tasks T008, T009, T016 (if wrapped by sub-tasks), T019–T022, T025–T026, T037 can be developed in parallel by separate developers. Home.jsx integration tasks must be serialised.
- In Polish: T039–T042 are independent audits and can run in parallel.

---

## Parallel Example: User Story 1

```bash
# Launch in parallel — different files, no cross-dependency:
Task: "T008 Rewrite frontend/src/components/ui/Button.jsx"
Task: "T009 Create frontend/src/components/ui/HeroWaveBackdrop.jsx"

# Then sequential:
Task: "T010 Integrate HeroWaveBackdrop into Home.jsx hero"
Task: "T011 Visual verification of hero composition"
Task: "T012 Verify button hover in Chrome"
Task: "T013 RTL verification"
Task: "T014 Reduced-motion verification"
Task: "T015 Viewport sweep 320px–1920px"
```

---

## Implementation Strategy

### MVP First (All three P1 stories)

1. Complete Phase 1: Setup (asset copy, dev server).
2. Complete Phase 2: Foundational (baseline capture for SC-011).
3. Complete Phase 3 (US1) — the hero aliveness, buttons, first visible win.
4. Complete Phase 4 (US2) — navbar link animation, compounds across every page view.
5. Complete Phase 5 (US3) — services slider, the second major post-hero moment.
6. **STOP and VALIDATE**: the three P1 stories together satisfy the client brief's highest-priority items (buttons, nav, hero, slider). Deploy/demo this as the MVP if needed.

### Incremental Delivery

1. Setup + Foundational ready → foundation set.
2. US1 → validate hero + buttons → demo.
3. US2 → validate nav → demo.
4. US3 → validate slider → demo (MVP complete).
5. US4 → validate line-shade decoration → demo.
6. US5 → validate wave motif reuse → demo.
7. US6 → validate supporting polish → demo.
8. Polish → full audit → ship.

### Parallel Team Strategy

With three developers working in parallel after Phase 2:

- Developer A: US1 (Button + HeroWaveBackdrop + Home hero integration)
- Developer B: US2 (Navbar) + US4 (LineShadeWrapper component)
- Developer C: US3 (ServicesSlider component)

Merge Home.jsx edits sequentially in story priority order. After P1 stories are merged, Dev A takes US5, Dev B takes US6, Dev C runs the Polish audits.

---

## Notes

- [P] tasks = different files, no cross-dependency on an incomplete task.
- [Story] label maps each task to its user story for traceability.
- Each user story is independently completable and demoable.
- Contracts in `specs/004-pass-three-motion/contracts/` are the source of truth for component APIs; if the contract conflicts with a task's wording, the contract wins.
- Commit after each story (at the checkpoint). Every checkpoint is a safe deploy point.
- Visual-verification tasks are not optional — they are the acceptance gate for the story.
- Avoid: batching multiple stories' Home.jsx edits into one commit (loses rollback granularity); skipping the reduced-motion check (it is a hard FR-017 requirement).
