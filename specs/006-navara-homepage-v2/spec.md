# Feature Specification: Navara Homepage v2 Complete Redesign

**Feature Branch**: `006-navara-homepage-v2`
**Created**: 2026-04-24
**Status**: Draft
**Input**: User description: "@docs/navara-homepage-speckit-v2-FINAL.md"

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Prospective Client Evaluates the Agency (Priority: P1)

A business owner in Egypt or Saudi Arabia lands on the homepage via an ad or referral. They want to quickly understand what Navara does, whether it's relevant to their e-commerce or service business, and decide if they should book a call.

**Why this priority**: This is the core conversion journey — the entire homepage exists to serve this visitor. Without this working, no other section matters.

**Independent Test**: Can be fully tested by visiting the homepage, reading the hero headline, service cards, and risk reversal section, then clicking "Book Your Free Discovery Call" — delivers the primary conversion path.

**Acceptance Scenarios**:

1. **Given** a visitor lands on the homepage, **When** they view the hero section, **Then** they see a clear headline stating the value proposition ("+30% More Revenue in 90 Days"), a subheadline, and a prominent CTA button.
2. **Given** a visitor scrolls to the services section, **When** they read the three service cards, **Then** each card clearly explains who the service is for and what is included.
3. **Given** a visitor reaches the Risk Reversal section, **When** they read the guarantee, **Then** they understand the 90-day guarantee with no fine print, reducing perceived risk.
4. **Given** a visitor clicks "Book Your Free Discovery Call", **When** the CTA is activated, **Then** they are taken to the contact form to schedule.

---

### User Story 2 — Arabic-Speaking Visitor Switches Language (Priority: P2)

An Arabic-speaking business owner in Saudi Arabia or Egypt prefers to read in Arabic. They use the language toggle to switch the entire page to Arabic with correct RTL layout.

**Why this priority**: Bilingual support is a core market requirement for Egypt/KSA. A broken RTL experience undermines trust with the primary audience segment.

**Independent Test**: Can be fully tested by loading the homepage in English, clicking the language toggle, and verifying all content switches to Arabic with proper RTL layout — this is a self-contained, verifiable experience.

**Acceptance Scenarios**:

1. **Given** the page is in English, **When** the visitor clicks the language toggle (EN | AR), **Then** all page text switches to Arabic and the layout mirrors to RTL.
2. **Given** the page is in Arabic (RTL), **When** a visitor reads the hero headline, **Then** the Arabic copy renders correctly using the Palestine or Somar Sans Arabic font.
3. **Given** the page is in Arabic, **When** a visitor views the navigation, **Then** menu items, the language toggle, and the CTA button are all in Arabic and properly ordered right-to-left.

---

### User Story 3 — Visitor Reviews Process and FAQs (Priority: P3)

A visitor who is close to booking wants to understand exactly what the engagement looks like step by step, and has questions they want answered before committing.

**Why this priority**: Supports the conversion decision for visitors who need more information before booking. Secondary to the hero/services/risk sections.

**Independent Test**: Can be tested by scrolling to the Process Timeline and FAQ sections and verifying each step is clearly labeled, sequenced, and the FAQ accordion opens/closes correctly.

**Acceptance Scenarios**:

1. **Given** a visitor reaches the Process Timeline, **When** they read through the 5 steps, **Then** each step has a number, title, and description clearly explaining what happens.
2. **Given** a visitor clicks a FAQ question, **When** the accordion opens, **Then** the answer is revealed with a smooth transition and the icon changes from plus to minus.
3. **Given** a visitor is on mobile, **When** they view the Process Timeline, **Then** steps display in a single-column vertical layout instead of horizontal.

---

### User Story 4 — Mobile Visitor Navigates the Site (Priority: P2)

A visitor on a smartphone wants to navigate the page, open the mobile menu, and book a call without needing to zoom or struggle with touch targets.

**Why this priority**: A significant portion of Egyptian and Saudi traffic comes from mobile. Poor mobile experience directly reduces conversion.

**Independent Test**: Can be tested by loading the site on a 375px-wide viewport, opening the hamburger menu, tapping a nav link, and clicking the CTA — delivers a complete mobile conversion flow.

**Acceptance Scenarios**:

1. **Given** a visitor is on mobile, **When** the page loads, **Then** the hamburger menu icon is visible and the desktop nav items are hidden.
2. **Given** a visitor taps the hamburger icon, **When** the mobile menu opens, **Then** all navigation items and the language toggle are visible in a full-screen overlay.
3. **Given** a visitor is on mobile, **When** they view the service cards, **Then** cards stack vertically at full width instead of a 3-column grid.
4. **Given** a visitor taps the CTA button, **When** the action fires, **Then** the tap target is at least 44×44px and responds immediately.

---

### Edge Cases

- What happens when the background images fail to load? Text must remain legible against a fallback solid color background.
- How does the testimonials carousel behave when there is only one testimonial? Arrow navigation should be hidden and auto-play disabled.
- What happens if the user has `prefers-reduced-motion` enabled? All scroll and entrance animations must be disabled; layout must remain intact.
- How does the hero headline render on very narrow screens (320px)? Font size must scale down without overflowing the viewport.
- What happens when no testimonials are available yet? The testimonials section must either be hidden or display placeholder content gracefully.

---

## Requirements *(mandatory)*

### Functional Requirements

**Navigation**
- **FR-001**: The navigation MUST be sticky and remain visible as the visitor scrolls.
- **FR-002**: The navigation background MUST transition from transparent to solid brand dark blue when the visitor scrolls past the hero section.
- **FR-003**: The navigation MUST include a language toggle (EN | AR) that switches all page text.
- **FR-004**: On mobile (below 768px), the navigation MUST display a hamburger icon that opens a full-screen overlay menu.

