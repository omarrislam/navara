# Feature Specification: Creative Elevation Pass Three — Motion & Aliveness Overhaul

**Feature Branch**: `004-pass-three-motion`
**Created**: 2026-04-19
**Status**: Draft
**Input**: User description: "Creative Elevation Pass Three — the client re-reviewed the site after passes 001–003 and said too little visibly changed. This pass is not about adding more features; it is about making the existing home page feel alive. Buttons must have layered sweep-fill hover motion with a lifting label and a trailing arrow. Nav links must animate with a dual-label vertical swap plus an underline that wipes in from the start edge. The hero must stop looking like a generic SaaS page — replace the flat three-orb blur backdrop with a layered animated wave composition built from the existing wave assets (orbs stay as ambient lighting). Replace the static services grid with a horizontally-paged auto-advancing services slider (3 visible on desktop, drag, pagination dots, mobile snap-scroll). Introduce a reusable thin animated line-shade pattern that layers inside four key sections at section boundaries for a subtle parallax accent. Reuse the wave motif in at least three places across the page (hero + mid-section decoration + footer watermark). Add a scroll-progress accent, upgrade every h2 on the home page to a clip-path reveal, and wrap every primary/secondary CTA in the magnetic-hover wrapper. Must preserve all i18n keys, reduced-motion fallbacks, RTL mirroring, and existing component APIs. No new animation libraries, no TypeScript, no copy changes, home page only — inner pages and dashboard untouched."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Hero landing feels alive on first view (Priority: P1)

A first-time visitor lands on the Navara home page. Within the first second of the hero loading, they see layered waves moving across the backdrop (two independent wave bands drifting in opposite directions), an ambient glow from soft orbs behind the waves, and a decorative wave poster floating gently in the top-right. The H1 reveals word-by-word above all of this. The moment their cursor enters the primary CTA, a coloured panel sweeps across the button, the label lifts slightly, and a trailing arrow appears — the button feels tactile, not flat. The hero reads as "premium creative agency," not "React starter with a gradient."

**Why this priority**: The hero is the single most important surface in the build. The client's complaint — "too little visibly changed" — is anchored to what they see in the first three seconds. If the hero still feels flat after this pass, the entire pass fails regardless of what else lands. Shipping the hero backdrop + button motion alone would already deliver the majority of the perceived-polish uplift.

**Independent Test**: Load the home page in a desktop browser and confirm (a) two counter-scrolling wave layers are visibly moving in the hero, (b) a decorative wave element floats in the corner, (c) the orbs are dimmed to an ambient role behind the waves, (d) hovering the primary CTA produces a visible colour-sweep plus label-lift plus trailing arrow, (e) no horizontal scroll appears at any viewport ≥ 320px. This can be validated without any other pass-three section being complete.

**Acceptance Scenarios**:

1. **Given** the home page is loading with full motion preference, **When** the hero enters view, **Then** two independently-animated wave layers drift horizontally in opposite directions, a decorative wave element floats with subtle vertical motion, and the ambient orbs are visibly present but subordinate to the waves.
2. **Given** the hero has rendered, **When** the visitor hovers the primary CTA, **Then** a coloured panel sweeps from the start edge to the end edge behind the label, the label translates upward by a small amount, and an arrow slides in trailing the label.
3. **Given** the hero has rendered, **When** the visitor tabs to the primary CTA via keyboard, **Then** a visible focus ring is rendered and the button remains fully operable.
4. **Given** the visitor has `prefers-reduced-motion` enabled, **When** the home page loads, **Then** the wave layers, floating poster, and ambient orbs are rendered in their initial static positions with no continuous motion, and CTA hover shows only a colour change without sweep or label lift.
5. **Given** the visitor is browsing in Arabic (RTL), **When** they hover the primary CTA, **Then** the sweep fill enters from the opposite edge and the trailing arrow is mirrored to the opposite side.
6. **Given** the visitor is on a 320px-wide viewport, **When** the hero renders, **Then** no horizontal scroll bar appears and the wave layers are scaled to cover without pixelation artefacts.

---

### User Story 2 - Top navigation feels crafted, not boilerplate (Priority: P1)

The visitor scrolls or navigates. The top navbar stays glassy and sticky as before, but now every time they hover a top-level link, the current label slides upward out of view while a duplicate of the same label rises from below into place, and a turquoise underline wipes in from the start edge of the link. When they are on a page, that page's nav entry holds its underline permanently and its label stays in the brand turquoise. The effect reads as a signature micro-interaction, not a generic hover colour change.

