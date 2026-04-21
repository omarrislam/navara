# Feature Specification: Visual Identity & Creative Asset Integration

**Feature Branch**: `005-brand-asset-integration`  
**Created**: 2026-04-20  
**Status**: Draft  
**Input**: Full-site creative overhaul integrating brand video, photography, and motion assets across all six pages to achieve 70–80% design parity with Digital Gravity reference site while preserving Navara brand identity.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Cinematic Video Hero Experience (Priority: P1)

A first-time visitor lands on the Navara homepage and is immediately immersed in a full-screen video backdrop showing the brand in motion. The hero text is legible, the video plays silently and seamlessly, and on scroll the video gracefully fades to the next section.

**Why this priority**: The hero is the highest-impact moment for first impressions. Video backgrounds are the primary differentiator from the current static design and set the visual tone for the entire site.

**Independent Test**: Can be fully tested by visiting `/` — the hero section alone delivers a premium, cinematic landing experience.

**Acceptance Scenarios**:

1. **Given** a visitor opens the homepage, **When** the page loads, **Then** the hero video plays muted and looped in full-bleed behind the headline text with a dark gradient overlay ensuring legibility.
2. **Given** a visitor has reduced-motion preferences enabled, **When** the page loads, **Then** a static atmospheric image is shown instead of the video with no animation.
3. **Given** a visitor scrolls down from the hero, **When** they pass 600px of scroll distance, **Then** the video overlay opacity increases, transitioning the hero smoothly into the next section.
4. **Given** a visitor is on mobile, **When** the page loads, **Then** the video falls back to a poster image to conserve bandwidth.

---

### User Story 2 — Atmospheric Section Photography (Priority: P2)

A visitor browsing through the site encounters each section with a subtle, purposeful photography backdrop that adds depth and visual interest without competing with the content. Stats sections feel human, process sections feel energetic, and CTA sections feel authoritative.

**Why this priority**: Photography backdrops elevate every section beyond flat color blocks, delivering the "depth and atmosphere" characteristic of the reference design across the full site.

**Independent Test**: Can be tested by scrolling through the homepage — each section has a distinct visual texture contributed by its backdrop asset at appropriate opacity.

**Acceptance Scenarios**:

1. **Given** a visitor views the Stats/Why section, **When** the section is visible, **Then** a blurred atmospheric figure image appears at 20% opacity as a full-bleed backdrop behind the counters.
2. **Given** a visitor views the Services section, **When** the section is visible, **Then** a subtle grid texture appears at 8% opacity, adding material depth without overwhelming the cards.
3. **Given** a visitor views the CTA Banner, **When** the section is visible, **Then** an architectural archway image appears at 15% opacity, reinforcing authority scale.
4. **Given** a visitor views the site on a slow connection, **When** backdrop images are loading, **Then** no layout shift occurs and images load lazily below the fold.

---

### User Story 3 — Scroll-Triggered Content Reveals (Priority: P3)

A visitor scrolling through any page sees content elements arrive purposefully — headings, body text, and image panels stagger into view on scroll intersection rather than appearing all at once. Split-layout image panels slide in from the appropriate direction.

**Why this priority**: Scroll-triggered reveals are the primary animation pattern of the reference design and create the perception of a high-quality, polished product.

**Independent Test**: Can be tested on the About page Story section where the phone image panel slides in from the right while text is already visible on the left.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to a new section, **When** the section enters the viewport, **Then** the heading and body text stagger-fade in sequentially with a 100ms delay between items.
2. **Given** a visitor scrolls to a split-layout section with text on the left and an image on the right, **When** the section enters the viewport, **Then** the image panel slides in from the right (x: 60 → 0) while the text fades in simultaneously.
3. **Given** a visitor has reduced-motion enabled, **When** scrolling to any section, **Then** all elements appear immediately without animation transitions.

---

### User Story 4 — Consistent Brand Typography (Priority: P4)

