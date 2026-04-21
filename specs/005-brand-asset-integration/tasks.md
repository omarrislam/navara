# Tasks: Visual Identity & Creative Asset Integration

**Input**: Design documents from `/specs/005-brand-asset-integration/`
**Prerequisites**: plan.md ✅ spec.md ✅ research.md ✅ data-model.md ✅ contracts/ ✅ quickstart.md ✅

**Organization**: Tasks grouped by user story to enable independent implementation and testing.
**Tests**: Not requested — no test tasks generated.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1–US5)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Copy brand assets to public directory and create the two new reusable components that all subsequent tasks depend on. No page changes yet.

- [X] T001 Create `frontend/public/brand/` directory and copy all 9 brand assets per rename table in `quickstart.md` (run PowerShell copy commands from repo root)
- [X] T002 Create `frontend/src/components/ui/VideoHero.jsx` — full-bleed video background component per `contracts/VideoHero.md`: props `src`, `poster`, `overlayClassName`, `reduced`; renders `<video>` with empty mobile source, base gradient overlay, scroll-driven darkening layer via `useScroll`/`useTransform`, and ambient orb layer; add PropTypes
- [X] T003 [P] Create `frontend/src/components/ui/PhotoBackdrop.jsx` — absolutely-positioned section backdrop per `contracts/PhotoBackdrop.md`: props `src`, `opacity` (default 0.15), `position` (default `'center'`), `blendMode`, `parallax` (default false), `sectionRef`; renders `<img>` or `<motion.img>` with `aria-hidden="true"`, `alt=""`, `loading="lazy"`, `object-cover`; when `parallax=true` apply `useScroll({ target: sectionRef })` + `useTransform(scrollYProgress, [0,1], ['0%','-15%'])` to `y` style; add PropTypes
- [X] T004 Extend `frontend/src/components/layout/Section.jsx` — add optional `backdrop` prop that renders before the inner `max-w` container div, allowing `PhotoBackdrop` to bleed full-width outside the 1200px constraint; keep all existing props and behaviour unchanged; add PropTypes entry for `backdrop`

**Checkpoint**: `frontend/public/brand/` has 9 files; `VideoHero.jsx`, `PhotoBackdrop.jsx`, and updated `Section.jsx` exist and are importable.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Extend `CTABanner` with the `backgroundImage` prop. This is foundational because Home's CTA Banner task (B7) depends on it and CTABanner is used on every page.

- [X] T005 Extend `frontend/src/components/ui/CTABanner.jsx` — add optional `backgroundImage` (string) prop; when provided, render `<PhotoBackdrop src={backgroundImage} opacity={0.15} />` as the first child inside the `<section>` element (the section must remain `relative overflow-hidden`); import `PhotoBackdrop`; add PropTypes entry; existing usage with no `backgroundImage` prop must be unchanged

**Checkpoint**: Foundation complete — all new components and prop extensions exist. User story phases can begin.

---

## Phase 3: User Story 1 — Cinematic Video Hero (Priority: P1) 🎯 MVP

**Goal**: Replace the static orb backdrop on the Home hero with a live video background; add a secondary video hero to the HowWeWork page. These two routes deliver the highest-impact cinematic first impression.

**Independent Test**: Open `/` — video plays muted and looped in full-bleed behind hero text. Switch to reduced-motion in browser DevTools — static poster image replaces video. Scroll down — hero overlay darkens smoothly. Open `/how-we-work` — secondary video plays in the hero with a heavier overlay.

### Implementation for User Story 1

- [X] T006 [US1] Update `frontend/src/pages/Home.jsx` — replace `<HeroWaveBackdrop reduced={shouldReduceMotion} />` with `<VideoHero src="/brand/video-hero.mp4" poster="/brand/ab-figure.png" reduced={shouldReduceMotion} />`; import `VideoHero` and remove `HeroWaveBackdrop` import; the hero `<section>` keeps `bg-navara-blue min-h-screen flex items-center relative overflow-hidden`
- [X] T007 [US1] Update hero layout in `frontend/src/pages/Home.jsx` — change the hero content container from `text-center` to `text-center lg:text-start`; update hero `<h1>` inline style to `fontSize: 'clamp(2.8rem, 8vw, 6rem)'`; add eyebrow horizontal rule `<span className="block w-8 h-px bg-navara-orange mb-4" aria-hidden="true" />` between the eyebrow `<p>` and the `<h1>`; update eyebrow `<p>` classes to `text-xs tracking-[0.2em] uppercase font-semibold text-navara-turquoise`; update CTA button container from `justify-center` to `justify-center lg:justify-start`
- [X] T008 [P] [US1] Update `frontend/src/pages/HowWeWork.jsx` — add `useReducedMotion` import from `framer-motion`; replace the entire `<div aria-hidden>` wave-pattern backdrop div inside the hero `<section>` with `<VideoHero src="/brand/video-secondary.mp4" poster="/brand/ab-burst.png" overlayClassName="from-navara-blue/95 via-navara-blue/75 to-navara-blue/90" reduced={shouldReduceMotion} />`; import `VideoHero`; keep all other hero content unchanged

