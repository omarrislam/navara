# Tasks: Navara Homepage v2 Complete Redesign

**Input**: Design documents from `specs/006-navara-homepage-v2/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Tests**: No test tasks generated — not requested in spec. Visual QA per `quickstart.md` replaces automated tests.

**Organization**: Tasks are grouped by user story to enable independent delivery of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on other parallel tasks)
- **[Story]**: User story this task belongs to (US1–US4)
- Exact file paths included in every task description

---

## Phase 1: Setup (Design System Foundation)

**Purpose**: Wire in the new design tokens, fonts, and i18n keys that every section depends on. No visible output until a component uses them.

- [x] T001 Add v2 color and font-family tokens to `@theme` block in `frontend/src/styles/globals.css` (add `--color-primary-dark-blue`, `--color-primary-cyan`, `--color-secondary-purple`, `--color-gradient-pink`, `--color-gradient-light-blue`, `--color-bg-light`, `--color-text-dark`, `--color-text-gray`, `--font-handicrafts`, `--font-somar`, `--font-palestine` — do NOT remove existing tokens)
- [x] T002 Add `@font-face` declarations for The Year of Handicrafts (Regular/Medium/SemiBold/Bold/Black), Somar Sans (Regular/Medium/SemiBold/Bold), and Palestine (Regular) in `frontend/src/styles/globals.css` — use exact paths from `quickstart.md` Step 1 (Somar Sans subfolder has spaces; Palestine filename has parentheses)
- [x] T003 [P] Add `homeV2` English translation keys (hero, logos, whoWeAre, services, process, testimonials, riskReversal) to `frontend/src/locales/en.json` using the full seed from `quickstart.md` Step 2
- [x] T004 [P] Add `homeV2` Arabic translation keys to `frontend/src/locales/ar.json` — use Arabic copy from `docs/navara-homepage-speckit-v2-FINAL.md` sections for each section heading, body, and CTA

**Checkpoint**: `npm run dev` — DevTools `Computed` tab should show `--color-primary-dark-blue: #060078`; `t('homeV2.hero.cta')` in browser console should return the correct English string.

---

## Phase 2: Foundational (Global Components + Page Scaffold)

**Purpose**: Restyle the shared Navbar and Footer to the v2 design, and create the Home.jsx page scaffold with correct section IDs. These must be in place before any section component is assembled into the page.

**⚠️ CRITICAL**: Complete before Phase 3 section work.

- [x] T005 Restyle Navbar in `frontend/src/components/layout/Navbar.jsx`: change background from old navara-blue to transparent-at-top / `bg-primary-dark-blue` on scroll, replace logo src with `/brand/web-ready/logo/navara-logo-white-200w.png`, change CTA button to gradient `from-[#060078] via-[#52379f] to-[#ffa5cd]`, change link/label font to `font-somar font-medium`, update language toggle label to use `homeV2` keys if not already i18n'd
- [x] T006 [P] Restyle Footer in `frontend/src/components/layout/Footer.jsx`: change background to `bg-primary-dark-blue`, all text to `text-white`, link hover to `hover:text-primary-cyan`, logo to `/brand/web-ready/logo/navara-logo-white-200w.png`, font to `font-somar`
- [x] T007 Create the Home.jsx v2 page scaffold in `frontend/src/pages/Home.jsx`: replace current section content with empty section wrappers that have the correct anchor IDs (`#hero`, `#logos`, `#who-we-are`, `#services`, `#process`, `#testimonials`, `#risk-reversal`, `#faq`) and placeholder text — keep `<Helmet>` and `<PageWrapper>` wrapper; do NOT yet import new components

**Checkpoint**: `npm run dev` — homepage shows placeholder sections with correct IDs, Navbar is dark-blue on scroll, Footer has dark background.

---

## Phase 3: User Story 1 — Prospective Client Conversion Journey (Priority: P1) 🎯 MVP

**Goal**: A visitor can land, understand Navara's value proposition, see social proof and the guarantee, and click "Book Your Free Discovery Call."

**Independent Test**: Load `http://localhost:5173/` in English at 1280px. Scroll through hero → logos → who-we-are → services → testimonials → risk-reversal. Each section renders with correct copy, colors, and gradients. CTA buttons in hero and risk-reversal scroll to `#contact`.

### Implementation for User Story 1