**Why this priority**: Nav is visible on every page and every scroll position, so its polish compounds. The reference `digitalgravity.ae` uses exactly this interaction, and the client will recognise it as a direct response to their brief. Independent of the hero work, this alone materially lifts the perceived quality.

**Independent Test**: Load any page, hover each desktop top-level nav link, and confirm (a) the label swaps via a vertical flip, (b) an underline wipes in from the start edge over 300ms, (c) the active route's underline and turquoise colour are permanent, (d) RTL mirrors the underline origin to the right, (e) reduced-motion users see only a colour change and a static underline. This can be validated with no other pass-three work complete.

**Acceptance Scenarios**:

1. **Given** the visitor is on the home page with full motion preference, **When** they hover a non-active desktop nav link, **Then** the top label slides upward out of a clipped box while a duplicate label rises from below, and an underline wipes in from the start edge to the end edge over roughly 300ms.
2. **Given** the visitor navigates to a non-home page, **When** the navbar renders, **Then** the matching nav link shows a persistent underline and a turquoise label colour even before hover.
3. **Given** the visitor has `prefers-reduced-motion` enabled, **When** they hover a nav link, **Then** the label colour changes and a simple static underline is shown, with no vertical label swap and no wipe.
4. **Given** the visitor is browsing in Arabic (RTL), **When** they hover a nav link, **Then** the underline wipes in from the right edge and the label flip direction remains vertical.
5. **Given** the visitor is on a touch-only mobile device, **When** they open the mobile menu, **Then** the existing slide-in-from-right mobile menu and its stagger animation continue to work unchanged.

---

### User Story 3 - Services section becomes a paged horizontal story (Priority: P1)

The visitor scrolls past the hero into the services area. Instead of a static grid, they see three service cards side-by-side in a horizontal band. Every five seconds the band shifts by one card width, and a row of pagination dots below tracks the currently-featured card. If they grab and drag the band, it follows their pointer elastically and then snaps to the nearest card on release. Hovering any card pauses the auto-advance so they have time to read. On a phone, the same content falls back to a native horizontal snap-scroll strip with no custom controls. The services section now feels like an editorial carousel, not a generic feature grid.

**Why this priority**: The reference's `whatWeDo__slider` is explicitly called out by the client. The services section is the first major post-hero moment on the page, so upgrading it from a static grid to an interactive slider is a high-visibility change that directly answers the brief. It is independently valuable even without the hero or nav work.

**Independent Test**: Scroll to the services section on desktop and confirm (a) exactly three cards are visible at once, (b) the band auto-advances every five seconds through all cards, (c) hovering any card or the track pauses auto-advance, (d) dragging horizontally moves the track and releases snap to the nearest index, (e) pagination dots reflect the active card, (f) on a ≤ 767px viewport the slider degrades to a native snap-scroll strip with no visible custom controls, (g) RTL flips the starting side and direction of travel. This can be validated without the hero or nav work being complete.

**Acceptance Scenarios**:

1. **Given** the visitor is on a ≥ 1024px desktop viewport, **When** they scroll the services section into view, **Then** exactly three service cards are visible in the slider viewport.
2. **Given** the slider has rendered and five seconds pass without interaction, **When** the timer elapses, **Then** the track advances by one card width and the pagination dots update to reflect the new active index.
3. **Given** the visitor is hovering a card in the slider, **When** the auto-advance timer would normally fire, **Then** the advance is paused until they stop hovering.
4. **Given** the visitor presses and drags the slider track, **When** they release the pointer, **Then** the track snaps to the nearest card index and auto-advance resumes after a brief pause.
5. **Given** the visitor is on a ≤ 767px viewport, **When** they scroll into the services section, **Then** cards are laid out in a native horizontal snap-scroll strip with no visible arrow buttons or dots (or dots hidden), and each card snaps to the viewport on swipe release.
6. **Given** the visitor has `prefers-reduced-motion` enabled, **When** the services section renders, **Then** auto-advance is disabled, drag elasticity is disabled, and dots are still clickable for discrete navigation.
7. **Given** the visitor is browsing in Arabic (RTL), **When** the services slider renders, **Then** the first card appears on the right side, the auto-advance direction is reversed, and any arrow controls point in the RTL-appropriate direction.

---

### User Story 4 - Section boundaries carry a subtle parallax accent (Priority: P2)

