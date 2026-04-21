# Feature Specification: Navara Frontend Website

**Feature Branch**: `001-navara-frontend`
**Created**: 2026-04-13
**Status**: Draft
**Input**: `docs/navara_frontend_spec.md`

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Prospective Client Discovers Navara (Priority: P1)

A business owner or marketing decision-maker in Egypt or KSA lands on the Navara website for
the first time. They want to quickly understand who Navara is, what they offer, and whether
it is relevant to their business — then take an action (book a call or send a WhatsApp
inquiry).

**Why this priority**: This is the primary commercial goal of the entire site. Without a
clear, trust-building home page journey, all other pages are irrelevant.

**Independent Test**: Navigate to the home page, read through all sections, and confirm
that the hero, services snapshot, why-Navara section, and CTA banner all render correctly
with working "Book a Call" and "WhatsApp" buttons.

**Acceptance Scenarios**:

1. **Given** a visitor arrives on the home page, **When** the page loads, **Then** the
   hero section displays the brand tagline, supporting copy, primary CTA ("Book a Call"),
   and secondary CTA ("Send Inquiry on WhatsApp") — all visible above the fold on desktop
   and mobile.
2. **Given** a visitor scrolls down, **When** they reach the services snapshot, **Then**
   5 service cards are displayed with titles, descriptions, and an icon — no pricing or
   package names visible anywhere.
3. **Given** a visitor reaches the bottom CTA banner, **When** they click "Book a Call",
   **Then** they are taken to a booking link (Calendly or equivalent).
4. **Given** a visitor clicks "Send Inquiry on WhatsApp", **Then** a WhatsApp deep link
   opens with a placeholder number pre-filled.

---

### User Story 2 — Visitor Explores Services and Industries (Priority: P2)

A visitor who is interested in specific service areas or wants to know if Navara serves
their industry navigates to the Services page and/or Industries page to evaluate fit.

**Why this priority**: Second most important conversion path — visitors qualifying
themselves before reaching out.

**Independent Test**: Navigate to `/services` and `/industries`, verify all service blocks
and industry cards render, confirm no pricing is displayed, and confirm the CTA banners
at the bottom of each page work.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to `/services`, **When** the page loads, **Then** all 6
   service areas are displayed (Brand Presence, Performance Marketing, Integrated Growth,
   Creative & Content, SEO & Organic, Extended Support) with descriptions of what is
   included — no price figures or package tier names.
2. **Given** a visitor navigates to `/industries`, **When** the page loads, **Then** 7
   industry cards are displayed (Healthcare, Ecommerce, Recurring Services, Real Estate,
   Automotive, Specialized Retail, Multi-Branch Brands) each with a description of how
   Navara helps that sector.
3. **Given** a visitor is on either page, **When** they click the bottom CTA, **Then**
   they are directed to book a call or send a WhatsApp inquiry.

---

### User Story 3 — Visitor Understands the Working Process (Priority: P3)

A visitor who wants to understand how Navara operates before committing to an inquiry
navigates to the How We Work page to evaluate the process structure.

**Why this priority**: Reduces friction before inquiry for detail-oriented prospects.

**Independent Test**: Navigate to `/how-we-work`, verify the 5-step process renders
in order with step numbers, titles, and descriptions, and confirm the client benefits
section and CTA render.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to `/how-we-work`, **When** the page loads, **Then**
   five steps are displayed in sequence: Discovery → Recommendation → Planning → Execution
   → Review & Optimization, each with a step number, title, and body text.
2. **Given** a visitor reaches the "What This Means for Clients" section, **Then** three
   benefit pillars are displayed: Clarity, Accountability, Quality Control.

---

### User Story 4 — Visitor Submits a Contact Inquiry (Priority: P2)

A visitor who is ready to reach out fills in the contact form and successfully submits an
inquiry to the Navara team.

**Why this priority**: Direct revenue touchpoint — form submissions are the primary lead
capture mechanism.