- [x] T008 [P] [US1] Build `HeroSection` in `frontend/src/components/ui/HeroSection.jsx` per `contracts/HeroSection.md`: full-viewport, background image `/brand/blue-background-with-light-blue-background.jpg.jpeg`, gradient overlay, eyebrow/H1/subheadline/CTA/subtext from `t('homeV2.hero.*')` keys, Framer Motion entrance animations wrapped in `useReducedMotion`, `onCtaClick` prop
- [x] T009 [P] [US1] Build `PlatformLogos` in `frontend/src/components/ui/PlatformLogos.jsx` per `contracts/PlatformLogos.md`: responsive grid, `logos` prop array, grayscale-to-color hover, section heading from `t('homeV2.logos.heading')`; use placeholder `<div>` cells with brand name text until actual logo files are available
- [x] T010 [P] [US1] Build `WhoWeAreSection` in `frontend/src/components/ui/WhoWeAreSection.jsx` per `contracts/WhoWeAreSection.md`: 4 blocks from `t('homeV2.whoWeAre.blocks', { returnObjects: true })`, alternating 2-column desktop layout, `border-s-4 border-primary-cyan` on text blocks (logical property for RTL), crystal water background image at 10% opacity, staggered `whileInView` FadeUp
- [x] T011 [P] [US1] Build `ServicesCards` in `frontend/src/components/ui/ServicesCards.jsx` per `contracts/ServicesCards.md`: 3 cards from `t('homeV2.services.cards', { returnObjects: true })`, gradient-text number badges, hover lift + cyan border glow, CTA below cards linking to `#contact`
- [x] T012 [P] [US1] Build `TestimonialsCarousel` in `frontend/src/components/ui/TestimonialsCarousel.jsx` per `contracts/TestimonialsCarousel.md`: `testimonials` prop (pass `TESTIMONIALS` from `mockDashboard.js`), `AnimatePresence` card transition, arrow controls, dot indicators, 5s auto-play with hover-pause; check if `TESTIMONIALS` shape matches the `Testimonial` entity in `data-model.md` — if not, adapt the shape or create 2–3 placeholder objects inline
- [x] T013 [P] [US1] Build `RiskReversal` in `frontend/src/components/ui/RiskReversal.jsx` per `contracts/RiskReversal.md`: dark section with `/brand/dark-picton-blue-abstract-creative-background-design.jpg.jpeg` at 15% opacity, primary + guarantee 2-column layout, cyan emphasis spans for "90 days" and "completely free", oversized white CTA button, circular 90-Day Guarantee badge
- [x] T014 [US1] Assemble US1 sections in `frontend/src/pages/Home.jsx`: import and render HeroSection, PlatformLogos (with placeholder logo array), WhoWeAreSection, ServicesCards, TestimonialsCarousel (pass TESTIMONIALS), RiskReversal in order; wire all CTA `onCtaClick` to smooth-scroll to `#contact`

**Checkpoint**: Full US1 visual walkthrough at 1280px English. All 6 sections render correctly. CTA clicks scroll to contact.

---

## Phase 4: User Story 4 — Mobile Navigation (Priority: P2)

**Goal**: A visitor on a 375px viewport can open the hamburger menu, navigate to a section, and tap the CTA — all without zoom or layout overflow.

**Independent Test**: DevTools → 375px. Tap hamburger → overlay opens with all nav items + language toggle. Tap a nav link → menu closes and page scrolls to section. Tap any CTA button → responds to tap.

### Implementation for User Story 4

- [x] T015 [US4] Add mobile hamburger menu to Navbar in `frontend/src/components/layout/Navbar.jsx`: show `<button>` hamburger icon (Lucide `Menu` / `X`) below `md:` breakpoint; open state renders a full-screen overlay `div` with `z-50 fixed inset-0 bg-primary-dark-blue` showing all nav links, language toggle, and CTA; close on nav link click or X tap; focus trap for accessibility
- [x] T016 [P] [US4] Audit and fix HeroSection at 375px in `frontend/src/components/ui/HeroSection.jsx`: H1 font-size minimum `2.5rem` (clamp handles this), ensure padding doesn't cause overflow, verify CTA button has `min-h-[44px]` touch target
- [x] T017 [P] [US4] Audit and fix ServicesCards at 375px in `frontend/src/components/ui/ServicesCards.jsx`: single-column stacking, full-width cards, verify number badge doesn't overflow card
- [x] T018 [P] [US4] Audit and fix WhoWeAreSection at 375px in `frontend/src/components/ui/WhoWeAreSection.jsx`: blocks stack vertically, no horizontal overflow, `border-s-4` still visible on mobile
- [x] T019 [US4] Audit and fix TestimonialsCarousel at 375px in `frontend/src/components/ui/TestimonialsCarousel.jsx`: single card view, arrow/dot controls visible and tap-friendly (`min-h-[44px]`), card doesn't overflow viewport