As the visitor scrolls down the home page, they notice thin horizontal (or occasionally diagonal) gradient lines layered inside four specific sections — the hero, the "Why Navara" block, the stats band, and the "How We Work" summary. The lines sit behind the content and drift horizontally at slightly different speeds, creating a gentle sense of depth and forward momentum at each section transition. The lines never compete with the content; they are a quiet decorative layer.

**Why this priority**: Directly addresses the client's `line-shade-wrapper` reference. It is a decorative layer — if it landed poorly, the page would still function — so its priority is below the three P1 stories, but it is what transforms the page from "animated in a few places" to "alive throughout."

**Independent Test**: Scroll through the home page and confirm (a) each of the four listed sections contains a layered thin-line pattern that animates either over time or on scroll, (b) the lines are decorative only and never block pointer interaction, (c) content remains fully readable above the lines, (d) the lines do not clip content on mobile, (e) reduced-motion users see static lines only. This can be validated without the slider, hero backdrop, or button work being in place.

**Acceptance Scenarios**:

1. **Given** the visitor is on the home page with full motion preference, **When** they view the hero, **Then** a sparse line-shade layer in the brand turquoise is visible behind the text at low opacity.
2. **Given** the visitor scrolls to the "Why Navara" section, **When** it enters view, **Then** a diagonal line-shade layer in brand orange at reduced opacity is visible behind the section content.
3. **Given** the visitor scrolls to the stats band, **When** it enters view, **Then** a normal-density horizontal line-shade layer in brand orange is visible with a subtle downward scroll-linked drift.
4. **Given** the visitor scrolls to the "How We Work" summary section, **When** it enters view, **Then** a sparse line-shade layer in brand blue at very low opacity is visible behind the content.
5. **Given** any line-shade layer is present, **When** the visitor attempts to click on it, **Then** the click passes through to the content beneath (the layer is non-interactive).
6. **Given** the visitor has `prefers-reduced-motion` enabled, **When** any line-shade layer renders, **Then** the lines are shown in their initial static positions with no horizontal drift and no scroll-linked motion.
7. **Given** the visitor is on a ≤ 767px viewport, **When** a line-shade layer renders, **Then** the line count is reduced relative to desktop to prevent visual clutter and no horizontal scroll is introduced.

---

### User Story 5 - Wave motif recurs as a brand signature (Priority: P2)

Beyond the hero, the visitor encounters the brand's wave pattern in at least two additional places as they scroll — a large faint wave sits as a decorative backdrop within a mid-page section, and the footer carries a wide wave watermark above its content. The motif recurs quietly enough to read as a signature, not as reused decoration.

**Why this priority**: Reinforces the brand identity and gives the page a coherent motion language. Valuable, but the page would still feel substantially elevated without it — hence P2.

**Independent Test**: Scroll the home page end-to-end and count distinct decorative occurrences of the wave asset. Confirm at least three (hero counts as one; the mid-section decoration and the footer watermark count as the other two). Confirm each sits at the required low opacity and does not interfere with content. This can be validated without the slider or line-shade work.

**Acceptance Scenarios**:

1. **Given** the home page is rendered, **When** a visitor scrolls from top to bottom, **Then** the wave pattern is visible as a decorative element in at least three distinct locations on the page (hero, one mid-page section, and footer).
2. **Given** the mid-page wave decoration is in view, **When** full motion is preferred, **Then** the wave performs a slow subtle vertical floating loop.
3. **Given** the footer has rendered, **When** the visitor reaches it, **Then** a full-width wave watermark is visible at very low opacity above the footer content and does not reduce the legibility of any footer text or link.
4. **Given** the visitor has `prefers-reduced-motion` enabled, **When** the mid-page and footer wave decorations render, **Then** they are shown in static position with no floating or parallax.

---

### User Story 6 - Supporting aliveness polish (Priority: P3)

Across the home page, the visitor notices finer ambient polish: a thin vertical progress indicator anchored to the right edge on desktop fills as they scroll, every second-level heading reveals with a dramatic clip-path wipe instead of a fade, and every primary or secondary CTA on the page (not just the hero ones) gently magnetises toward the cursor on approach.

**Why this priority**: These are quality-of-life polish items. Independently they are small, but together they contribute to the "alive" perception. Lowest priority because none of them are individually referenced in the client brief by name; they are accumulated fit-and-finish touches.

**Independent Test**: Scroll the home page on a ≥ 1024px viewport and confirm (a) a vertical scroll progress accent is visible near the right edge, (b) each h2 on the page reveals with a clip-path wipe as it enters view, (c) every primary and secondary CTA on the page subtly attracts the cursor on approach. This can be validated without the other pass-three work complete.