**Independent Test**: Navigate to `/contact`, fill in the required fields (Full Name,
Business/Company, Market, WhatsApp Number), submit the form, and confirm the success
message appears inline.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to `/contact`, **When** the page loads, **Then** a form
   is displayed with fields for: Full Name (required), Business/Company (required), Market
   (required dropdown), Industry (optional), Primary Goal (optional), Services of Interest
   (optional multi-select), Monthly Budget Range (optional), WhatsApp Number (required),
   Email Address (optional), Brief Note (optional).
2. **Given** a visitor submits the form with all required fields filled, **When** the
   submission succeeds, **Then** an inline success message is displayed: "Thank you! We'll
   review your inquiry and be in touch shortly."
3. **Given** the form submission fails (network error), **Then** an inline error message
   is displayed: "Something went wrong. Please try again or reach us via WhatsApp."
4. **Given** a visitor tries to submit without filling required fields, **Then** inline
   validation errors appear on each required field before submission occurs.

---

### User Story 5 — Arabic-Speaking Visitor Uses the Site in Arabic (Priority: P3)

A visitor switches the site to Arabic using the language toggle and navigates the full
site in RTL Arabic mode.

**Why this priority**: Both target markets (Egypt and KSA) are Arabic-speaking; bilingual
support is a trust signal for local brands.

**Independent Test**: Click the language toggle to "AR", verify the page direction changes
to RTL, all visible text is in Arabic, and navigation and layout render correctly.

**Acceptance Scenarios**:

1. **Given** a visitor clicks the "AR" toggle in the navigation, **When** the language
   switches, **Then** the page direction changes to right-to-left, all headings and body
   text are displayed in Arabic, and the layout mirrors correctly (navigation, columns,
   card alignment).
2. **Given** a visitor is in Arabic mode and navigates between pages, **Then** every page
   maintains RTL layout and Arabic text throughout.
3. **Given** a visitor in Arabic mode interacts with the contact form, **Then** field
   labels and placeholder text are displayed in Arabic.

---

### Edge Cases

- What happens when the contact form is submitted in Arabic mode — are field labels and
  error messages also in Arabic?
- How does the mobile hamburger menu behave in RTL mode (should open from the left side)?
- What happens when a user has `prefers-reduced-motion` enabled — do all animations
  degrade gracefully to instant state changes?
- What happens if the third-party form handler (Formspree/EmailJS) is unavailable — is
  the WhatsApp fallback clearly visible?
- What happens on very small screens (< 375px width) with the navigation?

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST display 6 pages accessible via clean URLs: `/` (Home),
  `/about`, `/services`, `/industries`, `/how-we-work`, `/contact`.
- **FR-002**: The Navbar MUST be present on all pages, sticky at the top, with the Navara
  logo, navigation links, a "Book a Call" CTA button, and a language toggle.
- **FR-003**: The Footer MUST appear on all pages with a 4-column layout (logo/tagline,
  services links, company links, connect/social), collapsing responsively on smaller screens.
- **FR-004**: A reusable CTA Banner component MUST appear at the bottom of all pages
  except Contact, containing page-specific H2 copy, a "Book a Call" button, and a
  "Send Inquiry on WhatsApp" button.
- **FR-005**: All pages MUST include appropriate meta tags (title, description, Open Graph)
  and a canonical URL for SEO purposes.
- **FR-006**: The site MUST support bilingual display (English and Arabic), switchable via
  a language toggle in the Navbar, with full RTL layout support when Arabic is active.
- **FR-007**: No pricing figures, package tier names, or fixed service rate information
  MUST ever appear in any rendered page content.
- **FR-008**: The Contact page MUST include a form with fields as specified (Full Name,
  Business/Company, Market, Industry, Primary Goal, Services of Interest, Monthly Budget
  Range, WhatsApp Number, Email Address, Brief Note) with client-side validation on
  required fields.
- **FR-009**: The Contact form MUST submit to a third-party handler (Formspree or EmailJS)
  and display an inline success or error message based on the result.
