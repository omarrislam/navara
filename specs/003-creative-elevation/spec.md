# Feature Specification: Creative & Animation Elevation

**Feature Branch**: `003-creative-elevation`  
**Created**: 2026-04-18  
**Status**: Draft  
**Input**: Client-directed redesign after first site review — reference: digitalgravity.ae

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Visitor lands on homepage and is immediately impressed (Priority: P1)

A prospective client visits the homepage for the first time. Within 3 seconds they should feel the site is premium, polished, and credible — not a generic agency template. The hero should communicate the brand value in one glance without reading a paragraph of text.

**Why this priority**: First impression is the highest-impact moment. A boring hero directly causes drop-off and undermines the agency's positioning as a premium partner.

**Independent Test**: Can be fully tested by loading the homepage and evaluating the hero section alone — the orb animation, punchy 2-line headline, and word-stagger animation deliver immediate visual impact.

**Acceptance Scenarios**:

1. **Given** a visitor opens the homepage, **When** the page finishes loading, **Then** an animated 2-line headline appears with a word-by-word stagger effect, animated gradient orbs are visible in the background, and no body paragraph of text is shown below the headline
2. **Given** the page is loaded, **When** the visitor scrolls past 80px, **Then** the navbar transitions to a frosted-glass appearance
3. **Given** a user has `prefers-reduced-motion` set in their OS, **When** the page loads, **Then** all hero animations are disabled and the content is fully readable in its static state

---

### User Story 2 — Visitor sees client logos scrolling confidently (Priority: P1)

A prospective client needs social proof. They see a strip of client logos scrolling smoothly and continuously, giving the impression of a busy, trusted agency. The animation never stops unless the user hovers over it.

**Why this priority**: The logo marquee is the fastest trust signal on the page. It removes the "are they legit?" objection before the visitor even reads a line.

**Independent Test**: Can be tested by confirming logos scroll endlessly on repeat without visual glitches, pause on hover, and display a shimmer skeleton when no logos are loaded.

**Acceptance Scenarios**:

1. **Given** the trust section is visible, **When** the page is idle, **Then** client logos scroll horizontally in an infinite loop with no visible seam
2. **Given** the marquee is animating, **When** a user hovers over it, **Then** the animation pauses
3. **Given** no logos have been uploaded to the dashboard, **When** the section renders, **Then** shimmer skeleton placeholders are shown — not raw "coming soon" text

---

### User Story 3 — Visitor sees case study cards with visual screenshots (Priority: P2)

A potential client scrolls to the "Proof" section and sees visually rich case study cards showing real client work screenshots with outcome stats overlaid. This creates credibility through tangible evidence.

**Why this priority**: Case studies convert skeptics. An empty dashed box does the opposite — it signals the agency has nothing to show.

**Independent Test**: Can be tested by verifying that case study cards render with either a real image (gradient overlay + outcome text) or a premium dark placeholder — never a dashed empty box.

**Acceptance Scenarios**:

1. **Given** a case study has an uploaded screenshot, **When** the card renders, **Then** the image fills the card with a dark gradient overlay and shows client name, industry, and outcome in the overlay
2. **Given** a case study has no image uploaded, **When** the card renders, **Then** a dark navy placeholder with a centered icon is shown — styled intentionally, not like an error state
3. **Given** the user hovers a case study card, **When** cursor enters the card, **Then** the image scales subtly and the overlay darkens slightly

---

### User Story 4 — Visitor watches a customer video testimonial (Priority: P2)

A prospective client sees a grid of video testimonial cards. Each card shows a thumbnail with a play button. On click, the video plays — either inline or in a full-screen lightbox. This builds trust through real human voices.

**Why this priority**: Video testimonials are the strongest form of social proof available. The client explicitly requested this feature to match the reference site.

**Independent Test**: Can be tested independently by verifying that a video card renders with a play button, clicking it opens a lightbox, and the lightbox closes properly.

**Acceptance Scenarios**:

1. **Given** a testimonial has a video URL, **When** the card renders, **Then** a thumbnail with a centered play button is shown
2. **Given** the user clicks the play button, **When** clicked, **Then** a fullscreen lightbox opens and the video plays automatically
3. **Given** the lightbox is open, **When** the user presses ESC, clicks the X button, or clicks outside the video, **Then** the lightbox closes and the video stops
4. **Given** a testimonial has no video uploaded, **When** the card renders, **Then** a styled camera-icon placeholder is shown with 5 orange stars

---

### User Story 5 — Client admin uploads content through dashboard (Priority: P2)

The client (Navara team) logs into the dashboard and uploads: client logo images, case study screenshots, and customer testimonial videos. The content immediately reflects on the public-facing site.

**Why this priority**: The dashboard is the content management layer. Without it, the client has no way to populate the new visual components with real content.

**Independent Test**: Can be tested by uploading an image in DashboardLogos, DashboardCaseStudies, and a video in DashboardTestimonials and confirming the public site reflects the changes.