**Checkpoint**: US1 complete — video plays on Home and HowWeWork; reduced-motion shows poster; hero text is left-aligned on desktop; scroll darkening works.

---

## Phase 4: User Story 2 — Atmospheric Photography Backdrops (Priority: P2)

**Goal**: Add atmospheric photography backdrop layers to every section defined in the background strategy table across all 6 pages and the footer. Each backdrop is a `PhotoBackdrop` or decorative `motion.img` at a specified opacity, adding depth without overriding content legibility.

**Independent Test**: Load each route and verify each section listed in the backdrop table has a visible (but subtle) photographic texture. Check that no text is obscured. Inspect that images have `alt=""` and `aria-hidden="true"`. Verify no layout shift during image load.

### Implementation for User Story 2

- [X] T009 [P] [US2] Update Home Services Snapshot section in `frontend/src/pages/Home.jsx` — add `backdrop={<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.08} />}` to the `<Section variant="white" id="services-snapshot">` component; also change section variant from `"white"` to `"light"` to give texture visible contrast; import `PhotoBackdrop`
- [X] T010 [P] [US2] Update Home Stats Bar section in `frontend/src/pages/Home.jsx` — add `<PhotoBackdrop src="/brand/ab-figure.png" opacity={0.20} />` as the first child directly inside the raw `<section className="bg-navara-dark py-20 relative overflow-hidden">` element (before the `max-w` container div); add `border-s-2 border-navara-orange ps-4` wrapper div around each stat block's `CountUp` + label, keeping `text-center px-4 py-4` on the outer div
- [X] T011 [P] [US2] Update Home CTA Banner in `frontend/src/pages/Home.jsx` — pass `backgroundImage="/brand/poster-arch.png"` to `<CTABanner headingKey="home.cta.h2" bodyKey="home.cta.body" backgroundImage="/brand/poster-arch.png" />`
- [X] T012 [P] [US2] Update About hero section in `frontend/src/pages/About.jsx` — change `<Section variant="gradient" paddingY="py-32">` to include `backdrop={<PhotoBackdrop src="/brand/ab-figure.png" opacity={0.25} />}`; add eyebrow orange rule `<span className="block w-8 h-px bg-navara-orange mb-4" aria-hidden="true" />` before the `<h1>` inside the `FadeUp`; import `PhotoBackdrop`
- [X] T013 [P] [US2] Update About Approach section in `frontend/src/pages/About.jsx` — change the Approach `<Section variant="white">` to `<Section variant="white" backdrop={<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.06} />}>`; add `border-s-2 border-navara-turquoise ps-4` wrapper div around each pillar's text content `<div>` inside the approach pillars grid
- [X] T014 [P] [US2] Update Services hero section in `frontend/src/pages/Services.jsx` — change hero `<Section variant="gradient" paddingY="py-32">` to include `backdrop={<PhotoBackdrop src="/brand/ab-burst.png" opacity={0.15} position="center" className="scale-150" />}`; update hero `<h1>` inline style to `fontSize: 'clamp(3rem, 8vw, 5.5rem)'`; import `PhotoBackdrop`
- [X] T015 [P] [US2] Update Services philosophy / CTA sections in `frontend/src/pages/Services.jsx` — add `<PhotoBackdrop src="/brand/ab-lightbeam.png" opacity={0.20} />` as first child of the orange CTA `<section className="bg-navara-orange py-16 relative overflow-hidden">`; also wrap the philosophy `<Section variant="light">` with `backdrop={<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.05} />}`
- [X] T016 [P] [US2] Update Industries hero section in `frontend/src/pages/Industries.jsx` — change hero `<Section variant="gradient" paddingY="py-32">` to include `backdrop={<PhotoBackdrop src="/brand/ab-lightbeam.png" opacity={0.25} position="left center" />}`; import `PhotoBackdrop`
- [X] T017 [P] [US2] Update Industries cards grid section in `frontend/src/pages/Industries.jsx` — change industry cards `<Section variant="white">` to include `backdrop={<PhotoBackdrop src="/brand/ab-figure.png" opacity={0.10} />}`; add `backdrop-blur-sm bg-white/80` to each `IndustryCard`'s outer wrapper (update `IndustryCard.jsx` if needed to accept a `className` or `glassy` prop — check the component first)
- [X] T018 [P] [US2] Update HowWeWork Process Steps section in `frontend/src/pages/HowWeWork.jsx` — change process steps `<Section variant="white">` to include `backdrop={<PhotoBackdrop src="/brand/ab-burst.png" opacity={0.08} />}`; import `PhotoBackdrop`
- [X] T019 [P] [US2] Update Contact hero section in `frontend/src/pages/Contact.jsx` — change hero `<Section variant="gradient" paddingY="py-28">` to include `backdrop={<PhotoBackdrop src="/brand/poster-arch.png" opacity={0.20} />}`; add an explicit dark overlay by adding `className="from-navara-blue/95 to-navara-blue/85 bg-gradient-to-b"` to the Section (or keep gradient variant and rely on PhotoBackdrop beneath); import `PhotoBackdrop`
- [X] T020 [P] [US2] Update Footer in `frontend/src/components/layout/Footer.jsx` — add `<PhotoBackdrop src="/brand/ab-texture.png" opacity={0.05} />` as the first child inside the `<footer className="bg-navara-dark text-gray-400 relative overflow-hidden">` element, before the existing wave image and watermark logo; import `PhotoBackdrop`