A visitor reading headings across the site perceives a bold, architectural typographic style with appropriately sized headlines, consistent eyebrow copy treatment, and thin accent rules between eyebrows and headings.

**Why this priority**: Typography upgrades are globally visible and reinforce the premium brand positioning on every page without requiring new assets.

**Independent Test**: Can be tested by comparing H1 sizes and eyebrow styles across any two pages — they should be visually consistent with the new clamp ranges.

**Acceptance Scenarios**:

1. **Given** a visitor views any page hero, **When** the H1 is displayed, **Then** it uses a fluid type size that scales from 2.8rem on small screens to 6rem on large screens.
2. **Given** a visitor views any section with an eyebrow label, **When** the eyebrow is displayed, **Then** it appears in uppercase, extra-small type, with 0.2em letter-spacing, followed by a thin navara-orange 1px horizontal rule, followed by the H2.
3. **Given** RTL language is active, **When** the layout switches to RTL, **Then** all typography, split layouts, and border-start accents mirror correctly.

---

### User Story 5 — Decorative Accent Assets (Priority: P5)

A visitor passively notices subtle floating or composited graphic elements (light beams, burst flares, glitch portraits) that add a tech-premium visual layer to supporting sections without drawing attention away from the main content.

**Why this priority**: Accent assets provide the final layer of visual richness. They are non-blocking and can be layered on after core layout and photography backdrops are in place.

**Independent Test**: Can be tested on the Why Navara section where a light beam accent is positioned at the right edge of the section.

**Acceptance Scenarios**:

1. **Given** a visitor views the Why Navara section, **When** the section is visible, **Then** a light beam graphic appears at the right edge at 30% opacity with a slow floating idle animation.
2. **Given** a visitor views a tech-focused section (HowWeWork tools or About credentials), **When** the section is visible, **Then** a glitch portrait accent appears at 15–20% opacity composited with screen blend mode over the dark background.
3. **Given** a visitor has reduced-motion enabled, **When** any decorative accent is displayed, **Then** the idle float animation is suppressed and the asset appears at its static position and opacity.

---

### Edge Cases

- What happens when a video file fails to load? The `poster` fallback image should display seamlessly as a static backdrop.
- How does the system handle very slow connections? Lazy-loaded images should not block above-the-fold rendering; videos use `preload="none"`.
- What happens when RTL is active with split layouts? Text-left/image-right splits must mirror to text-right/image-left, and parallax remains vertical-only (no horizontal bias).
- What happens when the user resizes the browser mid-session? Photography backdrops are `object-cover` and reflow correctly at any viewport.
- How does the site behave on browsers that don't support `<video>`? The poster image covers the hero without visual breakage.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The home page MUST display a full-bleed muted looping video as the hero background, with a dark gradient overlay ensuring text legibility.
- **FR-002**: The system MUST provide a static image fallback for the video hero when the visitor's device indicates reduced-motion preference or when the video fails to load.
- **FR-003**: Every page route (`/`, `/about`, `/services`, `/industries`, `/how-we-work`, `/contact`) MUST receive at least one new creative treatment using the brand asset library.
- **FR-004**: All nine brand assets (two videos + seven images) MUST appear at least once across the site with a purposeful visual role as defined in the asset usage map.
- **FR-005**: Photography backdrops MUST be absolutely positioned, full-bleed, `object-cover`, and rendered at the specified opacity without disrupting text legibility.
- **FR-006**: All decorative images MUST carry `alt=""` and `aria-hidden="true"`. The hero video MUST have no audible audio and carry no `controls` attribute.
- **FR-007**: Images used as decorative backdrops MUST use lazy loading. The hero video MUST use `preload="none"` with a poster fallback image.
- **FR-008**: Split-layout sections MUST mirror correctly under RTL — image panels that slide from the right under LTR MUST slide from the left under RTL.
- **FR-009**: Scroll-triggered reveal animations MUST stagger section content (heading, body, CTA) with a 100ms child delay on viewport intersection.
- **FR-010**: Image panels in split-layout sections MUST animate with a horizontal slide-in (60px offset) from the side opposite to the text block on viewport intersection.
- **FR-011**: Decorative accent images MUST animate with a slow idle float (y: 0 → -12px → 0, 6s loop) when reduced-motion is not active.
- **FR-012**: Page hero H1 typography MUST scale fluidly between 2.8rem (small) and 6rem (large). Section H2 typography MUST scale between 2rem (small) and 3.5rem (large).
- **FR-013**: Eyebrow copy elements MUST be styled uppercase, text-xs, 0.2em letter-spacing, font-semibold, in navara-turquoise. A 1px navara-orange horizontal rule of 2rem width MUST appear between each eyebrow and its associated heading.
- **FR-014**: The How We Work page hero MUST use the secondary video (`video-secondary.mp4`) with a heavier overlay opacity compared to the home hero.
- **FR-015**: The system MUST NOT introduce new runtime package dependencies to implement this feature.