**Checkpoint**: At 375px — hamburger opens full-screen menu, no section overflows viewport, all CTAs are tappable.

---

## Phase 5: User Story 2 — Arabic/RTL Language Switching (Priority: P2)

**Goal**: Clicking the language toggle switches all page text to Arabic and mirrors the layout to RTL with no visual breakage.

**Independent Test**: `localStorage.setItem('i18nextLng', 'ar')` + reload. Verify: all text is Arabic, document `dir="rtl"`, `border-s-4` is on the correct (right) side of Who We Are blocks, timeline connector gradient direction is mirrored, hero text aligns right.

### Implementation for User Story 2

- [x] T020 [P] [US2] RTL audit and fix for HeroSection in `frontend/src/components/ui/HeroSection.jsx`: ensure `text-start` (not `text-left`), verify CTA subtext alignment, check animation `x` direction flips when `dir="rtl"` (use `useRTLDirection` hook or inline check)
- [x] T021 [P] [US2] RTL audit and fix for WhoWeAreSection in `frontend/src/components/ui/WhoWeAreSection.jsx`: confirm `border-s-4` renders on right side in RTL, check alternating column order reads correctly in RTL, verify floating orbs don't overlap Arabic text
- [x] T022 [P] [US2] RTL audit and fix for ServicesCards in `frontend/src/components/ui/ServicesCards.jsx`: verify number badge position (top-start), card text direction, gradient number text renders correctly
- [x] T023 [P] [US2] RTL audit and fix for RiskReversal in `frontend/src/components/ui/RiskReversal.jsx`: verify Arabic emphasis spans render inline correctly, guarantee badge position in RTL, button text uses Arabic `homeV2.riskReversal.primary.cta` key
- [x] T024 [P] [US2] RTL audit and fix for Navbar in `frontend/src/components/layout/Navbar.jsx`: verify mobile overlay menu renders RTL, language toggle shows correct label, nav links use `homeV2`-adjacent keys if not already i18n'd
- [x] T025 [US2] Full-page RTL visual QA in `frontend/src/pages/Home.jsx`: verify all 9 sections render correctly in Arabic at 1280px and 375px; update `ar.json` keys for any sections where Arabic copy was missing or placeholder

**Checkpoint**: Load page in Arabic — all text is Arabic, layout is RTL, no English text visible, no layout overflow.

---

## Phase 6: User Story 3 — Process Timeline and FAQ (Priority: P3)

**Goal**: A visitor can read the 5-step process and find answers to FAQ questions before deciding to book.

**Independent Test**: Scroll to Process section — 5 steps animate in sequentially. Scroll to FAQ — clicking a question reveals the answer with smooth transition; only one open at a time.

### Implementation for User Story 3

- [x] T026 [P] [US3] Build `ProcessTimeline` in `frontend/src/components/ui/ProcessTimeline.jsx` per `contracts/ProcessTimeline.md`: 5 steps from `t('homeV2.process.steps', { returnObjects: true })`, gradient numbered circles, desktop 5-column layout with gradient connector lines, mobile vertical stacking, sequential `whileInView` stagger animation per step (0.15s delay × index), CTA button at bottom
- [x] T027 [P] [US3] Update FAQ section wiring in `frontend/src/pages/Home.jsx`: verify existing `FAQAccordion` component is imported and receiving correct i18n keys; if FAQ copy is currently hardcoded, move to `homeV2.faq` translation keys in `en.json` and `ar.json`; apply v2 styling overrides (`border-s-4 border-primary-cyan` on open state, `text-secondary-purple` for question text)
- [x] T028 [US3] Add ProcessTimeline and FAQ to Home.jsx in `frontend/src/pages/Home.jsx`: insert ProcessTimeline (with `id="process"`) and FAQAccordion (with `id="faq"`) in the correct section order; update Navbar "Process" link to `#process`
- [x] T029 [US3] RTL and mobile audit for ProcessTimeline in `frontend/src/components/ui/ProcessTimeline.jsx`: verify RTL gradient connector direction flips, mobile vertical layout correct at 375px, Arabic step titles and descriptions render correctly

**Checkpoint**: Process timeline animates in 5 steps. FAQ accordion opens/closes. Both work in English and Arabic at desktop and mobile.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, performance, and final visual consistency across all delivered stories.

