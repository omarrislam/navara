# Tasks: Creative & Animation Elevation

**Input**: Design documents from `specs/003-creative-elevation/`  
**Prerequisites**: plan.md ✅ spec.md ✅ research.md ✅ data-model.md ✅ contracts/ ✅ quickstart.md ✅  
**Tests**: Not requested — no test tasks generated  
**Organization**: Tasks grouped by user story for independent implementation and delivery

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on in-progress tasks)
- **[Story]**: User story this task belongs to (US1–US6)
- All paths relative to `frontend/` unless otherwise noted

---

## Phase 1: Setup — Data, CSS & i18n Foundation

**Purpose**: Shared changes that ALL user stories depend on. Must be complete before any story phase begins.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T001 Extend `CASE_STUDIES` export in `frontend/src/data/mockDashboard.js` — add `accentColor: '#FB6107'` field to each of the 2 existing entries (see data-model.md)
- [X] T002 Extend `TESTIMONIALS` export in `frontend/src/data/mockDashboard.js` — add `videoUrl: null` and `thumbnailUrl: null` fields to each of the 3 existing entries
- [X] T003 [P] Add CSS keyframes and utility classes to `frontend/src/styles/globals.css`: `@keyframes marqueeScroll`, `.marquee-track`, `.marquee-wrapper:hover .marquee-track`, `@keyframes shimmer`, `.skeleton-shimmer`, `.clip-reveal` / `.clip-reveal.visible`, plus reduced-motion overrides for all three (see plan.md Complexity Tracking for justification)
- [X] T004 [P] Update `frontend/src/locales/en.json` — modify `home.hero` object: replace `h1`, `body` keys with `h1Line1: "Structured Growth."`, `h1Line2: "Premium Execution."`, `sub: "One integrated partner for brand, content, and performance."`, `support: "No disconnected activity. No guesswork."` (keep `body` key with existing value, just no longer rendered). Add new `home.stats` object with `heading`, `stat1`–`stat4` each with `number`, `numericValue`, and `label` keys (see data-model.md Derived Data section)
- [X] T005 [P] Update `frontend/src/locales/ar.json` — mirror all changes from T004 with Arabic translations (Arabic hero: `h1Line1: "نمو منظّم."`, `h1Line2: "تنفيذ متميّز."`, `sub: "شريك متكامل واحد للعلامة التجارية والمحتوى والأداء."`, `support: "لا نشاط منفصل. لا تخمين."`, stats section Arabic equivalents)

**Checkpoint**: Foundation ready — all user story phases can now begin

---

## Phase 2: User Story 1 — Hero Banner Overhaul (Priority: P1) 🎯 MVP

**Goal**: Visitor sees a punchy 2-line animated hero with gradient orbs background; body paragraph is gone; scroll indicator bounces at bottom.

**Independent Test**: Load `http://localhost:5173/`, confirm 2-line H1 animates word-by-word, no body paragraph visible, animated orbs in background, bouncing chevron at bottom of hero.

- [X] T006 [US1] Restructure the hero section in `frontend/src/pages/Home.jsx` — replace the single `<h1>` with two-line structure using `t('home.hero.h1Line1')` and `t('home.hero.h1Line2')`. Wrap `"Growth."` / the last word of line 1 in a `<span className="text-navara-orange">`. Add `<p>` for `t('home.hero.sub')`. Remove the `<p>` rendering `t('home.hero.body')` entirely. Keep `t('home.hero.support')` line. Update H1 fontSize to `clamp(2.2rem, 7vw, 5rem)`.
- [X] T007 [US1] Add word-by-word stagger animation to the hero H1 in `frontend/src/pages/Home.jsx` — define `staggerContainer` variants (`staggerChildren: 0.12`) and `wordVariant` (`initial: { opacity: 0, y: 40 }`, `animate: { opacity: 1, y: 0 }`, duration 0.5, ease easeOut). Split each H1 line into individual word `<motion.span>` elements. Wrap both lines in a `<motion.h1>` with the stagger container. Guard with `useReducedMotion` — if true, render plain `<h1>` with no motion.
- [X] T008 [US1] Replace the static wave pattern overlay in the hero section of `frontend/src/pages/Home.jsx` with 3 animated gradient orbs — remove the `<div className="wave-pattern">` element; add a new `<div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">` containing 3 `<motion.div>` orbs: (1) top-right turquoise `w-[600px] blur-[120px] bg-navara-turquoise/20` animating `x/y` over 12s, (2) bottom-left orange `w-[400px] blur-[100px] bg-navara-orange/15` over 10s delay 2s, (3) center `w-[300px] blur-[80px] bg-navara-blue/40` scaling 1→1.2→1 over 8s delay 1s. All capped at `w-[300px]` on mobile. Guard all 3 animations with `useReducedMotion`.
- [X] T009 [US1] Add bouncing scroll indicator to hero section in `frontend/src/pages/Home.jsx` — insert a `<motion.div>` with `className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"` containing a `<ChevronDown>` lucide icon. Animate with `y: [0, 10, 0]`, `transition: { repeat: Infinity, duration: 1.5, ease: 'easeInOut' }`. Guard with `useReducedMotion`.