**Hero Section**
- **FR-005**: The hero MUST occupy the full viewport height (100vh) with a background image and gradient overlay.
- **FR-006**: The hero MUST display: eyebrow text, main headline (H1), subheadline, primary CTA button, and CTA subtext.
- **FR-007**: The CTA button MUST navigate the visitor to the contact form section.

**Platform Logos Section**
- **FR-008**: The logos section MUST display at least 6 platform logos (Shopify, WooCommerce, Meta, Google, Instagram, TikTok) in a responsive grid.
- **FR-009**: Logos MUST appear in grayscale by default and transition to color on hover.

**Who We Are Section**
- **FR-010**: The section MUST display 4 content blocks in an alternating two-column layout on desktop.
- **FR-011**: Each content block MUST have a title and body text, with a left cyan border accent.

**Services Section (Three Ways)**
- **FR-012**: The section MUST display exactly 3 service cards, each with a large gradient number, title, and body description.
- **FR-013**: Cards MUST have a hover state that lifts the card and shows a cyan border glow.
- **FR-014**: The section MUST include a secondary CTA linking to the contact form.

**Process Timeline Section**
- **FR-015**: The timeline MUST display 5 sequential steps, each with a numbered circle, title, and description.
- **FR-016**: On desktop, steps MUST connect via a gradient line; on mobile, steps MUST stack vertically.
- **FR-017**: Timeline steps MUST animate into view sequentially as the visitor scrolls.

**Testimonials Section**
- **FR-018**: Testimonials MUST display in a carousel with arrow controls and dot indicators.
- **FR-019**: The carousel MUST auto-advance every 5 seconds and pause on hover/focus.
- **FR-020**: Each testimonial card MUST display a quote, client name, title/company, and optionally a results badge (e.g., "+150% Revenue").

**Risk Reversal Section**
- **FR-021**: The section MUST display two blocks: the primary CTA/consultation offer and the 90-day guarantee.
- **FR-022**: Key terms ("90 days", "completely free") MUST be visually emphasized in cyan.
- **FR-023**: The CTA button in this section MUST be extra large and link to the contact form.

**FAQ Section**
- **FR-024**: FAQs MUST be displayed as an accordion, with one question open at a time.
- **FR-025**: The expand/collapse icon MUST animate between plus and minus states.

**Footer**
- **FR-026**: The footer MUST display the white Navara logo, navigation links, and social links.
- **FR-027**: Footer links MUST use white text with cyan on hover.

**Global Requirements**
- **FR-028**: All user-facing strings MUST be managed through the i18n system (no hardcoded copy in markup).
- **FR-029**: All animations MUST respect the user's `prefers-reduced-motion` setting.
- **FR-030**: All images MUST include descriptive alt text.
- **FR-031**: The page MUST achieve WCAG AA color contrast on all text/background combinations.

### Key Entities

- **Section**: A named block of page content (Hero, Logos, Who We Are, Services, Process, Testimonials, Risk Reversal, FAQ, Footer). Ordered and independently styled.
- **Service Card**: Represents one of the three growth service offerings. Has: number, title, body description.
- **Process Step**: One of five sequential engagement steps. Has: number, title, description.
- **Testimonial**: Client review. Has: quote text, client name, client title/company, optional results metric (e.g. "+150% Revenue").
- **FAQ Item**: A question-answer pair. Has: question text, answer text, open/closed state.
- **Translation Key**: A named string in the i18n system with English and Arabic values.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can identify Navara's core value proposition within 10 seconds of the page loading.
- **SC-002**: Visitors can reach and activate the primary CTA in 3 or fewer interactions from any section of the page.
- **SC-003**: The language toggle switches all visible page content to the selected language within 300ms.
- **SC-004**: The page loads to interactive in under 3 seconds on a standard 4G mobile connection.
- **SC-005**: All scroll animations complete at a smooth 60fps on modern desktop and mid-range mobile devices.
- **SC-006**: The page passes WCAG AA accessibility audit with no critical violations.
- **SC-007**: Lighthouse Performance score is 90 or above; Accessibility score is 95 or above.
- **SC-008**: The mobile layout is fully usable on viewports from 320px to 767px with no horizontal overflow.
- **SC-009**: RTL Arabic layout displays without any text overlap, clipped content, or mirrored icons that should not be mirrored.
- **SC-010**: 100% of user-facing strings are translatable (no hardcoded English or Arabic text in component markup).

---

## Assumptions

- The target audience is business owners and marketing managers in Egypt and Saudi Arabia; no authentication or login is required for the homepage.
- Testimonial data (client names, quotes, results metrics) will be provided by the client before launch; placeholder content will be used during development.
- Platform logo image files (Shopify, WooCommerce, Meta, Google, Instagram, TikTok) will be sourced from official brand kits; they are not included in the navara_assets directory.
- All brand font files (The Year of Handicrafts, Somar Sans, Palestine) are available in the navara_assets directory and must be converted to WOFF2 for web delivery.
- Background images (blue wave, crystal water, dark picton blue) are available in the navara_assets directory and will be optimized to WebP during the build process.
- The contact form destination already exists or will be built separately; all CTAs on this page link to it.
- Mobile breakpoints follow the Tailwind CSS v4 convention (sm: 640px, md: 768px, lg: 1024px, xl: 1280px).
- The project uses the existing React + Vite + Tailwind CSS v4 + Framer Motion + i18next stack; no new runtime dependencies are needed.
- FAQ questions and answers will be provided by the client; placeholder content will be used during development.
- WhatsApp CTAs from any previous version of the page are to be removed; all CTAs lead to the contact form.