**Checkpoint**: US2 complete — every route has at least one backdrop-enhanced section; no text legibility issues; all backdrop images are `aria-hidden`, `alt=""`, `loading="lazy"`; no layout shift on load.

---

## Phase 5: User Story 3 — Scroll-Triggered Content Reveals (Priority: P3)

**Goal**: Apply stagger-reveal variants to multi-child section content across pages, and horizontal slide-in animations to split-layout image panels.

**Independent Test**: Scroll through the About page — the Story section image panel slides in from the right on first viewport intersection. Scroll through Home — each section's content fades in with visible stagger between children. Enable reduced-motion — all elements appear immediately with no animation.

### Implementation for User Story 3

- [X] T021 [US3] Update About Story section in `frontend/src/pages/About.jsx` — replace the `<FadeUp delay={0.15}><img src={brandSilk} ...></FadeUp>` image panel with a `<motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="relative">` wrapping an `<img src="/brand/ab-phone.png" alt="" aria-hidden="true" className="w-full max-w-sm mx-auto lg:max-w-none rounded-2xl object-contain" loading="lazy" />`; respect `shouldReduceMotion` by adding `useReducedMotion` import and conditionally setting `initial` / `animate` to static values when true; import `useReducedMotion` from `framer-motion`
- [X] T022 [P] [US3] Apply stagger-reveal container/item variants to Home Why Navara section in `frontend/src/pages/Home.jsx` — add `container` / `item` variant objects at the top of the component; wrap the `WHY_POINTS` list `<div className="space-y-8 max-w-3xl mx-auto">` in a `<motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>` and apply `variants={item}` to each `<motion.div key={key}>` child (replacing the existing per-item `initial`/`whileInView`/`transition` props); when `shouldReduceMotion` is true, omit animation by setting `initial="visible"` on the container
- [X] T023 [P] [US3] Apply stagger-reveal variants to About Why Navara section in `frontend/src/pages/About.jsx` — same pattern as T022: add `container`/`item` variants; wrap the WHY_POINTS list in a `motion.div variants={container}` with `whileInView`; apply `variants={item}` to each child `motion.div`; gate on `useReducedMotion`
- [X] T024 [P] [US3] Apply stagger-reveal variants to HowWeWork Benefits section in `frontend/src/pages/HowWeWork.jsx` — wrap the benefits grid `<div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">` in a `motion.div` with stagger container variant and `whileInView`; apply item variant to each `FadeUp`-wrapped benefit; gate on `useReducedMotion`