**Acceptance Scenarios**:

1. **Given** the visitor is on a ≥ 1024px viewport, **When** they scroll through the home page, **Then** a thin vertical accent fixed near the right edge fills proportionally to scroll progress.
2. **Given** the visitor is on a ≤ 1023px viewport, **When** they scroll, **Then** the scroll progress accent is not rendered.
3. **Given** an h2 within the home page enters the viewport, **When** full motion is preferred, **Then** the heading reveals via a clip-path wipe animation rather than a simple fade.
4. **Given** the visitor's cursor approaches any primary or secondary CTA on the home page, **When** the cursor is within the magnetic threshold, **Then** the button nudges toward the cursor with spring physics.
5. **Given** the visitor has `prefers-reduced-motion` enabled, **When** any of the above polish elements would animate, **Then** magnetic attraction is disabled, clip-path reveal is replaced with a static appearance, and the scroll progress accent is rendered statically filled at current scroll position.

---

### Edge Cases

- **Very wide viewports (≥ 1920px)**: Wave layers must not leave visible seams or repeat artefacts; slider viewport must not expand beyond the design's max content width.
- **Very narrow viewports (= 320px)**: All layered backdrops must remain within the viewport with no horizontal scroll; line-shade layers must reduce density to avoid visual noise; slider must fall back to native snap-scroll cleanly.
- **Very slow network / asset load delay**: Wave PNGs must not block first paint; if a wave asset fails to load, the hero must still render with orbs as a functional fallback background.
- **Very fast repeated CTA hover entry/exit**: Button sweep animation must not stack, double-paint, or visibly flicker; exiting mid-sweep must reset cleanly on the next enter.
- **Slider mid-drag when auto-advance would fire**: Auto-advance must yield to the drag; releasing the drag must snap, pause briefly, then resume auto-advance.
- **Page hidden (tab backgrounded)**: Slider auto-advance must pause while the page is hidden and resume on visibility return to avoid wasted work.
- **Keyboard-only navigation of slider**: Pagination dots must be reachable and operable by keyboard; focus order through cards must remain sensible.
- **RTL + reduced motion combined**: All motion fallbacks must still honour RTL mirroring for static endpoint positions (underlines, button sweep start position, slider starting card).
- **User toggles reduced-motion preference after load**: Acceptable if new preference applies only on reload; no expectation of live-toggling.
- **Touch device accidentally triggering magnetic-hover threshold**: Magnetic CTAs and any cursor-reactive decoration must be gated to fine-pointer devices and never fire on touch.
- **Slider reaches the last card**: Auto-advance should wrap cleanly to the first card rather than bounce or stall.
- **Four simultaneous line-shade layers rendering on a low-end device**: Line-shade line counts must be low enough that the compositor can handle all four sections without jank; mobile reduces counts further.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The home page MUST render a multi-layer animated wave composition in the hero backdrop, consisting of at least two independently-animated wave bands moving in opposite directions, an ambient orb layer subordinate in visual weight, and a decorative wave element with subtle floating motion.
- **FR-002**: The hero wave composition MUST remain non-interactive (pointer-events disabled) and hidden from assistive technology so it never intercepts clicks or interferes with screen readers.
- **FR-003**: All primary, secondary, and WhatsApp call-to-action buttons across the home page MUST share a consistent two-layer hover motion: a coloured sweep-fill that enters from the start edge, a label that lifts, and a trailing arrow icon that slides in on hover.
- **FR-004**: Every button hover animation MUST provide a visible keyboard focus state that is not lost to the sweep-fill layer.
- **FR-005**: All desktop top-level navigation links MUST animate on hover with a dual-copy vertical label swap combined with an underline that wipes in from the link's start edge.
- **FR-006**: Active-route navigation links MUST present a persistent underline and the active brand colour without requiring hover.
- **FR-007**: The services section on the home page MUST be presented as a horizontally-paged slider showing three cards on desktop, two on tablet, and a native snap-scroll strip on mobile.
- **FR-008**: The services slider MUST auto-advance by one card every five seconds while the page is visible and the slider is not being hovered or dragged, and MUST pause on hover, on pointer-down interaction, and when the page is not visible.
- **FR-009**: The services slider MUST support drag-to-swipe with elastic resistance and snap-to-nearest-index on release on pointer-capable devices.
- **FR-010**: The services slider MUST expose pagination dots below the track that reflect the current active index and allow direct jump navigation on click or tap.
- **FR-011**: Four specific home-page sections (hero, "Why Navara", stats, "How We Work" summary) MUST each include a decorative thin-line accent layer that animates either over time or on scroll, with configurable density, colour, and optional diagonal variant.
- **FR-012**: All decorative line-shade layers MUST be rendered behind content, remain non-interactive, and reduce their line count on mobile viewports to avoid visual clutter.
- **FR-013**: The wave motif MUST appear as a decorative element in at least three distinct locations across the home page, including the hero, at least one mid-page section, and the footer.
- **FR-014**: The home page MUST render a thin vertical scroll-progress accent fixed near the right edge on viewports ≥ 1024px, filling in proportion to page scroll progress, and MUST NOT render this accent on smaller viewports.
- **FR-015**: Every second-level heading on the home page MUST use a clip-path reveal animation when entering the viewport instead of a simple fade.
- **FR-016**: Every primary and secondary CTA across the entire home page (not only hero CTAs) MUST react to cursor proximity via magnetic spring motion on fine-pointer devices.
- **FR-017**: All motion introduced by this pass MUST collapse to an accessible static presentation when the visitor has `prefers-reduced-motion` enabled — no continuous loops, no auto-advance, no scroll-linked motion, no parallax, no magnetic attraction, no clip-path reveal.
- **FR-018**: All motion introduced by this pass MUST mirror correctly for right-to-left locales — sweep direction, underline origin, slider starting side and advance direction, and any directional arrow icons.
- **FR-019**: This pass MUST NOT introduce any new user-facing copy or translation keys, and MUST preserve every existing i18n key used by the affected components and sections.
- **FR-020**: This pass MUST NOT remove existing acceptance-passing behaviour from earlier passes — specifically the hero two-line word-stagger headline, the animated count-up stats, the glassmorphism scroll navbar, the mobile slide-in menu with stagger, the video testimonials, the case-study cards, the logo marquee, and the existing section dividers.
- **FR-021**: All image assets required for hero and decorative use — the three wave PNGs, the halftone circular poster, and the three brand artboard illustrations — MUST be available to the running application via a public URL path rather than referenced from source-only directories. The 4× source artboards in `navara_assets/Links/` MUST be downscaled to ≤ 800px wide and compressed to ≤ 150 KB each before being placed in `frontend/public/images/`.
- **FR-022**: All new decorative layers, slider transitions, and hover effects MUST avoid animating layout-triggering properties (width, height, top, left, background-position) and rely on composited transforms and opacity.
- **FR-023**: The total page weight added by this pass (new decorative image assets combined) MUST remain bounded to avoid a material regression in initial load performance.
- **FR-024**: The services slider MUST loop from the last card back to the first card during auto-advance without a visible bounce or stall.
- **FR-025**: Touch-only and coarse-pointer devices MUST NOT trigger any cursor-reactive decoration (e.g., magnetic CTAs, optional trailing orb).
- **FR-026**: This pass MUST be scoped to the home page and its direct component dependencies; the Services, About, Industries, How We Work, Contact, and dashboard pages MUST NOT be altered.
- **FR-027**: All new motion MUST remain cleanly observable in current evergreen browsers (Chrome, Firefox, Safari) on both LTR and RTL locales without visual artefacts such as jitter, double-paint, or seam tearing.
- **FR-028**: The home page MUST NOT introduce horizontal scroll at any viewport width from 320px upward as a result of this pass.

