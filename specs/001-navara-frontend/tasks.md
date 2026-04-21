---
description: "Task list for Navara Frontend Website implementation"
---

# Tasks: Navara Frontend Website

**Input**: Design documents from `specs/001-navara-frontend/`
**Prerequisites**: plan.md ✅ · spec.md ✅ · research.md ✅ · data-model.md ✅ · contracts/ ✅

**Tests**: No automated tests in MVP scope — visual verification at three breakpoints
(375px, 768px, 1280px) in both LTR and RTL modes per quickstart.md.

**Organization**: Tasks are grouped by user story to enable independent implementation
and delivery of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1–US5)
- File paths are relative to repository root

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Scaffold the project and configure all build tooling so every subsequent task
has a working dev environment.

- [x] T001 Scaffold Vite + React project at repository root: `npm create vite@latest . -- --template react` then verify `npm run dev` starts
- [x] T002 [P] Install all npm dependencies: react-router-dom framer-motion lucide-react react-hook-form @formspree/react i18next react-i18next react-helmet-async tailwindcss autoprefixer postcss
- [x] T003 [P] Configure Tailwind CSS with Navara design tokens in `tailwind.config.js` — add navara-blue, navara-orange, navara-turquoise, navara-white, navara-dark, navara-light color tokens and glancyr + sherika font families
- [x] T004 Convert source font files (.otf) to .woff2 and copy to `src/assets/fonts/`; add all `@font-face` declarations (Glancyr 400/600/700, Sherika 300/400/500/700) to `src/styles/globals.css`; verify Sherika Arabic glyph coverage for unicode-range split
- [x] T005 [P] Copy and verify images from `navara_assets/web-ready/` to `src/assets/images/`: navara-logo-white-200w.png, navara-logo-white-500w.png, navara-logo-white-100w.png, navara-logo-simplified.svg, wave_pattern_01.png, wave_pattern_02.png; confirm wave patterns < 150KB
- [x] T006 [P] Configure i18next in `src/i18n.js` with en.json and ar.json locale files; create `src/locales/en.json` and `src/locales/ar.json` with initial structure (nav keys, common CTA keys, footer keys)
- [x] T007 [P] Create `.env.example` with VITE_FORMSPREE_FORM_ID, VITE_BOOKING_URL, VITE_WHATSAPP_URL; create local `.env` with placeholder values; add `.env` to `.gitignore`
- [x] T008 [P] Create `src/config/links.js` exporting BOOKING_URL and WHATSAPP_URL constants from import.meta.env with safe fallbacks
- [x] T009 [P] Configure ESLint + Prettier: create `.eslintrc.cjs` (react + react-hooks rules) and `.prettierrc` (singleQuote: true, semi: false); verify `npm run lint` passes on scaffolded code

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core layout components and routing that every user story page depends on.
No user story work can begin until this phase is complete.

**⚠️ CRITICAL**: All phases 3–7 depend on this phase being complete.

- [x] T010 Create `src/components/animations/FadeUp.jsx` — Framer Motion `whileInView` wrapper with `opacity:0,y:30 → opacity:1,y:0`, duration 0.6s, easeOut, `viewport:{once:true,amount:0.2}`, `useReducedMotion` guard that collapses all motion values to instant state
- [x] T011 [P] Create `src/components/layout/Section.jsx` (SectionWrapper) — renders `<section>` with `id` prop, `variant` prop (white/light/blue/gradient backgrounds), default `py-24`, max-width container `max-w-[1200px] mx-auto px-6 md:px-8`
- [x] T012 [P] Create `src/components/ui/Button.jsx` — primary (orange), secondary (white outline), and whatsapp (green) variants; `size` prop (md/sm); renders `<a>` when `href` provided; `disabled` state; hover `translateY(-2px)` suppressed under `prefers-reduced-motion`
- [x] T013 [P] Create `src/components/ui/CTABanner.jsx` — full-width gradient section (`#001192 → #06AED5`), accepts `headingKey`, optional `bodyKey`, FadeUp entrance; primary Button (Book a Call, href=BOOKING_URL) and WhatsApp Button (href=WHATSAPP_URL)
- [x] T014 [P] Create `src/components/ui/ProcessStep.jsx` — step number (navara-orange Glancyr Bold), title, body; `isLast` prop hides connector; `animationDelay` for sequential Framer entrance; horizontal connector line (navara-turquoise) hidden on mobile
- [x] T015 Create `src/components/layout/Navbar.jsx` — sticky `position:sticky top-0 z-[1000]` always `bg-navara-blue`; logo (44px, links to `/`); navigation links in spec order with active route turquoise underline; "Book a Call" orange CTA (sm size); EN|AR language toggle calling `i18n.changeLanguage()`; mobile hamburger opening full-screen overlay with Framer stagger entrance; `aria-label="Main navigation"` + `aria-current="page"` on active link
- [x] T016 Create `src/components/layout/Footer.jsx` — `bg-navara-dark`; 4-column grid (`grid-cols-4 md:grid-cols-2 sm:grid-cols-1`): col1 logo+tagline, col2 services links, col3 company links, col4 WhatsApp+social; bottom bar with copyright + ad spend note; all link text from i18n keys; hover `text-navara-turquoise`
- [x] T017 Set up `src/App.jsx` — React Router v6 `<BrowserRouter>` + `<Routes>`; wrap with Framer `<AnimatePresence mode="wait">`; `useEffect` watching `i18n.language` to set `document.documentElement.dir` and `document.documentElement.lang`; import all 6 page components; add `<Navbar>` and `<Footer>` outside routes