### Key Entities

- **VideoHero**: A reusable full-bleed video background component accepting a source path, poster image, overlay gradient classes, and a reduced-motion flag.
- **PhotoBackdrop**: A reusable absolutely-positioned image background layer accepting a source path, opacity value, object-position, and optional CSS mix-blend-mode.
- **Brand Asset**: One of the nine named files in `public/brand/` — two videos and seven images — each mapped to a specific section and visual role.
- **Section Reveal**: An animation variant set (container + child) that drives stagger-fade entry for section content on viewport intersection.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Every one of the six page routes has at least one new visual treatment visible on load or scroll — verifiable by QA walkthrough.
- **SC-002**: All nine brand assets appear on the deployed site with their assigned roles — confirmed by asset usage audit.
- **SC-003**: No layout shift is detectable during page load when backdrop images or the hero video poster appear — measured by CLS score of 0 on key routes.
- **SC-004**: The hero video begins playing within 3 seconds on a standard broadband connection without blocking page interactivity.
- **SC-005**: Visitors using reduced-motion preferences see a fully legible, non-animated version of every page with no broken visual states.
- **SC-006**: All pages pass RTL layout validation — split sections mirror correctly, no overlap, no clipped text, directional animations reverse appropriately.
- **SC-007**: The site's visual design achieves 70–80% stylistic parity with the Digital Gravity reference as assessed by a design review against the eight reference principles (video hero, photography backdrops, heavy type, asymmetric splits, minimal chrome, scroll reveals, accent color isolation, horizontal rules).
- **SC-008**: No accessibility regressions — all decorative elements are hidden from assistive technology, no new keyboard traps introduced.

---

## Assumptions

- All brand assets listed in the spec (`Video Project 1.mp4`, `Video Project.mp4`, `Artboard 2@4x.png` through `Artboard 13@4x.png`) are available in `navara_assets/Links/` and will be copied to `frontend/public/brand/` with renamed filenames as specified.
- The existing Tailwind CSS v4 configuration already exposes `navara-blue`, `navara-orange`, `navara-turquoise`, and `navara-dark` as design tokens — no new tokens are required.
- Framer Motion 12.38 is already installed and `useScroll`, `useTransform`, and `useInView` are available without additional packages.
- The project uses React Router for routing; all six routes (`/`, `/about`, `/services`, `/industries`, `/how-we-work`, `/contact`) already exist and render their respective page components.
- The `HeroWaveBackdrop` component on the home page is the primary visual element being replaced by `VideoHero`.
- i18n keys for all user-facing strings already exist; this pass adds no new translatable copy — only visual/motion layer changes.
- Mobile video fallback to poster image is acceptable UX for this pass; no adaptive video streaming (HLS, DASH) is required.
- The `poster-arch.png` asset referenced as `New Graphic Poster 1.png` exists in `navara_assets/Links/`. If it is absent, the CTA Banner and Contact hero sections use a solid color fallback.