**Acceptance Scenarios**:

1. **Given** the admin opens DashboardLogos, **When** they upload a PNG/JPEG/SVG logo, **Then** a thumbnail preview appears in the row and the logo shows in the public marquee
2. **Given** the admin opens DashboardCaseStudies, **When** they upload a screenshot, **Then** a preview thumbnail appears and the public case study card renders the image
3. **Given** the admin opens DashboardTestimonials, **When** they paste a video URL or upload a video file, **Then** a playback preview is available in the dashboard table

---

### User Story 6 — Visitor is engaged by overall animation quality and design (Priority: P3)

A design-conscious visitor interacts with the site and perceives it as sophisticated and premium — not templated. Service cards feel alive. Process steps feel like a real timeline. Numbers animate in. Section transitions are smooth. The whole experience communicates quality.

**Why this priority**: This is the ambient quality layer — it elevates the brand without being tied to a single feature. Important but can be delivered incrementally.

**Independent Test**: Can be tested by evaluating service cards (background icon, number badge), process steps (animated timeline connector), and stats counter section independently of other features.

**Acceptance Scenarios**:

1. **Given** the visitor scrolls to the Services section, **When** cards become visible, **Then** each card shows a large faded background icon, a number badge in the top-right, and lifts with an orange left-border accent on hover
2. **Given** the visitor reaches the Why Navara / How We Work sections, **When** they enter the viewport, **Then** a stats counter section is visible with 4 animated counting numbers
3. **Given** the visitor is on desktop (≥1024px), **When** they view the process steps section, **Then** steps are arranged horizontally with an animated connector line between them; on mobile they are vertical

---

### Edge Cases

- What happens if a logo image file exceeds 500KB? System must reject with a clear error message in the dashboard.
- What happens if a video URL is invalid or unreachable? The VideoLightbox should fail gracefully and show an error state within the player.
- What happens if a user has a very slow connection? All images and videos must use `loading="lazy"` and the marquee must not block page rendering.
- What happens if the `logos` array is empty? Shimmer skeleton replaces the marquee — no broken layout.
- What happens if a case study has an image but no outcome text? The overlay should still render with just client name and industry.
- What happens on RTL (Arabic) layout? The marquee direction reverses, the process timeline reads right-to-left, and all animations account for the `dir="rtl"` attribute.

---

## Requirements *(mandatory)*

### Functional Requirements

**Hero Section**

- **FR-001**: The hero H1 MUST be reduced to two short punchy lines ("Structured Growth." / "Premium Execution.") replacing the current single long sentence
- **FR-002**: The hero body paragraph MUST be removed from the rendered JSX (key preserved in locale file)
- **FR-003**: The H1 MUST animate word-by-word with a stagger effect on mount; each word fades + translates up
- **FR-004**: The background MUST display 3 animated gradient orbs drifting slowly using Framer Motion infinite loops
- **FR-005**: A bouncing scroll indicator arrow MUST appear at the bottom of the hero section
- **FR-006**: All hero animations MUST be disabled when `prefers-reduced-motion` is active

**Client Logos Marquee**

- **FR-007**: The trust section MUST display client logos in an infinitely scrolling horizontal marquee
- **FR-008**: The marquee MUST pause when the user hovers over it
- **FR-009**: When the logos array is empty, the system MUST render shimmer skeleton placeholders (not text)
- **FR-010**: Each logo MUST render as an `<img>` with `object-contain`, constrained to a max width of 120px and height of 40px
- **FR-011**: The duplicate marquee track (for seamless looping) MUST have `aria-hidden="true"`

**Case Study Cards**

- **FR-012**: Each case study MUST render as a card with an `aspect-[4/3]` container
- **FR-013**: When an image is uploaded, it MUST fill the card with a dark-to-transparent gradient overlay from the bottom
- **FR-014**: The overlay MUST display: client name (bold white), industry chip (turquoise), outcome text (orange)
- **FR-015**: When no image is available, the card MUST show a dark navy placeholder with a centered icon — never a dashed empty box
- **FR-016**: The "View Selected Work" CTA button MUST be enabled (not disabled)
- **FR-017**: Cards MUST support image upload via the dashboard (file picker, `image/*`, max 2MB)

**Video Testimonials**

- **FR-018**: Each testimonial MUST render as a card with an `aspect-video` (16:9) thumbnail area
- **FR-019**: When a video is available, a play button MUST be centered over the thumbnail
- **FR-020**: Clicking the play button MUST open a VideoLightbox modal with the video autoplaying
- **FR-021**: The VideoLightbox MUST close when: ESC key pressed, X button clicked, or backdrop clicked
- **FR-022**: The VideoLightbox MUST trap focus while open
- **FR-023**: When no video is available, a camera icon placeholder with 5 orange stars MUST be shown
- **FR-024**: Dashboard MUST support adding a video via URL paste OR direct file upload (mp4/mov/webm, max 100MB)