**Checkpoint**: Hero section fully rebuilt. Load homepage — animated 2-line headline, orbs visible, bouncing chevron. Body paragraph gone.

---

## Phase 3: User Story 2 — Client Logos Marquee (Priority: P1)

**Goal**: Trust section shows an infinite scrolling logo marquee that pauses on hover; shimmer skeleton when no logos.

**Independent Test**: Navigate to the trust section — logos scroll seamlessly, pause on hover, and shimmer placeholders appear when the logos array is empty.

- [X] T010 [US2] Create `frontend/src/components/ui/LogosMarquee.jsx` — accepts `logos` prop (array of `{ id, name, image, type, url, order }`). Filter `type === 'client'` logos into the marquee; `type === 'partner'` logos into a static row below. For empty client logos array: render 6 `<div className="skeleton-shimmer w-24 h-10 rounded">` boxes in a flex row (no text, no "coming soon"). For non-empty: render `<div className="marquee-wrapper overflow-hidden" dir="ltr">` containing `<div className="marquee-track">` with `[...clientLogos, ...clientLogos].map(...)` — second copy gets `aria-hidden="true"`. Each logo: `<img src={logo.image} alt={logo.name} className="h-10 w-auto max-w-[120px] object-contain grayscale hover:grayscale-0 transition-all">`. Partner row below: static flex row of text badges (image support optional later). PropTypes as per `contracts/component-props.md`.
- [X] T011 [US2] Replace the static client logos placeholder in `frontend/src/pages/Home.jsx` (Section 2 — Trust) — import `LogosMarquee`, remove the `[...Array(5)].map(...)` placeholder div and the partner badges static row. Add `import { LOGOS } from '../data/mockDashboard'` at top. Render `<LogosMarquee logos={LOGOS} />` in place of the removed elements.

**Checkpoint**: Trust section shows scrolling marquee (shimmer until logos are uploaded). Hover pauses animation.

---

## Phase 4: User Story 3 — Case Study Image Cards (Priority: P2)

**Goal**: Proof section shows image cards with screenshot + overlay text, or a premium dark placeholder — never a dashed empty box.

**Independent Test**: Scroll to proof section — 3 cards render as either dark navy premium placeholders (when `imageUrl` null) or image-filled cards with gradient overlay showing outcome. No dashed borders. CTA button is enabled.

