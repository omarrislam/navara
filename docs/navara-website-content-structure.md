# Navara Website — Content & Structure Reference

> Covers all public-facing pages and the admin dashboard.
> UI/visual design details are intentionally excluded — this document captures routes, content hierarchy, copy, data models, and system behaviour only.

---

## Table of Contents

1. [Site Overview](#1-site-overview)
2. [Navigation & Global Elements](#2-navigation--global-elements)
3. [Public Pages](#3-public-pages)
   - 3.1 [Home](#31-home)
   - 3.2 [About](#32-about)
   - 3.3 [Services](#33-services)
   - 3.4 [Industries](#34-industries)
   - 3.5 [How We Work](#35-how-we-work)
   - 3.6 [Contact](#36-contact)
4. [Admin Dashboard](#4-admin-dashboard)
   - 4.1 [Overview](#41-overview)
   - 4.2 [Leads / Inquiries](#42-leads--inquiries)
   - 4.3 [Case Studies](#43-case-studies)
   - 4.4 [Testimonials](#44-testimonials)
   - 4.5 [Client Logos](#45-client-logos)
   - 4.6 [FAQ](#46-faq)
   - 4.7 [Site Config](#47-site-config)
   - 4.8 [Translations](#48-translations)
5. [Data Models](#5-data-models)
6. [Routing & URL Structure](#6-routing--url-structure)
7. [Internationalisation](#7-internationalisation)
8. [Global Configuration](#8-global-configuration)

---

## 1. Site Overview

**Brand:** Navara  
**Positioning:** Integrated growth marketing partner for ambitious brands in Egypt and KSA  
**Tagline:** integrated growth partner™  
**Markets served:** Egypt (Cairo, Alexandria) · Saudi Arabia (Riyadh, Jeddah)  
**Business model:** Structured monthly retainers; no public pricing; scope defined after discovery  

**Core value propositions:**
- Business-first approach (build around business need, not generic service lists)
- Integrated execution model (brand + growth in one operating model)
- Premium quality and client experience
- Controlled delivery (defined scope, clear process)
- Built specifically for Egypt & KSA markets

---

## 2. Navigation & Global Elements

### Navbar

Present on all public pages. Fixed position, transparent at top, becomes opaque on scroll.

**Links:**
| Label | Route |
|-------|-------|
| Services | `/services` |
| About | `/about` |
| Industries | `/industries` |
| How We Work | `/how-we-work` |
| FAQs | `/#faq` (anchor to Home FAQ section) |
| Contact | `/contact` |

**CTAs:** "Book a Call" (Cal.com popup embed) · Language toggle (EN / AR)

---

### Footer

Present on all public pages.

**Sections:**
- **Brand:** Logo · Tagline ("integrated growth partner™") · Description: "Structured marketing execution for ambitious brands in Egypt and KSA."
- **Services links:** Brand Presence Management · Performance Marketing · Integrated Growth Management · Creative & Content Execution · SEO & Organic Support
- **Company links:** About · Industries · How We Work · Contact
- **Connect:** WhatsApp chat link · LinkedIn · Instagram · Email (hello@navara.com)
- **Legal line:** © 2026 Navara. All rights reserved.
- **Disclaimer:** "Ad spend is separate from management fees unless otherwise agreed in writing."

---

### Sticky CTA

A persistent call-to-action element visible across all public pages that links to the WhatsApp inquiry URL.

---

### Language

- Two languages: English (LTR) and Arabic (RTL)
- Toggle in navbar
- `<html lang>` and `dir` attributes updated on switch
- All user-facing copy managed through i18next translation keys (en.json / ar.json)

---

## 3. Public Pages

### 3.1 Home

**Route:** `/`  
**SEO title:** Integrated Growth Marketing Partner in Egypt & KSA | Navara  
**SEO description:** Navara helps established brands in Egypt and KSA strengthen digital presence, customer acquisition, and long-term growth through structured execution and premium client experience.

---

**Section 1 — Hero**

Full-screen video hero.

- Eyebrow: "EGYPT & KSA"
- H1: "Structured Growth. / Premium Execution."
- Subheading: "One integrated partner for brand, content, and performance."
- Supporting line: "No disconnected activity. No guesswork."
- Body: "Navara helps established businesses strengthen brand presence, improve customer acquisition, and build long-term growth through strategy, creative execution, paid media support, and premium client experience."
- CTAs: "Book a Call" (Cal.com popup) · "Send Inquiry on WhatsApp"
- Scroll indicator chevron

---

**Section 2 — Trust Strip / Logos Marquee**

- Heading: "Trusted by ambitious businesses building stronger digital growth"
- Four trust chips: Egypt & KSA Focus · Integrated Growth Model · Premium Client Experience · Structured Monthly Delivery
- Scrolling marquee of client logos (sourced from LOGOS data)

---

**Section 3 — Who We Help**

- H2: "Built for brands that need more than random marketing activity"
- Body: "We work with established businesses that need a stronger digital presence, better acquisition systems, and a more organized marketing partner. Navara is designed for ambitious brands in Egypt and KSA that value execution quality, operating clarity, and long-term growth."
- Industry chips row: Medical · Ecommerce · Service Businesses · Established Multi-branch Brands · Real Estate · Automotive

---

**Section 4 — Services Snapshot**

- H2: "Services built around growth, not disconnected tasks"
- Subheading: "We connect strategy, creative execution, paid media, and performance management in one structured monthly operating model."
- CTA: "Explore Our Services" → `/services`
- Five service cards (slider on mobile):

| # | Title | Body |
|---|-------|------|
| 1 | Brand Presence Management | Build a stronger and more consistent digital presence through structured monthly content planning, creative execution, and account management. |
| 2 | Performance Marketing | Support lead generation and acquisition through campaign strategy, paid media execution (Meta & Google Ads), and ongoing optimization. |
| 3 | Integrated Growth Management | Combine brand, content, paid media, and performance support into one structured monthly operating model. |
| 4 | Creative & Content Execution | Graphic design, motion design, short-form video editing, and content planning aligned to real business priorities. |
| 5 | Reporting & Account Management | Clear monthly reporting, review cadence, and service coordination designed to protect both quality and accountability. |

---

**Section 5 — Why Navara**

- H2: "Why ambitious brands choose Navara"
- Five points:

| # | Title | Body |
|---|-------|------|
| 1 | Business-first approach | We build around business need, not random service lists. |
| 2 | Integrated execution model | We combine brand execution and growth execution in one structured model. |
| 3 | Premium quality focus | We prioritize premium service quality and a better client experience. |
| 4 | Controlled delivery | We protect delivery through defined scope, clear process, and controlled expansion. |
| 5 | Built for Egypt & KSA | We are designed for ambitious established brands in Egypt and KSA. |

---

**Section 6 — Stats Bar**

- Heading: "Built on results, not promises"
- Four stats:

| Stat | Label |
|------|-------|
| 50+ | Brands Served |
| 2 | Markets Covered |
| 5+ | Years Experience |
| 98% | Client Satisfaction |

Numbers animate up on scroll (CountUp component).

---

**Section 7 — Process Summary**

- H2: "A clearer process from discovery to execution"
- CTA: "See How We Work" → `/how-we-work`
- Five steps (abbreviated):

| # | Title | Body |
|---|-------|------|
| 01 | Discovery | Understand the business model, current digital maturity, goals, and operating needs. |
| 02 | Recommendation | Match the right structure to the right need: presence, acquisition, or integrated growth. |
| 03 | Planning | Build the monthly plan, scope, priorities, and approval flow. |
| 04 | Execution | Deliver content, campaigns, creative production, and account coordination through a structured monthly model. |
| 05 | Reporting & Optimization | Review results, align priorities, and improve the next cycle. |

---

**Section 8 — Case Studies**

- H2: "Execution designed to support quality and business outcomes"
- Intro: "Navara is built to help established brands improve visibility, acquisition, and delivery discipline through structured monthly execution."
- CTA: "View Selected Work"
- Displays up to 3 published case studies from CASE_STUDIES data; placeholder cards fill empty slots

---

**Section 9 — Testimonials**

- H2: "What clients value most about working with Navara"
- Displays up to 3 published testimonials (video or text) from TESTIMONIALS data; placeholder cards fill empty slots

---

**Section 10 — FAQ**

- H2: "Frequently Asked Questions"
- Seven accordion items:

| # | Question |
|---|----------|
| 1 | What kind of businesses does Navara work with? |
| 2 | Do you work on monthly retainers or one-off projects? |
| 3 | Do you show package names publicly on the website? |
| 4 | Is ad spend included in your management fee? |
| 5 | How do we get started? |
| 6 | What makes working with Navara different? |
| 7 | How do we know which service is right for our business? |

---

**Section 11 — CTA Banner**

- H2: "Let's build a clearer growth system for your brand"
- Body: "If your brand needs stronger visibility, better acquisition, and a more reliable monthly marketing partner, Navara is ready to help."
- CTAs: "Book a Call" · "Send Inquiry on WhatsApp"

---

### 3.2 About

**Route:** `/about`  
**SEO title:** About Navara | Integrated Growth Marketing Partner  
**SEO description:** Navara is an integrated growth marketing partner for ambitious brands in Egypt and KSA.

---

**Section 1 — Hero**

- H1: "About Navara"
- Body: "Navara is an integrated growth marketing partner for ambitious brands in Egypt and KSA, helping established businesses strengthen brand presence, customer acquisition, and long-term growth through structured execution and premium client experience."

---

**Section 2 — Our Story**

- H2: "Our Story"
- Body: "Navara was built for brands that need more than disconnected marketing activity. We combine strategy, creative production, paid media support, and organized delivery into one operating model designed to protect both quality and growth."

**Mission block:**
- H3: "Our Mission"
- Body: "To help established businesses grow through clearer strategy, stronger execution, and a premium client experience built on structure, quality, and accountability."

**Vision block:**
- H3: "Our Vision"
- Body: "To become a trusted integrated growth partner for ambitious brands in Egypt and KSA, known for premium execution, operational clarity, and long-term client relationships."

---

**Section 3 — Our Approach**

- H2: "Our Approach"
- Five pillars:

| # | Title | Body |
|---|-------|------|
| 1 | Real business need first | We build solutions around actual business challenges, not generic service packages. |
| 2 | Structured monthly delivery | Our operating model is built for consistency, quality, and execution clarity every month. |
| 3 | Clear approvals and reporting | Every deliverable has a defined approval flow and reporting cadence. |
| 4 | Controlled scope expansion | We grow the scope purposefully, protecting quality as we scale. |
| 5 | Long-term partnership mindset | We measure success over months and years, not single campaigns. |

---

**Section 4 — Markets We Serve**

- H2: "Markets We Serve"
- Two market cards:

| Market | Body |
|--------|------|
| Egypt | Supporting ambitious Egyptian brands with structured digital growth, creative execution, and performance marketing. |
| Saudi Arabia (KSA) | Helping KSA brands strengthen their digital presence, improve acquisition, and operate with a clearer monthly marketing model. |

---

**Section 5 — CTA Banner**

- H2: "Ready to build a stronger brand presence?"
- CTAs: "Book a Call" · "Send Inquiry on WhatsApp"

---

### 3.3 Services

**Route:** `/services`  
**SEO title:** Growth Marketing, Performance & Creative Services | Navara  
**SEO description:** Navara provides integrated marketing services for ambitious brands in Egypt and KSA — brand presence, performance marketing, creative production, and more.

---

**Section 1 — Hero**

- H1: "Services built for growth, clarity, and execution quality"
- Body: "Navara provides integrated marketing support for ambitious brands in Egypt and KSA. Our services are designed around real business need — stronger presence, better acquisition, and more structured growth execution."

---

**Section 2 — Core Services**

Alternating layout (text + icon), one block per service:

| # | Title | Body | Includes |
|---|-------|------|----------|
| 1 | Brand Presence Management | For businesses that need stronger consistency, better presentation, and organized monthly content execution. | Social media content planning · Graphic design & creative · Monthly account management · Brand consistency oversight |
| 2 | Performance Marketing | For businesses focused on leads, bookings, inquiries, and acquisition performance. | Meta Ads management · Google Ads management · Campaign strategy & optimization · Performance reporting |
| 3 | Integrated Growth Management | For businesses that need one partner managing brand presence, creative production, paid media, and strategic review together. | Everything in Brand Presence + Performance, plus strategic monthly review and integrated planning. |
| 4 | Creative & Content Execution | Visual content and creative assets that support commercial goals. | Graphic design · Motion design · Short-form video editing · Content planning & scheduling |
| 5 | SEO & Organic Support | SEO guidance, keyword direction, and search-oriented content support. | SEO audit & guidance · Keyword direction · Search-oriented content support · Visibility monitoring |
| 6 | Extended Support (Add-ons) | For businesses with additional or specialized needs. | Community management & messaging · Bilingual execution (Arabic/English) · Branch or additional brand support · Advanced reporting & dashboards · Additional creative production capacity |

---

**Section 3 — Service Philosophy**

- Note (italic): "We do not list fixed packages or public pricing. After understanding your business, goals, and current setup, we recommend the right structure and define a clear scope tailored to your needs."

---

**Section 4 — CTA Band**

- H2: "Need the right service mix for your business?"
- CTAs: "Book a Call" · "Send Inquiry on WhatsApp"

---

### 3.4 Industries

**Route:** `/industries`  
**SEO title:** Industries We Serve | Navara — Egypt & KSA  
**SEO description:** Navara works with established brands in healthcare, ecommerce, real estate, automotive, and more across Egypt and KSA.

---

**Section 1 — Hero**

- H1: "Built for ambitious brands in high-opportunity sectors"
- Body: "Navara focuses on established businesses in Egypt and KSA, especially brands that need stronger presence, better acquisition, and a more reliable monthly operating partner."

---

**Section 2 — Industry Cards Grid**

Seven cards (3-column grid on desktop):

| # | Industry | Body |
|---|----------|------|
| 1 | Healthcare | Support clinics, centers, and healthcare brands that need trust-building content, stronger visibility, and clearer lead generation. Hospitals, clinics, medical centers, and laboratories. |
| 2 | Ecommerce | Help growing stores and online brands improve acquisition, content execution, and coordinated growth activity. |
| 3 | Recurring Service Businesses | Support businesses built on recurring demand that need better visibility, local relevance, and more consistent lead flow. |
| 4 | Real Estate | Development, brokerage, and real estate investment — stronger digital presence and lead generation. |
| 5 | Automotive | Car dealerships, auto-related businesses, and spare parts — visibility and acquisition support. |
| 6 | Specialized Retail | Specialized stores and niche retail businesses that need structured content and campaign execution. |
| 7 | Multi-Branch Brands | Serve brands that need clearer coordination, approvals, and structured growth across branches or business units. Chains and organizations operating across multiple locations. |

---

**Section 3 — Market Focus**

- H2: "Our Market Focus"
- Two cards:

| Market | Body |
|--------|------|
| Egypt | Serving ambitious Egyptian brands across Cairo, Alexandria, and beyond. |
| Saudi Arabia (KSA) | Supporting KSA brands in Riyadh, Jeddah, and growing digital markets. |

---

**Section 4 — CTA Banner**

- H2: "Tell us about your brand"
- CTAs: "Book a Call" · "Send Inquiry on WhatsApp"

---

### 3.5 How We Work

**Route:** `/how-we-work`  
**SEO title:** How Navara Works | Structured Marketing Process  
**SEO description:** Navara's 5-step process: Discovery, Recommendation, Planning, Execution, and Optimization — built for clarity and quality.

---

**Section 1 — Hero**

Full-screen video hero.

- H1: "How Navara works"
- Body: "Our work is built around clarity, accountability, and a monthly operating rhythm that protects both quality and progress."

---

**Section 2 — 5-Step Process**

- H2: "Our 5-Step Process"

| Step | Title | Body |
|------|-------|------|
| 01 | Discovery | We understand the brand, commercial priorities, channels, current setup, and operating maturity before recommending the right scope. |
| 02 | Recommendation | We structure the work around the real need: stronger brand presence, better acquisition, or a more integrated growth model. |
| 03 | Planning | We build the monthly plan, define priorities, confirm workflows, and align on approvals and reporting. |
| 04 | Execution | We deliver content, campaigns, creative production, and account coordination through a controlled monthly process. |
| 05 | Review & Optimization | We review results, identify next priorities, and refine the next cycle with better clarity. |

---

**Section 3 — What This Means for Clients**

- H2: "What This Means for Clients"
- Three benefit blocks:

| Title | Body |
|-------|------|
| Clarity | You always know what is being done, when, and why. |
| Accountability | Every month has a plan, deliverables, and a review. |
| Quality Control | Defined scope and approval flows protect the output. |

- Closing statement: "A structured process protects execution quality, communication clarity, and delivery timelines."

---

**Section 4 — CTA Banner**

- H2: "Ready to start a structured growth partnership?"
- CTAs: "Book a Call" · "Send Inquiry on WhatsApp"

---

### 3.6 Contact

**Route:** `/contact`  
**SEO title:** Book a Call with Navara | Egypt & KSA  
**SEO description:** Book a call or send an inquiry to Navara — integrated growth marketing partner for ambitious brands in Egypt and KSA.

---

**Section 1 — Hero**

- H1: "Let's talk about your next stage of growth"
- Body: "Whether your priority is stronger brand presence, better acquisition, or a more integrated monthly marketing partner, Navara is ready to understand your business and recommend the right direction."

---

**Section 2 — Two-column layout: Info + Form**

**Left — Contact Info**

- H2: "Get in Touch"
- Body: "Whether you're ready to start your journey or just have questions, we're here to help guide you with clarity."
- Email 1: hello@navara.com
- Email 2: info@navara.com
- WhatsApp: "Chat with us on WhatsApp"
- Office locations: Cairo, Egypt · Riyadh, KSA
- Working hours: Mon–Fri: 9:00 AM – 6:00 PM
- Expectation-setting note: "We review each inquiry based on business need, scope clarity, and fit with our operating model."

**Right — Inquiry Form**

- Title: "Tell us about your business"

| Field | Type | Required | Options / Notes |
|-------|------|----------|-----------------|
| Full Name | Text | Yes | — |
| Business / Company | Text | Yes | — |
| Market | Select | Yes | Egypt · Saudi Arabia (KSA) · Both · Other |
| Industry | Select | No | Healthcare · Ecommerce · Service Business · Real Estate · Automotive · Retail · Multi-Branch · Other |
| Primary Goal | Select | No | Stronger digital presence · Better lead generation · Integrated growth management · Creative execution · Not sure yet |
| Services of Interest | Multi-select | No | Brand Presence · Performance Marketing · Integrated Growth · Creative Production · SEO · Other |
| Monthly Budget Range | Select | No | Under $1,000 · $1,000–$3,000 · $3,000–$6,000 · $6,000+ · Prefer not to say |
| WhatsApp Number | Tel | Yes | Placeholder: +20 1XX XXX XXXX |
| Email Address | Email | No | — |
| Brief Note | Textarea | No | "Tell us about your business and goals..." |

- Submit button: "Send Message" / "Sending..." (loading state)
- Success message: "Thank you! We'll review your inquiry and be in touch shortly."
- Error message: "Something went wrong. Please try again or reach us via WhatsApp."

**Validation rules:**
- Full name required
- Business name required
- Market required
- WhatsApp required
- Email must be valid format if provided

---

## 4. Admin Dashboard

**Base route:** `/dashboard/*`  
**Access:** Direct URL — no authentication implemented yet (mock data only)  
**Layout:** Fixed sidebar (navara-blue) + scrollable main area  
**Sidebar navigation groups:**

| Group | Items |
|-------|-------|
| Main | Overview · Leads / Inquiries |
| Website Content | Case Studies · Testimonials · Client Logos · FAQ |
| Settings | Site Config · Translations |

Sidebar footer: "Back to Website" link · Admin user display  
Top bar: Hamburger (mobile) · Breadcrumb · Notification bell · User avatar

---

### 4.1 Overview

**Route:** `/dashboard`

Summary dashboard with:

- **4 stat cards:** New Leads (with total count sub-label) · Case Studies (with draft count) · Testimonials (with draft count) · FAQ Items (enabled count)
- **Recent Inquiries table:** Last 5 leads sorted by submission date — columns: Name · Company · Market · Goal · Received · Status
- **Quick action links:** Add Case Study · Add Testimonial · Edit FAQ · Upload Logos · Site Config · Translations

---

### 4.2 Leads / Inquiries

**Route:** `/dashboard/leads`

**List view:**
- Search bar (filters by name, company, market)
- Status filter tabs: All · New · Reviewed · Contacted
- Table columns: Name · Company · Market · Industry · Goal · Budget · Received · Status
- Row click opens detail view (in-page, no new route)

**Lead detail view (in-page):**
- Back button
- Lead name + status badge
- Company · Market · Submission time
- Fields displayed: Full Name · Company · WhatsApp · Email · Market · Industry · Goal · Budget Range · Services
- Brief Note (full text)
- Actions: Mark as Reviewed · Mark as Contacted · Archive (delete from list)

**Lead statuses:**
| Status | Colour |
|--------|--------|
| New | Green |
| Reviewed | Indigo |
| Contacted | Slate |

**Lead data fields:** id · name · company · market · industry · goal · services (array) · budget · phone · email · note · status · submittedAt

---

### 4.3 Case Studies

**Route:** `/dashboard/case-studies`

Manages case studies displayed in the Home page proof section and any dedicated work page.

**Data fields per case study:** id · client · title · industry · market · services (array) · challenge · outcome · coverImage · accentColor · slug · status (published / draft) · order · updatedAt

**Capabilities:** View list · Add new · Edit existing · Toggle published/draft · Reorder · Delete

---

### 4.4 Testimonials

**Route:** `/dashboard/testimonials`

Manages client testimonials displayed on the Home page.

**Data fields per testimonial:** id · quote · author · title · company · industry · rating (1–5) · photo (URL/base64) · videoUrl · thumbnailUrl · status (published / draft) · order

**Capabilities:** View list · Add new · Edit existing · Upload photo or video thumbnail · Toggle published/draft · Reorder · Delete

---

### 4.5 Client Logos

**Route:** `/dashboard/logos`

Manages the logos marquee strip displayed on the Home page trust section.

**Data fields per logo:** id · name · type (client / partner) · image (URL/base64) · url (optional link) · order

**Capabilities:** Upload logo images · Set type (client or partner badge) · Set display order · Delete

---

### 4.6 FAQ

**Route:** `/dashboard/faq`

Manages FAQ items displayed on the Home page FAQ section.

**Data fields per FAQ item:** id · question_en · answer_en · question_ar · answer_ar · enabled (boolean) · order

**Capabilities:** Add new · Edit questions and answers in both languages · Toggle enabled/disabled · Reorder · Delete

---

### 4.7 Site Config

**Route:** `/dashboard/site-config`

Manages live operational settings that propagate to the public site.

**Field groups:**

| Group | Fields |
|-------|--------|
| Contact & Links | WhatsApp Number · LinkedIn URL · Instagram URL · Contact Email |
| Booking | Cal.com link (event path) |
| Office Info | Egypt office address · KSA office address · Working hours |
| SEO Defaults | Meta title · Meta description |

Changes are saved via a "Save Changes" button; success state shown with a checkmark.

---

### 4.8 Translations

**Route:** `/dashboard/translations`

Manages EN and AR content strings for all public pages.

**Scope:** All user-facing copy for every page section — headings, body text, button labels, form labels, validation messages, placeholder text, SEO titles and descriptions.

**Structure:** Key-value pairs organised by page namespace (home, about, services, industries, howWeWork, contact, common, nav, footer).

**Capabilities:** Edit EN string · Edit AR string side by side · Save per-key or bulk save

---

## 5. Data Models

### Lead

```
id            integer
name          string        — full name
company       string
market        enum          — Egypt | KSA
industry      string
goal          string
services      string[]
budget        string
phone         string        — WhatsApp number
email         string
note          string        — free-text brief note
status        enum          — new | reviewed | contacted
submittedAt   ISO 8601
```

### Case Study

```
id            integer
client        string
title         string
industry      string
market        string
services      string[]
challenge     string
outcome       string
coverImage    string | null — URL or base64
accentColor   hex string
slug          string
status        enum          — published | draft
order         integer
updatedAt     YYYY-MM-DD
```

### Testimonial

```
id            integer
quote         string
author        string
title         string        — job title
company       string
industry      string
rating        integer       — 1–5
photo         string | null
videoUrl      string | null
thumbnailUrl  string | null
status        enum          — published | draft
order         integer
```

### Logo

```
id            integer
name          string
type          enum          — client | partner
image         string | null — URL or base64
url           string        — optional external link
order         integer
```

### FAQ Item

```
id            integer
question_en   string
answer_en     string
question_ar   string
answer_ar     string
enabled       boolean
order         integer
```

### Site Config

```
whatsapp       string       — E.164 format
calLink        string       — Cal.com event path (username/event-slug)
linkedinUrl    string
instagramUrl   string
officeEgypt    string
officeKSA      string
workingHours   string
emailContact   string
metaTitle      string
metaDescription string
```

---

## 6. Routing & URL Structure

### Public site

| URL | Page |
|-----|------|
| `/` | Home |
| `/about` | About |
| `/services` | Services |
| `/industries` | Industries |
| `/how-we-work` | How We Work |
| `/contact` | Contact |

### Admin dashboard

| URL | Dashboard section |
|-----|------------------|
| `/dashboard` | Overview |
| `/dashboard/leads` | Leads / Inquiries |
| `/dashboard/case-studies` | Case Studies |
| `/dashboard/testimonials` | Testimonials |
| `/dashboard/logos` | Client Logos |
| `/dashboard/faq` | FAQ |
| `/dashboard/site-config` | Site Config |
| `/dashboard/translations` | Translations |

### Routing behaviour

- Client-side routing via React Router v7
- `AnimatePresence` provides page transition animations (fade + slide)
- Lazy loading on all page components (code splitting per route)
- Dashboard runs on its own layout (no public Navbar/Footer)
- Scroll restored to top on every route change

---

## 7. Internationalisation

- **Supported languages:** English (`en`) · Arabic (`ar`)
- **Default language:** English
- **RTL support:** Arabic triggers `dir="rtl"` on `<html>`; all layout uses CSS logical properties (`ps-`, `ms-`, `border-s-`, etc.) for automatic RTL mirroring
- **Translation namespaces:** `common` · `nav` · `footer` · `home` · `about` · `services` · `industries` · `howWeWork` · `contact` · `industries_chips`
- **Coverage:** All user-facing strings — headings, body copy, button labels, form fields & options, validation messages, SEO meta tags
- **Dashboard:** English only (LTR forced regardless of public site language)

---

## 8. Global Configuration

### External links (sourced from `src/config/links.js`)

| Key | Description | Source |
|-----|-------------|--------|
| `CAL_LINK` | Cal.com event path for "Book a Call" popup | `VITE_CAL_LINK` env var or `omarelsady/discovery-call` |
| `WHATSAPP_URL` | Base WhatsApp URL | `VITE_WHATSAPP_URL` env var |
| `WHATSAPP_FULL_URL` | WhatsApp URL with pre-filled message | Composed from above |

### Pre-filled WhatsApp message

> "Hello! I'd like to learn more about Navara's services."

### Cal.com embed

Configured once on mount for the entire public site:
- Theme: light
- Brand colour: `#001192` (navara-blue)
- Layout: month view
- Event details visible

### Canonical URLs

Each page declares a `<link rel="canonical">` pointing to `https://navara.com/{path}`.

### Open Graph

Each page declares `og:title` and `og:description` matching the page SEO title and description.