- **FR-010**: The Home page MUST include all 10 sections: Hero, Trust Strip, Who We Help,
  Services Snapshot, Why Navara, How We Work Summary, Proof/Case Studies (placeholder),
  Testimonials (placeholder), FAQ (7 items), Final CTA.
- **FR-011**: All scroll-triggered content MUST animate into view using Framer Motion
  with the standardized entrance pattern, and MUST be disabled when the user has set a
  reduced-motion preference.
- **FR-012**: Page transitions MUST animate smoothly (fade in/out) when navigating between
  routes.
- **FR-013**: The site MUST be fully responsive at three breakpoints: mobile (< 640px),
  tablet (640–1024px), and desktop (> 1024px).
- **FR-014**: All interactive elements MUST have visible focus states and appropriate
  accessibility labels for keyboard and screen-reader navigation.
- **FR-015**: The mobile Navbar MUST include a hamburger menu that opens a full-screen
  overlay with all navigation links.

### Key Entities

- **Page**: One of 6 routed views. Attributes: route path, SEO metadata (title,
  description, OG tags), language variants (EN/AR), sections.
- **Section**: A content block within a page. Attributes: background variant, content
  slots, animation behavior.
- **Service**: One of 6 service offerings. Attributes: title, description, included items.
  No price or package name.
- **Industry**: One of 7 industry verticals Navara serves. Attributes: name, icon, description.
- **FAQ Item**: A question/answer pair. Attributes: question (EN + AR), answer (EN + AR).
- **Contact Inquiry**: Data submitted via the contact form. Attributes: full name,
  business name, market, industry (opt), primary goal (opt), services of interest (opt),
  budget range (opt), WhatsApp number, email (opt), brief note (opt).
- **Translation Key**: A named string in the i18n system with EN and AR values.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can identify Navara's core value proposition and
  primary CTA within 5 seconds of the home page loading.
- **SC-002**: All 6 pages load and display correctly on mobile (375px), tablet (768px),
  and desktop (1280px) screen widths — zero layout breaks or overflow issues.
- **SC-003**: A visitor can complete the contact form and receive a success or error
  confirmation without leaving the page.
- **SC-004**: Language switching between English and Arabic takes less than 1 second and
  correctly applies RTL layout and translated content on all pages.
- **SC-005**: No pricing figures or package tier names appear on any page — verifiable
  by full-page text scan.
- **SC-006**: All page-level SEO metadata (title, description, OG tags) is present and
  unique for each of the 6 pages.
- **SC-007**: The site passes WCAG AA color contrast requirements for all text on brand
  background colors, and all interactive elements are keyboard-navigable.
- **SC-008**: All Framer Motion animations are disabled (instant state) when the visitor
  has `prefers-reduced-motion: reduce` set in their OS/browser.
- **SC-009**: Placeholder sections (case studies, testimonials, client logos) are clearly
  labeled as placeholders so real content can be substituted without code changes.
- **SC-010**: The contact form submits successfully to the configured third-party handler
  and shows the appropriate inline message within 5 seconds of submission.

---

## Assumptions

- The booking link for "Book a Call" is an external URL (Calendly or equivalent) — a
  placeholder URL will be used until the real link is provided.
- The WhatsApp number for the "Send Inquiry on WhatsApp" button is a placeholder — the
  real number will be substituted before launch.
- Arabic translations for all body copy are available from the company profile and website
  copy documents referenced in `docs/navara_frontend_spec.md`.
- Sherika font supports Arabic glyphs adequately; if not, a system Arabic font fallback
  will be applied.
- The third-party contact form handler (Formspree or EmailJS) will be chosen and
  configured during implementation — the form field structure remains identical regardless
  of which is selected.
- Case study and testimonial sections use styled placeholder cards; no real client content
  is required for the MVP.
- Analytics integration (Google Tag Manager / gtag) is out of scope for this phase — only
  a placeholder script tag in the HTML head is needed.
- No authentication, CMS, backend API, or database is required in this phase.