- [X] T012 [US3] Create `frontend/src/components/ui/CaseStudyCard.jsx` — accepts props `{ clientName, industry, challenge, outcome, imageUrl, accentColor, animationDelay }` per `contracts/component-props.md`. **Placeholder state** (`imageUrl` null): `rounded-2xl aspect-[4/3] bg-navara-blue flex flex-col items-center justify-center` — centered `<Plus size={40}>` icon in `text-navara-orange`, small text "Coming soon" below in `text-white/40`, bottom section with grayed `clientName` + `industry` + `outcome`. **Image state**: outer `group relative aspect-[4/3] rounded-2xl overflow-hidden` with `<motion.img>` filling the container `object-cover w-full h-full` animating `scale` to 1.03 on `whileHover`. Dark gradient overlay `div` with `style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)' }}` positioned absolute inset. Bottom overlay: `clientName` in bold white, `industry` as small pill with `bg-navara-turquoise/20 text-navara-turquoise border border-navara-turquoise/30`, `outcome` in the `accentColor`. Wrap in `<FadeUp delay={animationDelay}>`.
- [X] T013 [US3] Replace case study placeholders in `frontend/src/pages/Home.jsx` (Section 7 — Proof) — define `HOME_CASE_STUDIES` const at top of file sourcing from `import { CASE_STUDIES } from '../data/mockDashboard'` filtered to `status === 'published'`, falling back to 3 placeholder objects `{ clientName: '', industry: '', outcome: '', imageUrl: null, accentColor: '#FB6107' }` if fewer than 3 published. Replace `[...Array(3)].map(...)` grid with `HOME_CASE_STUDIES.map((cs, i) => <CaseStudyCard key={cs.id || i} {...cs} animationDelay={i * 0.1} />)`. Remove `disabled` from the "View Selected Work" CTA button.
- [X] T014 [US3] Update `frontend/src/pages/dashboard/DashboardCaseStudies.jsx` — add image upload field per case study row: file input accepting `image/*` max 2MB with drag-and-drop area styling. On file select, use `FileReader.readAsDataURL()` and store result in local state. Show thumbnail preview `<img className="w-16 h-12 object-cover rounded">` in the table row after upload. Add `accentColor` field: row of 4 preset color swatches (navara-blue `#001192`, navara-orange `#FB6107`, navara-turquoise `#06AED5`, custom hex input). Validate file size before reading — show inline error if >2MB.

**Checkpoint**: Proof section shows premium dark placeholders. DashboardCaseStudies allows uploading a screenshot — after upload, reload homepage and confirm image fills card.

---

## Phase 5: User Story 4 — Video Testimonials (Priority: P2)

**Goal**: Testimonials section shows video cards with play button; clicking opens a lightbox that plays the video; ESC/X/backdrop closes it.

**Independent Test**: Scroll to testimonials — camera icon placeholder cards render. Add a YouTube URL in dashboard — card shows YouTube thumbnail with play button. Click play — lightbox opens and autoplays video. Press ESC — lightbox closes.

- [X] T015 [US4] Create `frontend/src/components/ui/VideoLightbox.jsx` — accepts `{ videoUrl, isOpen, onClose, clientName }`. Uses `AnimatePresence` for fade in/out. Overlay: `fixed inset-0 z-[2000] bg-black/90 flex items-center justify-center`. Click on overlay backdrop (not video) calls `onClose`. Close button: `absolute top-4 right-4` X icon button. Video area: `relative max-w-4xl w-full mx-4`. URL detection: if matches `youtube.com` or `youtu.be` → convert to embed URL `https://www.youtube.com/embed/{id}?autoplay=1` and render `<iframe>`; if matches `vimeo.com` → `https://player.vimeo.com/video/{id}?autoplay=1` iframe; otherwise → `<video autoplay controls className="w-full">`. Focus trap: `useEffect` traps focus inside modal while open, restores on close. ESC key listener: `useEffect` adds/removes `keydown` listener. `role="dialog"`, `aria-modal="true"`, `aria-label={clientName ? \`Video testimonial from \${clientName}\` : 'Video testimonial'}`. Guard: if `!isOpen`, returns null inside `AnimatePresence`.
- [X] T016 [US4] Create `frontend/src/components/ui/VideoTestimonialCard.jsx` — accepts `{ clientName, clientTitle, clientCompany, videoUrl, thumbnailUrl, quote, rating, animationDelay }` per `contracts/component-props.md`. YouTube auto-thumbnail: if `videoUrl` matches youtube pattern and `thumbnailUrl` null → derive `https://img.youtube.com/vi/{id}/maxresdefault.jpg`. **Placeholder state** (`videoUrl` null): `aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center` with `<Camera>` icon in `text-navara-turquoise`, text "Video testimonial coming soon", 5 orange stars below. **Video state**: `aspect-video relative rounded-xl overflow-hidden` with thumbnail image + centered play button `motion.button` with `whileHover={{ scale: 1.1 }}`, `whileTap={{ scale: 0.95 }}` — circle white bg, navara-blue play icon. Below the video area: `clientName` bold, `clientTitle + ' · ' + clientCompany` in gray, star rating row, `quote` in italic. Card: subtle shadow, hover lifts `translateY(-4px)`. Manage `VideoLightbox` open state internally: `useState(false)` for `lightboxOpen`. Wrap in `<FadeUp delay={animationDelay}>`.
- [X] T017 [US4] Replace testimonial cards in `frontend/src/pages/Home.jsx` (Section 8 — Testimonials) — import `VideoTestimonialCard` and `{ TESTIMONIALS }` from mockDashboard. Define `HOME_TESTIMONIALS` const: filter `TESTIMONIALS` by `status === 'published'`, map to VideoTestimonialCard props (field aliases: `author` → `clientName`, `title` → `clientTitle`, `company` → `clientCompany`), fall back to 3 placeholder objects if fewer than 3 published. Replace `[0, 1, 2].map(...)` rendering `TestimonialCard` with `HOME_TESTIMONIALS.map(...)` rendering `VideoTestimonialCard`.
- [X] T018 [US4] Update `frontend/src/pages/dashboard/DashboardTestimonials.jsx` — add video section per testimonial: a text input for `videoUrl` (paste YouTube/Vimeo/direct URL) with a "Test Playback" button that opens a `VideoLightbox`. Add thumbnail upload field (image, max 2MB, same FileReader pattern as DashboardCaseStudies). Add `clientTitle` and `clientCompany` text fields (currently the schema only has `author`, `title`, `company` but the dashboard may be missing `title`/`company` input fields — add if absent). Add `quote` textarea field (max 300 chars, show character counter). Add `rating` star selector (1–5 clickable stars).