### Key Entities *(include if feature involves data)*

- **Service entry**: Represents a single card surfaced in the services slider. Carries the i18n title key, i18n body/description key, an icon identifier, optionally an image URL, and optionally an accent colour token. Sourced from the existing home-page services data — no schema change.
- **Line-shade layer configuration**: Describes a single instance of the decorative line pattern embedded in a section. Characterised by orientation (horizontal or diagonal), colour (brand token), density (sparse, normal, or dense), and optional scroll-linked direction.
- **Wave layer configuration**: Describes an individual wave band rendered in the hero composition. Characterised by source asset, baseline opacity, horizontal drift direction, drift duration, and stacking order.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On first load of the home page with full motion preference, a visitor observes at least two independently-moving wave layers, at least one floating decorative wave element, and an ambient orb layer in the hero within one second of the section becoming visible.
- **SC-002**: On hover of any primary, secondary, or WhatsApp CTA on the home page, a visitor observes a coloured sweep-fill, a label lift, and a trailing arrow — all three motions — completing within 500 milliseconds.
- **SC-003**: On hover of any desktop top-level navigation link, a visitor observes both a vertical label swap and an underline wipe-in within 300 milliseconds, and the active-route link maintains its underline and colour at all times without hover.
- **SC-004**: On a desktop viewport the services slider displays exactly three service cards simultaneously, advances by one card every five seconds of inactivity, pauses within one animation frame of hover onset, and snaps to the nearest card within one animation frame of drag release.
- **SC-005**: At least four distinct home-page sections (hero, "Why Navara", stats, "How We Work" summary) each contain a visible decorative thin-line layer, and none of those layers block pointer interaction with underlying content.
- **SC-006**: The wave motif is visible as a decorative element in at least three distinct home-page locations (hero, mid-page section, footer).
- **SC-007**: A desktop visitor observes a thin vertical scroll-progress accent filling in proportion to scroll position, and no such accent is rendered on viewports below 1024 pixels wide.
- **SC-008**: With `prefers-reduced-motion` enabled at the operating-system level, a visitor observes zero continuous or scroll-triggered motion across the home page (no wave drift, no orb float, no slider auto-advance, no count-up, no clip-path reveal, no magnetic attraction) while the page remains fully readable and all interactive elements remain operable.
- **SC-009**: With an Arabic (RTL) locale active, button sweep fills enter from the RTL-appropriate edge, navigation underlines originate from the RTL-appropriate edge, the services slider begins with its first card at the RTL-appropriate side and auto-advances in the RTL-appropriate direction, and no layout clips off-screen.
- **SC-010**: The home page renders without horizontal scroll at viewport widths of 320px, 375px, 768px, 1024px, 1440px, and 1920px.
- **SC-011**: The home-page mobile page-load performance, as measured by the project's existing web-performance audit baseline, does not regress by more than three points compared to the pre-pass score.
- **SC-012**: Every home-page second-level heading reveals via a clip-path wipe on entering the viewport for visitors with full motion preference.
- **SC-013**: Every primary and secondary CTA on the home page exhibits magnetic attraction to cursor proximity on fine-pointer devices with full motion preference, and none exhibit such attraction on coarse-pointer or touch devices.
- **SC-014**: The services slider loops from the last to the first card on auto-advance with no visible stall, jump, or bounce.
- **SC-015**: The project's standard automated quality gates (production build and static-analysis checks) complete without new errors or new warnings attributable to this pass.
- **SC-016**: A side-by-side comparison of the home page before and after the pass, viewed by a non-technical reviewer, produces an unprompted reaction that the post-pass page feels "alive" or "premium" relative to the pre-pass page — replacing the previous "too little visibly changed" reaction that motivated this pass.