**Navbar Enhancement**

- **FR-025**: After scrolling past 80px, the navbar background MUST transition to a semi-transparent frosted-glass style
- **FR-026**: The mobile menu MUST slide in from the right (not fade full-screen) with spring physics
- **FR-027**: Mobile menu links MUST stagger in from right, each with an `x: 40 → 0` animation
- **FR-028**: Social links (WhatsApp, Instagram) MUST appear at the bottom of the mobile menu

**Service Cards**

- **FR-029**: Each service card MUST display a large (100px) faded icon background in the bottom-right corner
- **FR-030**: Each card MUST display a sequential number badge (`01`–`05`) in the top-right corner
- **FR-031**: On hover, the card MUST show an orange left-border accent

**Stats Section**

- **FR-032**: A stats section with 4 animated counters MUST be inserted between "Why Navara" and "How We Work Summary"
- **FR-033**: Counter numbers MUST animate from 0 to their target value when the section enters the viewport
- **FR-034**: Stats MUST be translated via i18n keys (no hardcoded strings)

**Process Steps**

- **FR-035**: On desktop (≥1024px), process steps MUST be arranged horizontally with a connecting line between them
- **FR-036**: The connector line MUST animate (draw itself) when the section enters the viewport
- **FR-037**: On mobile/tablet, steps MUST render as a vertical timeline with a left-side connector

**Dashboard**

- **FR-038**: DashboardLogos MUST support image upload per logo (PNG/JPEG/SVG, max 500KB) with thumbnail preview
- **FR-039**: DashboardCaseStudies MUST support image upload per case study with thumbnail preview and accent color picker
- **FR-040**: DashboardTestimonials MUST support video URL paste OR file upload, with thumbnail upload and playback test button

**Cross-cutting**

- **FR-041**: All new components MUST be fully responsive across mobile (≥320px), tablet (≥768px), and desktop (≥1024px)
- **FR-042**: All user-facing strings MUST use i18n translation keys — no hardcoded English text in JSX
- **FR-043**: All animated components MUST check `useReducedMotion()` and degrade gracefully

### Key Entities

- **Logo**: `{ id, name, imageUrl, order }` — represents a client logo displayed in the marquee
- **CaseStudy**: `{ id, clientName, industry, challenge, outcome, imageUrl, accentColor, order }` — a client work showcase with screenshot
- **Testimonial**: `{ id, clientName, clientTitle, clientCompany, videoUrl, thumbnailUrl, quote, rating, order }` — a video testimonial from a client
- **Stat**: `{ number (string), label (string) }` — a social proof metric displayed in the stats counter section

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can understand Navara's value proposition from the hero section in under 5 seconds without reading any body text
- **SC-002**: The hero section renders with visible animation within 500ms of page load on a standard connection
- **SC-003**: The logo marquee completes one full loop without any visible seam or flash, measured by visual inspection across Chrome, Firefox, and Safari
- **SC-004**: A visitor can watch a client video testimonial from thumbnail click to playback in under 2 seconds (excluding video buffering)
- **SC-005**: The VideoLightbox closes reliably via all 3 exit methods (ESC, X button, backdrop click) with zero exceptions
- **SC-006**: All 4 counter stats animate correctly when scrolled into view on the first viewport entry
- **SC-007**: Every new UI component renders correctly at 375px (iPhone SE), 768px (iPad), and 1440px (desktop) without horizontal overflow or broken layout
- **SC-008**: A user with `prefers-reduced-motion` enabled experiences zero motion on the page — zero animations play, zero transitions trigger beyond simple opacity fades
- **SC-009**: The admin can upload a client logo, a case study screenshot, and a testimonial video URL in under 3 minutes total via the dashboard
- **SC-010**: The site passes a visual regression check — no existing sections (Services, About, Industries, HowWeWork, Contact pages) are visually broken by these changes

---

## Assumptions

- All content management data is stored in `mockDashboard.js` (no backend API integration in this phase)
- File uploads are stored as base64 strings or blob URLs in local state — no cloud storage in this phase
- The reference site (digitalgravity.ae) is used for design inspiration only, not code copying
- The `framer-motion` library already installed in the project is sufficient for all animation requirements — no GSAP or other animation libraries will be added
- Arabic (RTL) locale support must be maintained; all new components must function correctly in RTL layout
- Only `Home.jsx` undergoes structural changes; inner pages (Services, About, Industries, HowWeWork, Contact) are out of scope for this feature
- The existing Tailwind design tokens (`navara-blue`, `navara-orange`, `navara-turquoise`) remain unchanged — no new tokens are introduced
- Cursor effects and WebGL-based animations are out of scope; all visual effects use CSS and Framer Motion only
- The stats numbers (`50+`, `2`, `5+`, `98%`) are manually curated by the client and not pulled from any data source
- Video files larger than 100MB require the client to use an external hosting URL (YouTube/Vimeo) rather than direct upload