**Checkpoint**: Testimonials show camera placeholders. Paste a YouTube URL in the dashboard testimonial — card shows auto-derived YouTube thumbnail with play button. Click play — lightbox opens. Press ESC — closes cleanly.

---

## Phase 6: User Story 5 — Dashboard Logo Upload (Priority: P2)

**Goal**: Admin can upload a client logo image in DashboardLogos and see it appear in the homepage marquee.

**Independent Test**: Upload a PNG logo in DashboardLogos — logo thumbnail shows in dashboard row. Navigate to homepage — logo appears in the scrolling marquee.

- [X] T019 [US5] Update `frontend/src/pages/dashboard/DashboardLogos.jsx` — add an image upload field per logo row: file input accepting `image/*` (PNG/JPEG/SVG), max 500KB. On file select: validate size (reject with inline error if >500KB), read with `FileReader.readAsDataURL()`, store base64 in local state updating the specific logo entry. Show `<img className="h-10 w-20 object-contain rounded border border-gray-200">` thumbnail preview in the table row. Update dashboard table columns to: `Order | Logo Name | Image Preview | Type | Actions` (add Image Preview column, previously absent or using placeholder text).

**Checkpoint**: Upload a logo image in DashboardLogos. Homepage marquee shows the uploaded logo.

---

## Phase 7: User Story 6 — Animation Quality Elevation (Priority: P3)

**Goal**: The site feels visually sophisticated and premium — service cards are alive with background icons, process steps have an animated timeline, stats count up, navbar has glassmorphism, footer has a watermark.

**Independent Test**: Each sub-component can be tested independently — ServiceCard hover shows bg icon + orange border, ProcessStep shows SVG connector, stats counters animate on scroll, navbar glass activates on scroll, footer shows logo watermark.

### Animation Utility Components