**Checkpoint**: Dev server shows Navbar + Footer on all routes. Language toggle switches dir. FadeUp animates correctly. Lint passes.

---

## Phase 3: User Story 1 — Prospective Client Discovers Navara (P1) 🎯 MVP

**Goal**: Deliver a fully functional Home page with all 10 sections, brand CTAs, and SEO
meta tags so a first-time visitor can discover Navara's value proposition and take action.

**Independent Test**: Navigate to `/`, verify all 10 sections render with correct content,
"Book a Call" opens BOOKING_URL, WhatsApp button opens WHATSAPP_URL, FAQ accordion
opens/closes, all animations play (then test with reduced-motion disabled). Confirm no
pricing text appears anywhere on the page.

- [x] T018 [P] [US1] Create `src/components/ui/ServiceCard.jsx` — icon (28px navara-turquoise), H3 (navara-blue), body (text-[#555]); `bg-white border-t-4 border-navara-turquoise rounded-xl shadow-sm p-8`; hover `translateY(-8px) shadow-xl`; FadeUp with `animationDelay` prop
- [x] T019 [P] [US1] Create `src/components/ui/StatCounter.jsx` — animated count-up number on viewport enter using Framer Motion; accepts `value`, `suffix`, `label` props; respects `useReducedMotion` (shows final value instantly)
- [x] T020 [P] [US1] Create `src/components/ui/TestimonialCard.jsx` — placeholder card: large quotation mark, quote text, name+title+company, 5-star rating row (navara-orange); empty state label "Client testimonial coming soon"
- [x] T021 [P] [US1] Create `src/components/ui/FAQAccordion.jsx` — single-open accordion; `items` array prop `{id, questionKey, answerKey}`; Framer `layout` animation on answer panel; `AnimatePresence` for mount/unmount; chevron rotates 180° when open; keyboard: Enter/Space toggles, arrow keys move focus; `aria-expanded` + `aria-controls`; reduced-motion: instant show/hide
- [x] T022 [US1] Create `src/pages/Home.jsx` with all 10 sections:
  Section 1 Hero: `bg-navara-blue` with wave_pattern_01.png overlay (opacity 15%), min-h-screen centered; eyebrow, H1 (FadeUp delay 0.2s), body (delay 0.4s), CTA buttons (delay 0.6s), support line; wave pattern CSS keyframes slow drift
  Section 2 Trust Strip: `py-12 bg-white`; centered heading; proof chips (turquoise border); placeholder client logo row (gray boxes "Client logos — coming soon"); partnerships placeholder strip
  Section 3 Who We Help: `bg-navara-light`; H2 + body; 6 industry chips (clickable → /industries); Framer stagger entrance left-to-right; chip hover fills navara-blue
  Section 4 Services Snapshot: `bg-white`; H2 + subheading; 5 ServiceCard components (BarChart2, Target, Layers, Palette, FileText icons); 3-top 2-bottom grid; "Explore Our Services" outline link → /services
  Section 5 Why Navara: `bg-navara-blue text-white`; H2; 5 numbered points (large orange number + Glancyr heading + Sherika body); sequential Framer fade-in from left stagger 0.2s
  Section 6 How We Work Summary: `bg-navara-light`; H2; 5 ProcessStep components (horizontal desktop, stacked mobile); "See How We Work" → /how-we-work
  Section 7 Proof/Case Studies: `bg-white`; H2 + intro; 3 placeholder case study cards (dashed border, gray bg, "Case study coming soon"); grayed "View Selected Work" CTA
  Section 8 Testimonials: `bg-navara-light`; H2; 3 TestimonialCard placeholders (carousel on mobile, grid on desktop)
  Section 9 FAQ: `bg-white`; FAQAccordion with 7 items from spec §7.1 Section 9
  Section 10 CTA: CTABanner component with Home-specific heading key
- [x] T023 [P] [US1] Add all Home page i18n keys to `src/locales/en.json` and `src/locales/ar.json` — hero copy, trust strip, who we help, services cards, why navara 5 points, process 5 steps, FAQ 7 items, CTA text; Arabic copy from Navara company profile documents
- [x] T024 [P] [US1] Add React Helmet Async `<Helmet>` to Home page: title, meta description, og:title, og:description, og:image; verify `<html lang>` attribute is set by i18n handler

**Checkpoint**: Home page fully functional, all 10 sections visible, CTAs work, FAQ opens/closes, animations play, reduced-motion tested, no pricing visible, EN/AR toggle works on this page.

---

## Phase 4: User Story 2 — Visitor Explores Services, Industries, and About (P2)

**Goal**: Deliver the Services, Industries, and About pages so visitors can evaluate
Navara's offering and brand story before reaching out.

**Independent Test**: Navigate to `/services`, `/industries`, `/about`; verify all
service blocks and industry cards render with correct content; confirm no pricing
appears; verify CTA banners work; confirm About page mission/vision cards display.

- [x] T025 [P] [US2] Create `src/components/ui/IndustryCard.jsx` — icon (navara-turquoise default, navara-orange on hover), H3 (navara-blue), body; `bg-white border-t-4 border-navara-turquoise rounded-xl shadow-sm`; hover `translateY(-8px) shadow-xl` + icon color transition; FadeUp with stagger delay
- [x] T026 [US2] Create `src/pages/Services.jsx` with 4 sections:
  Section 1 Hero: gradient bg; H1 + body
  Section 2 Core Services: 6 service blocks in alternating layout (text left/right, icon placeholder); Service 1–6 from spec §7.3 with description and included items list; no pricing/tiers
  Section 3 Service Philosophy Note: `bg-navara-light`; centered note text (no package/pricing)
  Section 4 CTA Band: CTABanner with Services-specific heading key
- [x] T027 [US2] Create `src/pages/Industries.jsx` with 4 sections:
  Section 1 Hero: gradient bg; H1 + body
  Section 2 Industry Cards Grid: `bg-white`; 3-col grid (2 tablet, 1 mobile); 7 IndustryCard components with icons from spec §7.4
  Section 3 Market Focus: `bg-navara-light`; 2-column Egypt + KSA with positioning statements
  Section 4 CTA Banner: CTABanner with Industries-specific heading key
- [x] T028 [US2] Create `src/pages/About.jsx` with 7 sections:
  Section 1 Hero: gradient bg `py-32`; H1 + body
  Section 2 Our Story: `bg-white`; 2-col text left, wave pattern image right
  Section 3 Mission + Vision: `bg-navara-light`; 2 large side-by-side cards (Target icon navara-orange / Eye icon navara-turquoise)
  Section 4 Why Navara: same 5-point component as Home §5, `bg-navara-blue`
  Section 5 Our Approach: `bg-white`; 5 approach pillars (icon + title + body)
  Section 6 Markets We Serve: `bg-navara-light`; Egypt + KSA 2 cards with positioning
  Section 7 CTA Banner: CTABanner with About-specific heading key
- [x] T029 [P] [US2] Add all Services, Industries, and About page i18n keys to `src/locales/en.json` and `src/locales/ar.json`
- [x] T030 [P] [US2] Add React Helmet Async `<Helmet>` to Services, Industries, and About pages with per-page title/description/OG tags from spec §9

**Checkpoint**: All three pages render correctly, IndustryCards hover correctly, no pricing text, CTA banners functional, About mission/vision cards display, SEO meta tags present.

---

## Phase 5: User Story 4 — Visitor Submits a Contact Inquiry (P2)

**Goal**: Deliver a fully functional Contact page with a validated form that submits to
Formspree and shows inline success/error feedback.

**Independent Test**: Navigate to `/contact`; fill required fields (Full Name,
Business/Company, Market, WhatsApp Number); click submit; verify success message appears
inline; then submit without required fields and verify inline validation errors appear.

- [x] T031 [US4] Create `src/pages/Contact.jsx` with 2 sections:
  Section 1 Hero: gradient bg `py-28`; H1 + body + Book a Call button + WhatsApp button
  Section 2 Contact Split Layout: `bg-navara-light`; 2-col grid: left = contact info cards (email, WhatsApp, office, hours, social links) + "what to expect" note; right = contact form
- [x] T032 [US4] Implement contact form within Contact.jsx using React Hook Form + Formspree (@formspree/react useForm hook): all 10 fields per data-model.md ContactInquiry spec; required-field validation with inline error messages; multi-checkbox for Services of Interest; full-width orange Submit button with loading state; inline success state (hides form, shows confirmation) and error state (shows error above button); form `aria-label`, `htmlFor`/`id` pairs, `role="alert"` on error, `role="status"` on success
- [x] T033 [P] [US4] Add all Contact page i18n keys to `src/locales/en.json` and `src/locales/ar.json` — all field labels, placeholder text, dropdown options, validation error messages, success message, error message; Arabic translations for all form copy
- [x] T034 [P] [US4] Add React Helmet Async `<Helmet>` to Contact page with title/description/OG tags from spec §9

**Checkpoint**: Form submits to Formspree (use test form ID), success message appears inline, required field validation prevents empty submission, all field labels render in AR mode.

---

## Phase 6: User Story 3 — Visitor Understands the Working Process (P3)

**Goal**: Deliver the How We Work page with the 5-step vertical timeline and client
benefits section.

**Independent Test**: Navigate to `/how-we-work`; verify 5 steps render in order with
step numbers, titles, and bodies; connector lines visible on desktop; stacked on mobile;
client benefits section renders; closing note renders; CTA banner works.

- [x] T035 [US3] Create `src/pages/HowWeWork.jsx` with 5 sections:
  Section 1 Hero: `bg-navara-blue` with wave pattern; H1 + body
  Section 2 Five-Step Process: `bg-white`; vertical timeline desktop (left line, alternating left/right content); 5 ProcessStep components (01–05 from spec §7.5); each step animates sequentially on scroll; step number navara-orange, connector navara-turquoise; mobile: vertical card stack
  Section 3 What This Means for Clients: `bg-navara-light`; 3-col grid: Clarity, Accountability, Quality Control with icons and descriptions
  Section 4 Closing Note: `bg-navara-blue text-white text-center`; closing quote text
  Section 5 CTA Banner: CTABanner with HowWeWork-specific heading key
- [x] T036 [P] [US3] Add all How We Work page i18n keys to `src/locales/en.json` and `src/locales/ar.json`
- [x] T037 [P] [US3] Add React Helmet Async `<Helmet>` to How We Work page

**Checkpoint**: Timeline renders correctly on desktop (alternating layout) and mobile (stacked), step animations trigger on scroll, reduced-motion tested, SEO tags present.

---

## Phase 7: User Story 5 — Arabic-Speaking Visitor Uses the Site in Arabic (P3)

**Goal**: Ensure every page is fully functional in Arabic RTL mode with correct layout
mirroring and complete Arabic translations.

**Independent Test**: Click AR toggle; navigate all 6 pages; verify RTL direction is
applied, all text is in Arabic, all layouts mirror correctly (nav, columns, card
alignment, form labels), contact form labels are in Arabic.

- [x] T038 [P] [US5] Complete `src/locales/ar.json` — fill all remaining Arabic translation values from Navara company profile and website copy documents; replace any placeholder Arabic strings with correct Arabic copy for all 6 pages
- [x] T039 [US5] RTL layout verification and fixes pass — test all 6 pages in Arabic RTL mode at 375px, 768px, 1280px; fix any directional layout breaks: flex-row reversals, text alignment, icon placement, Navbar link order, Footer column order, form field alignment; use CSS logical properties and Tailwind `rtl:` variants
- [x] T040 [P] [US5] If Sherika does not cover Arabic glyphs (verified in T004): add `unicode-range: U+0600-06FF` descriptor to Sherika `@font-face` rules in `src/styles/globals.css` and add system Arabic font fallback (`'Noto Sans Arabic', 'Arabic Typesetting', sans-serif`) for AR text

**Checkpoint**: All 6 pages render correctly in AR RTL mode at all 3 breakpoints. Language toggle switches correctly in both directions. Contact form labels are in Arabic.

---

## Final Phase: Polish & Cross-Cutting Concerns

**Purpose**: Performance, accessibility, and code quality improvements across all stories.

- [x] T041 Implement `React.lazy` + `Suspense` code splitting for all 6 page components in `src/App.jsx`; wrap `<Routes>` in `<Suspense fallback={null}>` or minimal spinner
- [x] T042 [P] Add `loading="lazy"` to all non-hero images across all 6 pages; verify hero images are NOT lazy-loaded (above the fold)
- [x] T043 [P] Accessibility audit — verify on all pages: `aria-label` on all interactive elements, visible focus rings (`outline` not removed without replacement), keyboard navigation through Navbar and FAQ accordion, color contrast AA compliance on all `bg-navara-blue` text
- [x] T044 [P] Responsive layout verification — navigate all 6 pages at 375px (mobile), 768px (tablet), 1280px (desktop) in Chrome DevTools; fix any overflow, grid, or text-wrapping issues
- [x] T045 [P] No-pricing verification — full-page text scan on all 6 rendered pages for currency symbols (`$`, `£`, `€`, `ر.س`), pricing words ("package", "tier", "plan", "price", "cost", "rate"); remove any found
- [x] T046 [P] Run `npm run lint` and resolve all ESLint + Prettier errors to zero warnings
- [x] T047 Validate `specs/001-navara-frontend/quickstart.md` by following steps from a clean environment; update any steps that are incorrect or outdated
- [x] T048 [P] Verify all placeholder sections are clearly labeled: case study cards show "Case study coming soon", testimonial cards show "Client testimonial coming soon", logo placeholders labeled "Client logos — coming soon", partnership badges labeled as placeholders

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — **BLOCKS all user stories**
- **US1/Phase 3**: Depends on Foundational completion
- **US2/Phase 4**: Depends on Foundational completion — can run in parallel with US1 if staffed
- **US4/Phase 5**: Depends on Foundational completion — can run in parallel with US1/US2
- **US3/Phase 6**: Depends on Foundational completion — can run after US1 (reuses ProcessStep from T014)
- **US5/Phase 7**: Depends on all pages being built (Phases 3–6) — must be last story phase
- **Polish (Final Phase)**: Depends on all user story phases completing

### User Story Dependencies

- **US1 (P1)**: Can start after Foundational — no dependencies on other stories
- **US2 (P2)**: Can start after Foundational — independent of US1
- **US4 (P2)**: Can start after Foundational — independent of US1/US2
- **US3 (P3)**: Can start after Foundational — reuses ProcessStep (T014) from Foundational
- **US5 (P3)**: **Depends on US1–US4 being complete** — tests all pages in AR mode

### Within Each User Story

- Page component tasks depend on their child component tasks being complete
- i18n key tasks [P] can run in parallel with component implementation once structure is known
- SEO Helmet tasks [P] can run in parallel with page implementation

### Parallel Opportunities

All tasks marked [P] in the same phase can run simultaneously.

**Phase 1 parallel cluster**: T002, T003, T005, T006, T007, T008, T009 (after T001 scaffolding)
**Phase 2 parallel cluster**: T010, T011, T012, T013, T014 (after T015 and T016 finish)
**Phase 3 parallel cluster**: T018, T019, T020, T021 (before T022); then T023, T024 with T022

---

## Parallel Example: Phase 3 (US1 — Home Page)

```bash
# Run simultaneously after Foundational phase:
Task T018: Create ServiceCard.jsx
Task T019: Create StatCounter.jsx
Task T020: Create TestimonialCard.jsx
Task T021: Create FAQAccordion.jsx

# Then:
Task T022: Create Home.jsx (depends on T018–T021 + T014 ProcessStep)

# Run in parallel with T022:
Task T023: Add Home i18n keys to en.json + ar.json
Task T024: Add Home Helmet SEO tags
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001–T009)
2. Complete Phase 2: Foundational (T010–T017) — **CRITICAL blocker**
3. Complete Phase 3: US1 Home page (T018–T024)
4. **STOP and VALIDATE**: Home page fully functional at all breakpoints, EN+AR, no pricing
5. Ship MVP if needed — site has a working home page

### Incremental Delivery

1. Phases 1–2 → Foundation ready
2. Phase 3 → Home page ✅ → MVP deliverable
3. Phase 4 → Services + Industries + About ✅ → Full brand site
4. Phase 5 → Contact form ✅ → Lead capture functional
5. Phase 6 → How We Work ✅ → All 6 pages complete
6. Phase 7 → Arabic RTL ✅ → Bilingual site complete
7. Final Phase → Production-ready

### Parallel Team Strategy

With two developers:
- Dev A: Phase 3 (Home page)
- Dev B: Phase 4 (Services, Industries, About)
- Both depend on Phase 2 completion; both can proceed independently

---

## Notes

- `[P]` = different files, no unresolved dependencies — safe to run in parallel
- `[US?]` label maps task to the user story it delivers value for
- No automated tests in MVP — manual visual verification per quickstart.md
- Commit after each task or logical group
- Stop at any phase checkpoint to validate independently
- All i18n key tasks can overlap with component implementation once key names are decided
- T004 (font conversion) is a prerequisite blocker for visual correctness — do not skip