## Assumptions

- The existing brand wave and backdrop image assets present in the repository's source asset tree are visually appropriate for hero and decorative reuse and will be made available at runtime via the public asset path. In addition, four new client-provided creative assets in `navara_assets/Links/` are incorporated in this pass: `New Graphic Poster 1.png` (halftone navy circular illustration, 858×659) as an animated hero layer, and `Artboard 1@4x.png` / `Artboard 5@4x.png` / `Artboard 10@4x.png` as floating mid-page section accents. The remaining Artboard files (2, 4, 11, 12, 13) are deferred — Artboards 11 and 13 require a dedicated asset-optimisation pass before they are web-ready. All four selected assets must be optimised to ≤ 150 KB and ≤ 800px wide before use.
- The existing services content list (five service entries) remains the data source for the slider; no additional entries will be authored as part of this pass.
- Existing animation utilities introduced in earlier passes (fade-up, count-up, clip-path reveal, magnetic-hover, parallax) remain available and suitable for additive use; this pass will not refactor them.
- Brand tokens (navara-blue, navara-orange, navara-turquoise) remain authoritative for any new decorative colouring.
- `prefers-reduced-motion` is detected at render time via the existing framework hook and is not expected to live-toggle without a reload.
- RTL handling continues to flow through the existing i18next + document-direction mechanism; no new RTL plumbing is introduced.
- Dashboard, Services, About, Industries, How We Work, and Contact pages are considered out of scope and will not be touched even incidentally.
- No new animation or interaction library will be added; Framer Motion and CSS alone are sufficient for every motion specified.
- Inner page routes, the mock dashboard data model, locale JSON files, and existing public assets outside the wave additions remain unchanged.
- The target browsers are current evergreen Chrome, Firefox, and Safari; legacy-browser graceful degradation beyond those is out of scope.
- The four line-shade-hosting sections and the three wave-motif locations named in this spec are representative and may be adjusted one-for-one during implementation provided the required counts (four and three respectively) are preserved.