- [X] T020 [P] [US6] Create `frontend/src/components/animations/CountUp.jsx` — accepts `{ numericValue, suffix, duration, className }` per contracts. Uses `useMotionValue(0)` + `useInView` ref + `useEffect` to call Framer Motion `animate(count, numericValue, { duration, ease: 'easeOut' })` when `inView` becomes true. Displays via `useTransform(count, (v) => Math.floor(v) + (suffix || ''))`. Guard: if `useReducedMotion()` → display final value statically without animation.
- [X] T021 [P] [US6] Create `frontend/src/components/animations/RevealText.jsx` — accepts `{ as, children, className, delay }`. Uses Framer Motion `clipPath` animation: `initial={{ clipPath: 'inset(0 0 100% 0)' }}`, `whileInView={{ clipPath: 'inset(0 0 0% 0)' }}`, `transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}`, `viewport={{ once: true, amount: 0.3 }}`. Renders as the `as` prop element. Guard: if `useReducedMotion()` → render plain element without animation.
- [X] T022 [P] [US6] Create `frontend/src/components/animations/MagneticHover.jsx` — accepts `{ children, strength }`. Uses `useRef` on wrapper, `useMotionValue` for x/y, `useSpring` with `{ stiffness: 150, damping: 15, mass: 0.1 }`. `onMouseMove` computes cursor delta from element center, applies `strength` multiplier, updates motion values. `onMouseLeave` resets x/y to 0. Guard: if `useReducedMotion()` OR `!window.matchMedia('(pointer: fine)').matches` → render children directly without wrapper motion.
- [X] T023 [P] [US6] Create `frontend/src/components/animations/ParallaxSection.jsx` — accepts `{ children, offset }`. Uses `useScroll` + `useTransform` to map `scrollYProgress` to `y` range `[offset * 100 + '%', -offset * 100 + '%']`. Guard: if `useReducedMotion()` OR viewport width ≤767px → render children directly without parallax transform.
- [X] T024 [P] [US6] Create `frontend/src/components/layout/SectionDivider.jsx` — accepts `{ variant, fillColor, flipX, flipY }` per contracts. Three SVG variants: `diagonal` (`<polygon points="0,0 100,0 100,100 0,60" />`), `curve` (`<path d="M0,0 C400,60 800,0 1200,60 L1200,0 L0,0 Z" />`), `wave` (double sine curve). SVG attrs: `viewBox="0 0 1200 60"`, `preserveAspectRatio="none"`, `width="100%"`, `height="60"`, `className={fillColor}`. Apply `transform: scaleX(-1)` if `flipX`, `transform: scaleY(-1)` if `flipY`.

### Existing Component Enhancements

- [X] T025 [US6] Enhance `frontend/src/components/ui/ServiceCard.jsx` — add a large background icon: inside the card `div`, add `<div className="absolute bottom-4 right-4 pointer-events-none" aria-hidden="true"><Icon size={100} className="text-navara-turquoise opacity-5 group-hover:opacity-10 group-hover:rotate-12 transition-all duration-500" /></div>`. Add number badge: at top-right of card, add `<span className="absolute top-4 right-4 font-glancyr font-bold text-navara-orange/30 text-3xl">{String(index + 1).padStart(2, '0')}</span>` — requires adding `index` prop to ServiceCard. Update Home.jsx SERVICES.map to pass `index={i}`. On hover, change left border: replace `border-t-4 border-navara-turquoise` with `border-t-4 border-navara-turquoise group-hover:border-l-4 group-hover:border-l-navara-orange transition-all`.
- [X] T026 [US6] Enhance `frontend/src/components/ui/ProcessStep.jsx` — replace static `<div className="h-0.5 bg-navara-turquoise">` connector with an animated SVG line. Connector becomes `<svg className="hidden lg:block absolute top-6 left-[calc(50%+2rem)] right-[calc(-50%+2rem)]" height="2" style={{ overflow: 'visible' }}><motion.line x1="0" y1="0" x2="100%" y2="0" stroke="#06AED5" strokeWidth="2" strokeDasharray="1" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8, ease: 'easeInOut', delay: animationDelay }} /></svg>`. Guard with `useReducedMotion`. Add `hover:bg-navara-blue/10` hover state to the outer div. On mobile, ensure the step container stacks vertically with a left-side border accent: add `lg:hidden` CSS left connector via `after:` pseudo-class or a sibling `div`.
- [X] T027 [US6] Update `frontend/src/components/ui/StatCounter.jsx` — replace existing implementation with the `CountUp` component logic. Accept props `{ numericValue, suffix, label, className }`. Import and use `CountUp` component from animations. If `StatCounter` is currently unused in the codebase, this task simply ensures it's aligned with the new prop contract. (The stats section in Home.jsx will use CountUp directly.)
- [X] T028 [US6] Enhance `frontend/src/components/layout/Navbar.jsx` — add scroll-based glassmorphism: `import { useScroll, useMotionValueEvent } from 'framer-motion'`, `const { scrollY } = useScroll()`, `const [scrolled, setScrolled] = useState(false)`, `useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 80))`. Apply to `<header>`: change static `bg-navara-blue` to `` `bg-navara-blue transition-all duration-300 ${scrolled ? 'bg-opacity-90 backdrop-blur-md border-b border-white/10' : ''}` ``. Mobile menu: change from full-screen fade to slide-in from right — update `mobileVariants` to `{ hidden: { x: '100%', opacity: 0 }, visible: { x: 0, opacity: 1 }, exit: { x: '100%', opacity: 0 } }`, add `transition: { type: 'spring', stiffness: 300, damping: 30 }`. Update mobile menu width to `w-4/5 max-w-sm` positioned `right-0` (not full-screen). Update `mobileLinkVariants` to stagger from `x: 40 → 0`. Add social links at bottom of mobile menu: `<div className="mt-auto pb-8 flex gap-4">` with WhatsApp and Instagram icon links sourced from `SITE_CONFIG`.
- [X] T029 [US6] Enhance `frontend/src/components/layout/Footer.jsx` — add logo watermark: `import logo from '../../assets/images/navara-logo-white-500w.png'` and add `<img src={logo} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-contain opacity-[0.04] pointer-events-none select-none">` inside a `relative` wrapper around the footer content. Add social icon links using Lucide icons: replace any plain text social links with `<a>` wrapping `<Instagram size={20}>`, `<Linkedin size={20}>`, `<MessageCircle size={20}>` (WhatsApp proxy) icons. Source URLs from `import { SITE_CONFIG } from '../../data/mockDashboard'`. Add `hover:translate-x-1 transition-transform` to each footer nav link for the sliding arrow feel.