- [x] T030 [P] Audit all 7 new components for `prefers-reduced-motion` compliance: each `motion.*` element MUST check `const reduced = useReducedMotion()` and apply `transition: { duration: reduced ? 0 : ... }` — files: `HeroSection.jsx`, `WhoWeAreSection.jsx`, `ServicesCards.jsx`, `TestimonialsCarousel.jsx`, `RiskReversal.jsx`, `ProcessTimeline.jsx`
- [x] T031 [P] Verify WCAG AA color contrast on dark sections: hero overlay text (white on dark blue), risk-reversal white text on dark, cyan emphasis on dark backgrounds — use browser DevTools accessibility tab or axe extension; fix any violations in `globals.css` overlay opacity or component text color
- [x] T032 [P] Run `npm run lint` in `frontend/` and fix all ESLint and Prettier errors across all new/modified files
- [x] T033 Full QA walkthrough per `quickstart.md` Step 5 checklist: English LTR 1280px → Arabic RTL 1280px → Mobile EN 375px → Mobile AR 375px → reduced-motion → no console errors; document any remaining issues as follow-up tickets

**Checkpoint**: `npm run lint` passes. No console errors. All 4 viewport/language combinations render correctly. Reduced-motion shows no animations.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 complete (tokens must exist before Navbar/Footer can use them)
- **Phase 3 (US1)**: Depends on Phase 2 complete (page scaffold + global components must exist)
- **Phase 4 (US4) and Phase 5 (US2)**: Both depend on Phase 3 complete; can run in parallel with each other
- **Phase 6 (US3)**: Depends on Phase 2 complete (page scaffold); can run in parallel with Phases 4 & 5
- **Phase 7 (Polish)**: Depends on all desired phases complete

### User Story Dependencies

- **US1 (P1)**: Depends on Phases 1 + 2 — no other story dependency
- **US4 (P2)**: Depends on US1 complete (sections must exist to test responsiveness)
- **US2 (P2)**: Depends on US1 complete (sections must exist to test RTL) + T003/T004 (AR keys)
- **US3 (P3)**: Depends on Phase 2 (page scaffold) — can start after T007

### Parallel Opportunities Within Each Phase

**Phase 1**: T003 and T004 (different locale files — run together)

**Phase 3 (US1)**: T008–T013 all target different files — run all 6 together:
- T008 HeroSection.jsx
- T009 PlatformLogos.jsx
- T010 WhoWeAreSection.jsx
- T011 ServicesCards.jsx
- T012 TestimonialsCarousel.jsx
- T013 RiskReversal.jsx

**Phase 4 (US4)**: T016, T017, T018 target different files — run together; T015 and T019 are sequential

**Phase 5 (US2)**: T020–T024 all target different files — run all 5 together

**Phase 7**: T030, T031, T032 run together

---

## Parallel Example: Phase 3 (US1 — Core Build)

```text
Run simultaneously (all different files):
  T008 → frontend/src/components/ui/HeroSection.jsx
  T009 → frontend/src/components/ui/PlatformLogos.jsx
  T010 → frontend/src/components/ui/WhoWeAreSection.jsx
  T011 → frontend/src/components/ui/ServicesCards.jsx
  T012 → frontend/src/components/ui/TestimonialsCarousel.jsx
  T013 → frontend/src/components/ui/RiskReversal.jsx

Then T014 (assembles all 6 into Home.jsx)
```

---

## Implementation Strategy

### MVP First (US1 Only — ~14 tasks)

1. Complete Phase 1 (T001–T004)
2. Complete Phase 2 (T005–T007)
3. Complete Phase 3 US1 (T008–T014)
4. **STOP and VALIDATE**: English desktop homepage works end-to-end, CTAs link to contact
5. Ship or demo MVP

### Incremental Delivery

1. Phases 1–3 → MVP homepage in English at desktop ← **demo point**
2. Add Phase 4 (US4) → mobile responsive ← **mobile ready**
3. Add Phase 5 (US2) → Arabic RTL ← **bilingual ready**
4. Add Phase 6 (US3) → process + FAQ ← **full content complete**
5. Phase 7 → polish + accessibility ← **production ready**

### Parallel Team Strategy (2 developers)

After Phase 2 is done:
- **Dev A**: Phase 3 (US1) then Phase 5 (US2)
- **Dev B**: Phase 6 (US3) then Phase 4 (US4)
- Both merge to Phase 7 together

---

## Notes

- Platform logos (T009) use placeholder divs until client provides SVG files — this does NOT block US1 completion
- `TESTIMONIALS` from `mockDashboard.js` is already imported in Home.jsx — check shape against `data-model.md` Testimonial entity in T012
- `border-s-4` is a Tailwind logical property (start-side border) — use it everywhere `border-l-4` appears in designs for automatic RTL flip
- All CTAs use smooth-scroll to `#contact`; ensure Contact page/section has `id="contact"`
- `[P]` tasks within the same phase touch different files — safe to implement simultaneously in multi-agent mode