**Checkpoint**: US3 complete — multi-child sections reveal with visible stagger; About Story image panel slides in; reduced-motion suppresses all transitions.

---

## Phase 6: User Story 4 — Consistent Brand Typography (Priority: P4)

**Goal**: Upgrade H1 and H2 clamp values across all 6 pages and standardize eyebrow copy treatment (sizing, tracking, orange rule).

**Independent Test**: View H1 on each page — at desktop (1280px) the heading is noticeably larger than before. Find any eyebrow `<p>` element — it has `text-xs tracking-[0.2em] uppercase font-semibold` classes and is followed by an orange rule and then the H1/H2.

### Implementation for User Story 4

- [X] T025 [P] [US4] Update all section H2 clamp values in `frontend/src/pages/Home.jsx` — change all `clamp(2rem, 5vw, 3rem)` occurrences on `<h2>` and `<RevealText as="h2">` elements to `clamp(2rem, 5vw, 3.5rem)` (there are ~7 occurrences); update the Stats Bar H2 from `clamp(1.8rem, 4vw, 2.8rem)` to `clamp(2rem, 5vw, 3.5rem)` (use replace_all carefully — check each occurrence)
- [X] T026 [P] [US4] Update all heading clamp values and eyebrow styles in `frontend/src/pages/About.jsx` — H1: `clamp(2.5rem, 6vw, 4rem)` → `clamp(2.8rem, 8vw, 5.5rem)`; all H2s: `clamp(2rem, 5vw, 3rem)` → `clamp(2rem, 5vw, 3.5rem)`; eyebrow `<p>` classes: add `text-xs tracking-[0.2em] uppercase font-semibold` (the About page has no explicit eyebrow paragraph — add one before the hero H1 if it doesn't exist, using translation key `about.hero.eyebrow` or reuse the existing body as sub-heading pattern)
- [X] T027 [P] [US4] Update heading clamp values in `frontend/src/pages/Services.jsx` — H1 already updated in T014 to `clamp(3rem, 8vw, 5.5rem)`; update all section H2s from `clamp(2rem, 5vw, 3rem)` to `clamp(2rem, 5vw, 3.5rem)` where they exist (check the service block H2s at `clamp(1.3rem, 3vw, 1.8rem)` — leave these as-is since they are not page-level section headings)
- [X] T028 [P] [US4] Update heading clamp values in `frontend/src/pages/Industries.jsx` — H1: `clamp(2.5rem, 6vw, 4rem)` → `clamp(2.8rem, 8vw, 5.5rem)`; H2s: `clamp(2rem, 5vw, 3rem)` → `clamp(2rem, 5vw, 3.5rem)`
- [X] T029 [P] [US4] Update heading clamp values in `frontend/src/pages/HowWeWork.jsx` — H1: `clamp(2.5rem, 6vw, 4rem)` → `clamp(2.8rem, 8vw, 5.5rem)`; H2s: `clamp(2rem, 5vw, 3rem)` → `clamp(2rem, 5vw, 3.5rem)`
- [X] T030 [P] [US4] Update heading clamp values in `frontend/src/pages/Contact.jsx` — H1: `clamp(2.5rem, 6vw, 4rem)` → `clamp(2.8rem, 8vw, 5.5rem)`; H2: `clamp(1.8rem, 4vw, 2.5rem)` → `clamp(2rem, 5vw, 3.5rem)`

**Checkpoint**: US4 complete — all page H1s visibly larger on desktop; eyebrow rules appear consistently above key headings; no hardcoded font sizes, all use `clamp()` inline style pattern.

---

## Phase 7: User Story 5 — Decorative Accent Assets (Priority: P5)

**Goal**: Add floating/composited decorative accent images (lightbeam, phone, glitch) to specific sections as purely visual embellishments. These are `motion.img` elements with idle float animations and reduced-motion gates.

**Independent Test**: View the Why Navara section on Home — a light beam image is visible at the right edge with a subtle floating animation. Enable reduced-motion — the image remains visible but static. View the About Why Navara section — a glitch portrait image is composited with screen blend mode.

### Implementation for User Story 5

- [X] T031 [US5] Add `ab-lightbeam.png` float accent to Home Why Navara section in `frontend/src/pages/Home.jsx` — inside the Why Navara `<Section variant="blue" id="why-navara">`, add a `<motion.img src="/brand/ab-lightbeam.png" alt="" aria-hidden="true" loading="lazy" className="absolute end-0 top-1/4 w-48 opacity-30 pointer-events-none select-none hidden lg:block" animate={shouldReduceMotion ? {} : { y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />` before the section content; the Section's `relative overflow-hidden` will clip the image at the right edge
- [X] T032 [P] [US5] Add `ab-phone.png` floating element to Home Case Studies section in `frontend/src/pages/Home.jsx` — inside the case-studies `<Section variant="white" id="case-studies">`, add a `<motion.img src="/brand/ab-phone.png" alt="" aria-hidden="true" loading="lazy" className="absolute end-0 top-8 w-48 opacity-70 pointer-events-none select-none hidden lg:block" animate={shouldReduceMotion ? {} : { y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }} />` positioned to the right of the heading area; the element is partially off-screen (clipped by overflow-hidden)
- [X] T033 [P] [US5] Add `ab-glitch.png` accent to About Why Navara section in `frontend/src/pages/About.jsx` — inside the Why Navara `<Section variant="blue">`, add a `<motion.img src="/brand/ab-glitch.png" alt="" aria-hidden="true" loading="lazy" className="absolute end-0 top-1/3 w-36 pointer-events-none select-none hidden lg:block" style={{ opacity: 0.15, mixBlendMode: 'screen', rotate: '12deg' }} animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />`; ensure `useReducedMotion` is imported
- [X] T034 [P] [US5] Add `ab-glitch.png` accent to HowWeWork Benefits section in `frontend/src/pages/HowWeWork.jsx` — inside the Benefits `<Section variant="light">`, add a `<motion.img src="/brand/ab-glitch.png" alt="" aria-hidden="true" loading="lazy" className="absolute end-0 top-0 w-28 pointer-events-none select-none hidden lg:block" style={{ opacity: 0.20, mixBlendMode: 'screen' }} animate={shouldReduceMotion ? {} : { y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} />`; ensure `useReducedMotion` is imported

**Checkpoint**: US5 complete — accent images visible in designated sections; idle float visible in standard mode; static in reduced-motion; all assets composited with `aria-hidden` and `loading="lazy"`.

---

## Phase 8: Polish & QA

**Purpose**: Cross-cutting verification, RTL, mobile, reduced-motion, and accessibility QA.

- [X] T035 [P] Run `npm run lint` inside `frontend/` — fix any ESLint errors introduced by new imports or JSX changes across all modified files
- [ ] T036 [P] Verify asset audit — open each page in the browser and confirm all 9 brand assets (`video-hero.mp4`, `video-secondary.mp4`, `ab-phone.png`, `ab-texture.png`, `ab-figure.png`, `ab-lightbeam.png`, `ab-burst.png`, `ab-glitch.png`, `poster-arch.png`) appear at least once with their designated roles; open DevTools Network tab to confirm no 404s
- [ ] T037 [P] Mobile QA at 375px — check all 6 routes: video hero shows poster image; backdrop images display with object-cover; no layout shift; typography scales correctly; split sections stack vertically; floating accents hidden (`hidden lg:block`)
- [ ] T038 RTL QA — switch to Arabic in Navbar; verify on all 6 pages: split layouts mirror (image panel on opposite side); `border-s-*` and `ps-*` logical properties align correctly; typography aligns right; hero content aligns right on desktop, center on mobile; parallax remains vertical-only
- [ ] T039 Reduced-motion QA — enable `prefers-reduced-motion` via Chrome DevTools Rendering tab; verify on all 6 pages: video replaced by poster image; all `motion.div` / `motion.img` animations suppressed; stagger reveals appear immediately; float accents are static; no janky fallback states
- [ ] T040 Lighthouse / performance QA — run Lighthouse on `/` at 1280px; confirm CLS score is 0 (no layout shift from asset loading); confirm no render-blocking resources added; verify `preload="none"` on both videos in DevTools Network waterfall

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately. T001 is prerequisite for T006–T034 (assets must exist). T002 (VideoHero) blocks T006, T008. T003 (PhotoBackdrop) blocks T009–T020, T031–T034. T004 (Section.jsx) blocks T009–T018.
- **Phase 2 (Foundational)**: T005 (CTABanner) depends on T003 (PhotoBackdrop). Blocks T011.
- **Phase 3 (US1)**: Depends on T001, T002, T004. T006 and T007 must be done sequentially (both edit Home.jsx). T008 can be parallel to T006/T007.
- **Phase 4 (US2)**: Depends on T003, T004, T005. All T009–T020 are parallel since they edit different files, except T009 and T010 and T011 which all edit `Home.jsx` — these must be sequential.
- **Phase 5 (US3)**: T021 depends on T001 (asset exists). T022–T024 each edit different files — parallel. T022 and T006/T007 both edit `Home.jsx` — must be sequential within Home.jsx edits.
- **Phase 6 (US4)**: T025 edits `Home.jsx` — after all other Home.jsx tasks. T026–T030 edit different files — parallel.
- **Phase 7 (US5)**: T031 and T032 both edit `Home.jsx` — sequential after all other Home edits. T033 edits `About.jsx`, T034 edits `HowWeWork.jsx` — parallel with each other.
- **Phase 8 (Polish/QA)**: After all implementation phases complete.

### Files edited per page (edit sequentially within each file)

| File | Tasks that modify it |
|------|---------------------|
| `Home.jsx` | T006, T007, T009, T010, T011, T022, T025, T031, T032 |
| `About.jsx` | T012, T013, T021, T023, T026, T033 |
| `Services.jsx` | T014, T015, T027 |
| `Industries.jsx` | T016, T017, T028 |
| `HowWeWork.jsx` | T008, T018, T024, T029, T034 |
| `Contact.jsx` | T019, T030 |
| `Footer.jsx` | T020 |
| `Section.jsx` | T004 |
| `CTABanner.jsx` | T005 |
| `VideoHero.jsx` | T002 (create) |
| `PhotoBackdrop.jsx` | T003 (create) |

### Recommended single-developer sequence (Home.jsx batched)

```
T001 → T002 → T003 → T004 → T005
→ T006 → T007 → T009 → T010 → T011 → T022 → T025 → T031 → T032   (all Home.jsx changes in one session)
→ T008 → T018 → T024 → T029 → T034   (HowWeWork.jsx)
→ T012 → T013 → T021 → T023 → T026 → T033   (About.jsx)
→ T014 → T015 → T027   (Services.jsx)
→ T016 → T017 → T028   (Industries.jsx)
→ T019 → T030   (Contact.jsx)
→ T020   (Footer.jsx)
→ T035 → T036 → T037 → T038 → T039 → T040   (QA)
```

---

## Parallel Execution Examples

### Phase 1 parallel batch (after T001)
```
T002: Create VideoHero.jsx
T003: Create PhotoBackdrop.jsx
```
*(T004 depends on T003 being defined first, so run after)*

### Cross-page parallel batch (after Phase 2 complete)
```
T008: HowWeWork hero video      (HowWeWork.jsx)
T014: Services hero backdrop    (Services.jsx)
T016: Industries hero backdrop  (Industries.jsx)
```

### Phase 6 typography parallel batch
```
T026: About.jsx typography
T027: Services.jsx typography
T028: Industries.jsx typography
T029: HowWeWork.jsx typography
T030: Contact.jsx typography
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001–T004)
2. Complete Phase 2: CTABanner extension (T005)
3. Complete Phase 3: Video Hero (T006–T008)
4. **STOP and VALIDATE**: Video plays on Home; reduced-motion shows poster; HowWeWork has secondary video
5. Demo to client — highest-impact change delivered first

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. US1 (Video Heroes) → Cinematic hero on Home and HowWeWork
3. US2 (Photography Backdrops) → All sections have atmospheric depth
4. US3 (Scroll Reveals) → Content arrives purposefully on scroll
5. US4 (Typography) → Headlines are architecturally large
6. US5 (Accent Assets) → Final layer of decorative richness

---

## Notes

- All tasks editing the same file must be done sequentially in the same session to avoid conflicts
- Commit after each phase or after each file is fully updated
- All decorative images: `alt=""`, `aria-hidden="true"`, `loading="lazy"`
- All motion variants: gated on `useReducedMotion()` via `shouldReduceMotion`
- No new npm packages — all tools already in `package.json`
- `border-s-*` and `ps-*` (logical properties) are RTL-safe — prefer over `border-l-*` / `pl-*`
- When adding `<motion.img>` float accents inside `<Section>`, they render inside the inner container div — add `className="absolute"` and verify Section's `relative isolate` context clips them correctly; use `overflow-hidden` on the Section if needed