### New Stats Section in Home.jsx

- [X] T030 [US6] Add Stats section to `frontend/src/pages/Home.jsx` — insert a new `<Section variant="blue">` between the "Why Navara" section (id="why-navara") and "How We Work Summary" section (id="how-we-work-summary"). Import `CountUp` from animations. Section content: `<FadeUp><h2 className="font-glancyr font-semibold text-white text-center mb-12">{t('home.stats.heading')}</h2></FadeUp>` followed by a `<div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">` with 4 stat items. Each item: `<div className="text-center lg:border-r lg:border-white/10 last:border-0 px-4">` containing `<CountUp numericValue={50} suffix="+" className="font-glancyr font-bold text-navara-orange" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)' }} />` and `<p className="font-sherika text-white/70 text-sm mt-2">{t('home.stats.stat1.label')}</p>`. Repeat for all 4 stats using their `numericValue` and `suffix` from locale.

**Checkpoint**: All animation upgrades visible. Service cards have bg icons + number badges. Process steps have animated SVG connectors. Stats count up on scroll. Navbar goes glassy on scroll. Mobile menu slides from right. Footer has logo watermark.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final verification, RTL, reduced motion, build/lint pass.

- [ ] T031 Verify RTL layout in both `ltr` (EN) and `rtl` (AR) modes — toggle language in Navbar, check at 375px/768px/1280px: marquee dir="ltr" override correct, process steps RTL connector positioning correct, hero H1 word order readable, stats grid no overflow, case study cards no layout breaks
- [ ] T032 Verify `prefers-reduced-motion` — in Chrome DevTools (Rendering → Emulate CSS media `prefers-reduced-motion: reduce`): confirm orbs are static, hero H1 appears without stagger, marquee stops scrolling, shimmer stops pulsing, CountUp shows final value without animation, SVG connector is fully drawn without animation, no Framer Motion transitions visible
- [ ] T033 Verify responsive layout at 375px (iPhone SE) — hero section: no horizontal overflow, orbs don't cause scroll; logos: shimmer boxes fit; case study cards: 1-col stacked; testimonial cards: 1-col; stats: 2×2 grid; process steps: vertical timeline visible
- [ ] T034 Verify responsive layout at 768px (iPad) — case studies: 2-col grid; testimonials: 2-col; stats: 2×2; process steps: vertical timeline; navbar: desktop links NOT shown (mobile hamburger shown)
- [X] T035 Run `npm run build` from `frontend/` directory — confirm zero errors and zero warnings in output
- [X] T036 Run `npm run lint` from `frontend/` directory — confirm zero ESLint errors

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately. All T001–T005 can run in parallel.
- **Phase 2 (US1 — Hero)**: Depends on Phase 1 complete (needs i18n keys T004/T005 to exist)
- **Phase 3 (US2 — Logos)**: Depends on Phase 1 complete (T001 provides LOGOS data)
- **Phase 4 (US3 — Case Studies)**: Depends on Phase 1 complete (T001 provides CASE_STUDIES with accentColor)
- **Phase 5 (US4 — Video Testimonials)**: Depends on Phase 1 complete (T002 provides TESTIMONIALS with videoUrl)
- **Phase 6 (US5 — Dashboard Logos)**: Depends on Phase 1 complete; independent of US1–US4
- **Phase 7 (US6 — Animation)**: Depends on Phase 1 complete; T020–T024 (new utilities) can run in parallel before T025–T030 (component enhancements)
- **Phase 8 (Polish)**: Depends on all preceding phases complete

### User Story Independence

- **US1 (Hero)**: Fully independent — only touches `Home.jsx` hero section
- **US2 (Logos)**: Fully independent — new `LogosMarquee.jsx` + Home.jsx trust section
- **US3 (Case Studies)**: Fully independent — new `CaseStudyCard.jsx` + Home.jsx proof section + DashboardCaseStudies
- **US4 (Video Testimonials)**: Fully independent — new `VideoTestimonialCard.jsx` + `VideoLightbox.jsx` + Home.jsx + DashboardTestimonials
- **US5 (Dashboard Logos)**: Fully independent — only `DashboardLogos.jsx`
- **US6 (Animation)**: Builds on top of existing components; utility components (T020–T024) independent; enhancements depend on existing files

### Parallel Opportunities within Phase 1
T001, T002, T003, T004, T005 — all different files, all can run in parallel.

### Parallel Opportunities within Phase 7
T020, T021, T022, T023, T024 — all new component files, all parallel.  
T025, T026, T027 — all different existing component files, all parallel.  
T028, T029 — different layout component files, parallel.  
T030 — depends on T020 (CountUp) existing first.

---

## Parallel Examples

### Example: Phase 1 Setup (all 5 in parallel)
```
Task T001: Update mockDashboard.js CASE_STUDIES
Task T002: Update mockDashboard.js TESTIMONIALS
Task T003: Add CSS keyframes to globals.css
Task T004: Update en.json
Task T005: Update ar.json
```

### Example: Phase 7 Animation Utilities (all 5 in parallel)
```
Task T020: Create CountUp.jsx
Task T021: Create RevealText.jsx
Task T022: Create MagneticHover.jsx
Task T023: Create ParallaxSection.jsx
Task T024: Create SectionDivider.jsx
```

### Example: Stories US2, US3, US5 (after Phase 1, all parallel)
```
Task T010: Create LogosMarquee.jsx         [US2]
Task T012: Create CaseStudyCard.jsx        [US3]
Task T019: Update DashboardLogos.jsx       [US5]
```

---

## Implementation Strategy

### MVP (User Story 1 + 2 only — highest visual impact)

1. Complete Phase 1: Setup (T001–T005)
2. Complete Phase 2: US1 Hero (T006–T009)
3. Complete Phase 3: US2 Logos (T010–T011)
4. **STOP and VALIDATE**: Refreshed hero + scrolling marquee visible
5. Demo to client

### Incremental Delivery

1. Phase 1 → Hero (US1) → Logos (US2) → **Demo 1**
2. Case Studies (US3) → Video Testimonials (US4) → **Demo 2**
3. Dashboard uploads (US5) → Animation quality (US6) → **Demo 3**
4. Polish (Phase 8) → **Final delivery**

### Single-developer order (recommended)
T001 → T002 → T003 → T004 → T005 → T006 → T007 → T008 → T009 → T010 → T011 → T012 → T013 → T014 → T015 → T016 → T017 → T018 → T019 → T020 → T021 → T022 → T023 → T024 → T025 → T026 → T027 → T028 → T029 → T030 → T031 → T032 → T033 → T034 → T035 → T036

---

## Notes

- [P] tasks = different files, no shared dependencies, safe to run simultaneously
- [Story] label maps each task to its user story for traceability
- All tasks are immediately executable by an LLM — each contains the file path and specific change to make
- No test tasks generated (not requested in spec)
- Commit after each phase checkpoint minimum; prefer after each task
- Stop at any checkpoint to validate independently before proceeding
