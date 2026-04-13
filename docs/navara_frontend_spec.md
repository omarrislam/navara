# Navara Website — Frontend Specification
**Version:** 1.0
**Date:** 2026-04-13
**Stack:** React.js (multi-page, React Router v6)
**Scope:** Frontend only — no backend. Contact form uses a third-party handler (TBD: Formspree or EmailJS).

---

## 1. Project Overview

**Company:** Navara
**Tagline:** integrated growth partner™
**Hero line:** Structured marketing execution for ambitious brands in Egypt and KSA.
**Markets:** Egypt & Saudi Arabia
**Positioning:** Premium integrated growth marketing partner for established, ambitious brands. Not a freelancer. Not an agency offering disconnected tasks. A structured monthly partner.
**Primary CTAs across all pages:** Book a Call · Send Inquiry on WhatsApp
**No public pricing or package names** — ever.

---

## 2. Tech Stack & Tooling

| Concern | Choice |
|---|---|
| Framework | React.js (Vite) |
| Routing | React Router v6 |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Form handling | React Hook Form + Formspree (or EmailJS) |
| Language toggle | i18next + react-i18next |
| SEO | React Helmet Async |
| Font loading | @font-face (local .otf/.ttf from `/navara_assets/Fonts/`) |
| Linting | ESLint + Prettier |

> **Note on fonts:** Glancyr and Sherika are available as local font files in `/navara_assets/Fonts/`. Convert to `.woff2` for production. Fallback: `sans-serif`.

---

## 3. Design System

### 3.1 Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--navara-blue` | `#001192` | Primary brand, hero bg, nav bg, headings |
| `--navara-orange` | `#FB6107` | All CTAs, accent highlights, stat numbers |
| `--navara-turquoise` | `#06AED5` | Links, card borders, hover states, icon accents |
| `--navara-white` | `#FFFFFF` | Text on dark bg, card backgrounds |
| `--navara-dark` | `#0C0F0A` | Body text on light bg |
| `--navara-light` | `#F9FAFB` | Alternate section backgrounds |
| `--navara-gradient` | `linear-gradient(135deg, #001192, #06AED5)` | CTA sections, contact hero |
| `--navara-gradient-warm` | `linear-gradient(135deg, #FB6107, #001192)` | Accent use only |

### 3.2 Typography

**Heading font:** Glancyr (`font-family: 'Glancyr', sans-serif`)
**Body font:** Sherika (`font-family: 'Sherika', sans-serif`)

| Element | Font | Weight | Size (clamp) |
|---|---|---|---|
| H1 (hero) | Glancyr | 700 | `clamp(2.5rem, 6vw, 4rem)` |
| H2 (section) | Glancyr | 600 | `clamp(2rem, 5vw, 3rem)` |
| H3 (card) | Glancyr | 600 | `clamp(1.2rem, 3vw, 1.8rem)` |
| Body | Sherika | 400 | `1rem` / `1.1rem` |
| Caption / Eyebrow | Sherika | 500 | `0.875rem`, uppercase, letter-spacing |
| Button | Glancyr | 600 | `1rem` / `1.1rem` |

### 3.3 Spacing Scale

Use Tailwind defaults. Key spacings:
- Section vertical padding: `py-24` (6rem)
- Container max-width: `1200px` with `px-6` / `px-8`
- Card padding: `p-8` to `p-10`
- Gap between grid items: `gap-8` to `gap-10`

### 3.4 Border Radius & Shadows

- Cards: `rounded-xl` (12px)
- Buttons: `rounded-md` (6px)
- Inputs: `rounded-md` (6px)
- Card shadow: `shadow-sm` default, `shadow-xl` on hover
- Turquoise top border on cards: `border-t-4 border-navara-turquoise`

### 3.5 Buttons

**Primary (Orange CTA):**
```
bg-navara-orange text-white px-8 py-4 rounded-md font-glancyr font-semibold
hover: bg-[#E55506] translate-y-[-2px] shadow-lg shadow-orange-500/30
transition: all 0.3s ease
```

**Secondary (Outline on dark bg):**
```
border-2 border-white text-white px-8 py-4 rounded-md font-glancyr font-semibold
hover: bg-white text-navara-blue
transition: all 0.3s ease
```

**WhatsApp CTA:**
```
bg-[#25D366] text-white px-8 py-4 rounded-md font-semibold flex items-center gap-2
hover: bg-[#1ebe57] translate-y-[-2px]
```

---

## 4. Animation System

Reference site: [https://www.digitalgravity.ae/](https://www.digitalgravity.ae/) — implement at **50–60% intensity**.

### 4.1 Global Principles

- All scroll-triggered animations use **Framer Motion** `whileInView` with `viewport: { once: true, amount: 0.2 }`.
- Default entrance: `opacity: 0, y: 30` → `opacity: 1, y: 0`, duration `0.6s`, ease `easeOut`.
- Stagger children in grids: `staggerChildren: 0.15s`.
- No heavy parallax. No full-page scroll hijacking.
- Respect `prefers-reduced-motion`: wrap all motion in a conditional.

### 4.2 Animation Inventory

| Element | Animation |
|---|---|
| Hero H1 | Fade up + slight scale from 0.95, delay 0.2s |
| Hero subtext | Fade up, delay 0.4s |
| Hero CTA buttons | Fade up, delay 0.6s |
| Hero wave pattern | Slow drift/pulse (CSS `@keyframes`, opacity 0.08–0.15) |
| Section headings | Fade up on scroll |
| Service cards | Staggered fade up from below |
| Industry chips | Staggered fade in from left |
| Process steps | Sequential fade + slide right, number counter |
| Stat numbers | Count-up animation on enter viewport |
| FAQ items | Smooth accordion expand/collapse (Framer layout animation) |
| Nav items | Fade in on load, underline slide on hover |
| CTA section | Gradient background subtle shift (CSS animation) |
| Page transitions | Fade in/out via Framer AnimatePresence |
| Card hover | `translateY(-8px)` + shadow deepens, 0.3s |
| Button hover | `translateY(-2px)` + shadow glow |

### 4.3 Page Transitions

Wrap `<Routes>` with Framer Motion `<AnimatePresence>`. Each page wraps content in:
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -10 }}
  transition={{ duration: 0.4 }}
>
```

---

## 5. Site Architecture & Routing

```
/                   → Home
/about              → About
/services           → Services
/industries         → Industries
/how-we-work        → How We Work
/contact            → Contact
```

**Navigation links (exact order):**
Services · About · Industries · How We Work · FAQs (anchor on Home) · Contact

**Language toggle:** EN | AR — switches via i18next, swaps `dir="rtl"` on `<html>` for Arabic.

---

## 6. Global Components

### 6.1 Navbar

- **Background:** `#001192` (always — no transparent variant)
- **Sticky:** `position: sticky; top: 0; z-index: 1000`
- **Logo:** `navara-logo-white-200w.png`, height 44px
- **Links:** White, Sherika Medium, hover color `#06AED5` with underline slide animation
- **CTA button in nav:** "Book a Call" — Orange primary button (compact: `px-5 py-2`)
- **Language toggle:** `EN | AR` text switch, top-right of nav
- **Mobile:** Hamburger menu, full-screen overlay with staggered link entrance
- **Active route:** Turquoise underline indicator

### 6.2 Footer

- **Background:** `#0C0F0A`
- **4-column grid** (collapses to 2 on tablet, 1 on mobile):
  - Col 1: Logo + tagline "integrated growth partner™" + short description
  - Col 2: Services links
  - Col 3: Company links (About, Industries, How We Work, Contact)
  - Col 4: Connect — WhatsApp link (prominent), LinkedIn, Instagram, email
- **Bottom bar:** `© 2026 Navara. All rights reserved.` + micro-note: "Ad spend is separate from management fees unless otherwise agreed in writing."
- **Footer links:** Pale gray, hover turquoise

### 6.3 CTA Banner (reusable)

Used at the bottom of every page except Contact:
- Full-width, gradient `#001192 → #06AED5`
- H2 (varies per page, see page specs below)
- Supporting copy
- Two buttons: Orange "Book a Call" + WhatsApp button
- Framer entrance animation

### 6.4 Section Wrapper (reusable)

Standard `<Section>` component with:
- `id` prop for anchor links
- `variant`: `light` (`#F9FAFB`) | `white` | `blue` (`#001192`) | `gradient`
- `py-24` default
- Max-width container auto-applied

---

## 7. Pages — Detailed Specification

---

### 7.1 Home Page (`/`)

**SEO:**
Title: `Integrated Growth Marketing Partner in Egypt & KSA | Navara`
Description: `Navara helps established brands in Egypt and KSA strengthen digital presence, customer acquisition, and long-term growth through structured execution and premium client experience.`

---

#### Section 1 — Hero

- **Background:** `#001192` with `wave_pattern_01.png` overlay (`background-blend-mode: soft-light`, opacity ~15%)
- **Layout:** Full viewport height (`min-h-screen`), centered content

**Content:**
```
Eyebrow (small caps):  Integrated Growth Marketing for Ambitious Brands
H1:                    Structured marketing execution for ambitious brands in Egypt and KSA.
Supporting copy:       Navara helps established businesses strengthen brand presence, improve
                       customer acquisition, and build long-term growth through strategy, creative
                       execution, paid media support, and premium client experience.
Primary CTA:           Book a Call [Orange]
Secondary CTA:         Send Inquiry on WhatsApp [WhatsApp green]
Support line:          Built for established brands that want clarity, quality, and measurable
                       progress — not disconnected marketing activity.
```

**Animation:** H1 fade-up (delay 0.2s), subtext (delay 0.4s), CTAs (delay 0.6s), wave pattern slow drift.

---

#### Section 2 — Trust / Credibility Strip

- **Background:** White, `py-12`
- **Layout:** Centered text + horizontal row of proof chips

**Content:**
```
Heading (small):  Trusted by ambitious businesses building stronger digital growth
Proof chips:      Egypt & KSA Focus  ·  Integrated Growth Model  ·  Premium Client Experience  ·  Structured Monthly Delivery
```

- Chip style: Turquoise border, white bg, Sherika Medium
- **Below chips:** Placeholder row for client logos (empty state: light gray placeholder boxes with label "Client logos — coming soon")
- **Below logos:** Partnerships strip — placeholder for "Google Ads Partner", "Meta Business Partner", "Snapchat Partner" badges (use placeholder boxes for now)

---

#### Section 3 — Who We Help

- **Background:** `#F9FAFB`

**Content:**
```
H2:    Built for brands that need more than random marketing activity
Body:  We work with established businesses that need a stronger digital presence, better acquisition
       systems, and a more organized marketing partner. Navara is designed for ambitious brands in
       Egypt and KSA that value execution quality, operating clarity, and long-term growth.
```

**Industry chips (clickable, link to /industries):**
Medical · Ecommerce · Service Businesses · Established Multi-branch Brands · Real Estate · Automotive

- Chip style: On hover → fill with `#001192`, white text
- Framer stagger entrance left-to-right

---

#### Section 4 — Services Snapshot

- **Background:** White

**Content:**
```
H2:         Services built around growth, not disconnected tasks
Subheading: We connect strategy, creative execution, paid media, and performance management
            in one structured monthly operating model.
```

**5 service cards (grid: 3 top, 2 bottom — or 2-3-2 layout):**

| # | Title | Body |
|---|---|---|
| 1 | Brand Presence Management | Build a stronger and more consistent digital presence through structured monthly content planning, creative execution, and account management. |
| 2 | Performance Marketing | Support lead generation and acquisition through campaign strategy, paid media execution (Meta & Google Ads), and ongoing optimization. |
| 3 | Integrated Growth Management | Combine brand, content, paid media, and performance support into one structured monthly operating model. |
| 4 | Creative & Content Execution | Graphic design, motion design, short-form video editing, and content planning aligned to real business priorities. |
| 5 | Reporting & Account Management | Clear monthly reporting, review cadence, and service coordination designed to protect both quality and accountability. |

**Card anatomy:**
- White bg, `border-t-4 border-navara-turquoise`, `rounded-xl`, `shadow-sm`
- Icon (Lucide): relevant per service (BarChart2, Target, Layers, Palette, FileText)
- H3 in `#001192`, body in `#555`
- Hover: lift `translateY(-8px)` + `shadow-xl`

**Section CTA:** "Explore Our Services" — outline button linking to `/services`

---

#### Section 5 — Why Navara

- **Background:** `#001192`, white text

**Content:**
```
H2:  Why ambitious brands choose Navara
```

**5 points (vertical list with animated reveal):**
1. We build around business need, not random service lists.
2. We combine brand execution and growth execution in one structured model.
3. We prioritize premium service quality and a better client experience.
4. We protect delivery through defined scope, clear process, and controlled expansion.
5. We are designed for ambitious established brands in Egypt and KSA.

- Each point: Large orange number + Glancyr heading + Sherika body
- Framer: sequential fade-in from left, stagger 0.2s

---

#### Section 6 — How We Work (Summary)

- **Background:** `#F9FAFB`

**Content:**
```
H2:  A clearer process from discovery to execution
```

**5 steps (horizontal scrollable on mobile, 5-col grid on desktop):**

| Step | Title | Body |
|---|---|---|
| 01 | Discovery | Understand the business model, current digital maturity, goals, and operating needs. |
| 02 | Recommendation | Match the right structure to the right need: presence, acquisition, or integrated growth. |
| 03 | Planning | Build the monthly plan, scope, priorities, and approval flow. |
| 04 | Execution | Deliver content, campaigns, creative production, and account coordination through a structured monthly model. |
| 05 | Reporting & Optimization | Review results, align priorities, and improve the next cycle. |

- Step design: Large step number in `#FB6107`, line connector between steps (hidden on mobile)
- CTA: "See How We Work" → `/how-we-work`

---

#### Section 7 — Proof / Case Studies Block

- **Background:** White

**Content:**
```
H2:     Execution designed to support quality and business outcomes
Intro:  Navara is built to help established brands improve visibility, acquisition, and delivery
        discipline through structured monthly execution.
```

- **3 placeholder cards** (case study format): `[Client Name] · [Industry] · [Challenge] · [Outcome]`
- Empty state styling: soft gray bg, dashed border, centered "Case study coming soon" label
- CTA: "View Selected Work" (disabled / grayed state — no portfolio page yet)

---

#### Section 8 — Testimonials

- **Background:** `#F9FAFB`

**Content:**
```
H2:  What clients value most about working with Navara
```

- 3 placeholder quote cards (carousel/slider on mobile, grid on desktop)
- Placeholder format: Large quotation mark, lorem quote text, name + title + company
- Star rating row (5 stars in orange)
- Empty state: Styled placeholder cards with "Client testimonial coming soon" label

---

#### Section 9 — FAQ

- **Background:** White
- Accordion component (Framer Motion layout animation for smooth expand)

**7 FAQ items:**

| Q | A |
|---|---|
| What kind of businesses does Navara work with? | Navara works with established businesses in Egypt and KSA that need stronger digital presence, better acquisition systems, and a more structured marketing partner. |
| Do you work on monthly retainers or one-off projects? | Our preferred model is structured monthly retainers because they create better planning, accountability, and execution quality. Selected add-ons or launch work can be handled separately where relevant. |
| Do you show package names publicly on the website? | No. We present services publicly by business need and recommend the right structure after discovery. |
| Is ad spend included in your management fee? | Ad spend is separate from management fees unless otherwise agreed in writing. |
| How do we get started? | The fastest starting point is a short intro call or a WhatsApp inquiry so we can understand your goals, current setup, and the best-fit scope. |
| What makes working with Navara different? | We operate through a structured partnership model that combines strategy, execution, and follow-through, with a strong focus on service quality, operational clarity, and a premium client experience. |
| How do we know which service is right for our business? | We begin by understanding the nature of your business, your goals, and your current situation, then determine whether the right fit is digital presence development, growth and acquisition support, or integrated growth management. |

---

#### Section 10 — Final CTA

- CTA Banner component (see §6.3)
```
H2:            Let's build a clearer growth system for your brand
Supporting:    If your brand needs stronger visibility, better acquisition, and a more reliable
               monthly marketing partner, Navara is ready to help.
Primary CTA:   Book a Call
Secondary CTA: Send Inquiry on WhatsApp
```

---

### 7.2 About Page (`/about`)

**SEO:**
Title: `About Navara | Integrated Growth Marketing Partner`
Description: `Navara is an integrated growth marketing partner for ambitious brands in Egypt and KSA.`

---

#### Section 1 — Page Hero

- Full-width gradient bg (`#001192 → #06AED5`)
- Centered, `py-32`
```
H1:    About Navara
Body:  Navara is an integrated growth marketing partner for ambitious brands in Egypt and KSA,
       helping established businesses strengthen brand presence, customer acquisition, and long-term
       growth through structured execution and premium client experience.
```

---

#### Section 2 — Our Story

- **Layout:** 2-column (text left, visual right — use wave pattern image or brand preview image)
- **Background:** White
```
H2:    Our Story
Body:  Navara was built for brands that need more than disconnected marketing activity. We combine
       strategy, creative production, paid media support, and organized delivery into one operating
       model designed to protect both quality and growth.
```

---

#### Section 3 — Mission & Vision (2-column cards)

- **Background:** `#F9FAFB`
- Two large cards side by side:

**Mission card:**
Icon: Target (Lucide), `#FB6107`
H3: Our Mission
Body: To help established businesses grow through clearer strategy, stronger execution, and a premium client experience built on structure, quality, and accountability.

**Vision card:**
Icon: Eye (Lucide), `#06AED5`
H3: Our Vision
Body: To become a trusted integrated growth partner for ambitious brands in Egypt and KSA, known for premium execution, operational clarity, and long-term client relationships.

---

#### Section 4 — Why Navara (5 points)

- Same component as Home §5
- **Background:** `#001192`

---

#### Section 5 — Our Approach

- **Background:** White
```
H2:  Our Approach
```

**5 approach pillars (icon + title + body):**
1. Real business need first — We build solutions around actual business challenges, not generic service packages.
2. Structured monthly delivery — Our operating model is built for consistency, quality, and execution clarity every month.
3. Clear approvals and reporting — Every deliverable has a defined approval flow and reporting cadence.
4. Controlled scope expansion — We grow the scope purposefully, protecting quality as we scale.
5. Long-term partnership mindset — We measure success over months and years, not single campaigns.

---

#### Section 6 — Markets We Serve

- **Background:** `#F9FAFB`
- 2 large cards: **Egypt** + **Saudi Arabia (KSA)**
- Each card: Country, flag icon, brief 1–2 sentence positioning statement
- Map illustration or subtle country outline (SVG placeholder)

---

#### Section 7 — CTA Banner

```
H2:            Ready to build a stronger brand presence?
Primary CTA:   Book a Call
Secondary CTA: Send Inquiry on WhatsApp
```

---

### 7.3 Services Page (`/services`)

**SEO:**
Title: `Growth Marketing, Performance & Creative Services | Navara`
Description: `Navara provides integrated marketing services for ambitious brands in Egypt and KSA — brand presence, performance marketing, creative production, and more.`

---

#### Section 1 — Page Hero

- **Background:** Gradient `#001192 → #06AED5`
```
H1:    Services built for growth, clarity, and execution quality
Body:  Navara provides integrated marketing support for ambitious brands in Egypt and KSA. Our
       services are designed around real business need — stronger presence, better acquisition,
       and more structured growth execution.
```

---

#### Section 2 — Core Services (detailed)

- **Background:** White
- One service block per service — alternating layout (text left/right) with icon or illustration placeholder

**Service 1: Brand Presence Management**
For businesses that need stronger consistency, better presentation, and organized monthly content execution.
Includes: Social media content planning · Graphic design & creative · Monthly account management · Brand consistency oversight

**Service 2: Performance Marketing**
For businesses focused on leads, bookings, inquiries, and acquisition performance.
Includes: Meta Ads management · Google Ads management · Campaign strategy & optimization · Performance reporting

**Service 3: Integrated Growth Management**
For businesses that need one partner managing brand presence, creative production, paid media, and strategic review together.
Includes: Everything in Brand Presence + Performance, plus strategic monthly review and integrated planning.

**Service 4: Creative & Content Execution**
Visual content and creative assets that support commercial goals.
Includes: Graphic design · Motion design · Short-form video editing · Content planning & scheduling

**Service 5: SEO & Organic Support**
SEO guidance, keyword direction, and search-oriented content support.
Includes: SEO audit & guidance · Keyword direction · Search-oriented content support · Visibility monitoring

**Service 6: Extended Support (add-ons)**
For businesses with additional or specialized needs.
Includes: Community management & messaging · Bilingual execution (Arabic/English) · Branch or additional brand support · Advanced reporting & dashboards · Additional creative production capacity

---

#### Section 3 — Service Philosophy Note

- **Background:** `#F9FAFB`
- Single centered block (no box/card — just text on bg)
```
Note:  We do not list fixed packages or public pricing. After understanding your business,
       goals, and current setup, we recommend the right structure and define a clear scope
       tailored to your needs.
```

---

#### Section 4 — CTA Band

- Full-width orange bg or gradient
```
H2:            Need the right service mix for your business?
Primary CTA:   Book a Call
Secondary CTA: Send Inquiry on WhatsApp
```

---

### 7.4 Industries Page (`/industries`)

**SEO:**
Title: `Industries We Serve | Navara — Egypt & KSA`
Description: `Navara works with established brands in healthcare, ecommerce, real estate, automotive, and more across Egypt and KSA.`

---

#### Section 1 — Page Hero

- **Background:** Gradient `#001192 → #06AED5`
```
H1:    Built for ambitious brands in high-opportunity sectors
Body:  Navara focuses on established businesses in Egypt and KSA, especially brands that need
       stronger presence, better acquisition, and a more reliable monthly operating partner.
```

---

#### Section 2 — Industry Cards Grid

- **Background:** White
- **Layout:** 3-column grid (2 on tablet, 1 on mobile), 7 cards total

| Industry | Icon (Lucide) | Description |
|---|---|---|
| Healthcare | Heart | Support clinics, centers, and healthcare brands that need trust-building content, stronger visibility, and clearer lead generation. Hospitals, clinics, medical centers, and laboratories. |
| Ecommerce | ShoppingCart | Help growing stores and online brands improve acquisition, content execution, and coordinated growth activity. |
| Recurring Service Businesses | RefreshCw | Support businesses built on recurring demand that need better visibility, local relevance, and more consistent lead flow. |
| Real Estate | Building2 | Development, brokerage, and real estate investment — stronger digital presence and lead generation. |
| Automotive | Car | Car dealerships, auto-related businesses, and spare parts — visibility and acquisition support. |
| Specialized Retail | Store | Specialized stores and niche retail businesses that need structured content and campaign execution. |
| Multi-Branch Brands | GitBranch | Serve brands that need clearer coordination, approvals, and structured growth across branches or business units. Chains and organizations operating across multiple locations. |

- Card anatomy: Icon in `#06AED5`, H3 in `#001192`, body text, turquoise top border
- Hover: orange icon, card lifts

---

#### Section 3 — Market Focus

- **Background:** `#F9FAFB`
- 2-column: Egypt · KSA — brief note on why these two markets

---

#### Section 4 — CTA Banner

```
H2:            Tell us about your brand
Primary CTA:   Book a Call
Secondary CTA: Send Inquiry on WhatsApp
```

---

### 7.5 How We Work Page (`/how-we-work`)

**SEO:**
Title: `How Navara Works | Structured Marketing Process`
Description: `Navara's 5-step process: Discovery, Recommendation, Planning, Execution, and Optimization — built for clarity and quality.`

---

#### Section 1 — Page Hero

- **Background:** `#001192` with wave pattern
```
H1:    How Navara works
Body:  Our work is built around clarity, accountability, and a monthly operating rhythm that
       protects both quality and progress.
```

---

#### Section 2 — The 5-Step Process

- **Background:** White
- **Layout:** Vertical timeline on desktop (left line, alternating content left/right)
- On mobile: Vertical card stack

| Step | Title | Body |
|---|---|---|
| 01 | Discovery | We understand the brand, commercial priorities, channels, current setup, and operating maturity before recommending the right scope. |
| 02 | Recommendation | We structure the work around the real need: stronger brand presence, better acquisition, or a more integrated growth model. |
| 03 | Planning | We build the monthly plan, define priorities, confirm workflows, and align on approvals and reporting. |
| 04 | Execution | We deliver content, campaigns, creative production, and account coordination through a controlled monthly process. |
| 05 | Review & Optimization | We review results, identify next priorities, and refine the next cycle with better clarity. |

- Step design: Large step number in `#FB6107`, timeline connector line in `#06AED5`
- Framer: each step animates in sequentially on scroll

---

#### Section 3 — What This Means for Clients

- **Background:** `#F9FAFB`
- 3-column benefit grid:
  1. **Clarity** — You always know what is being done, when, and why.
  2. **Accountability** — Every month has a plan, deliverables, and a review.
  3. **Quality Control** — Defined scope and approval flows protect the output.

---

#### Section 4 — Closing Note

- **Background:** `#001192`, white text, centered
```
Closing:  A structured process protects execution quality, communication clarity, and delivery timelines.
```

---

#### Section 5 — CTA Banner

```
H2:            Ready to start a structured growth partnership?
Primary CTA:   Book a Call
Secondary CTA: Send Inquiry on WhatsApp
```

---

### 7.6 Contact Page (`/contact`)

**SEO:**
Title: `Book a Call with Navara | Egypt & KSA`
Description: `Book a call or send an inquiry to Navara — integrated growth marketing partner for ambitious brands in Egypt and KSA.`

---

#### Section 1 — Page Hero

- **Background:** Gradient `#001192 → #06AED5`, centered, `py-28`
```
H1:    Let's talk about your next stage of growth
Body:  Whether your priority is stronger brand presence, better acquisition, or a more integrated
       monthly marketing partner, Navara is ready to understand your business and recommend the
       right direction.
Primary CTA:   Book a Call [opens Calendly or equivalent booking link]
Secondary CTA: Send Inquiry on WhatsApp
```

---

#### Section 2 — Contact Split Layout

- **Background:** `#F9FAFB`
- **Layout:** 2-column grid (form right, info left)

**Left column — Contact Info:**
```
H2:    Get in Touch
Body:  Whether you're ready to start your journey or just have questions, we're here to help
       guide you with clarity.
```

- Info cards (turquoise left border):
  - Email: `hello@navara.com` · `info@navara.com` *(placeholders)*
  - WhatsApp: Prominent link — "Chat with us on WhatsApp" with WhatsApp icon
  - Office: Placeholder — "Cairo, Egypt · Riyadh, KSA" *(fill when available)*
  - Hours: "Mon–Fri: 9:00 AM – 6:00 PM"

- **What to expect:** Small note below:
  "We review each inquiry based on business need, scope clarity, and fit with our operating model."

- **Social links:** LinkedIn · Instagram *(circles with icons, turquoise hover)*

**Right column — Contact Form:**

```
Form Title: Tell us about your business
```

**Form fields:**

| Field | Type | Required | Notes |
|---|---|---|---|
| Full Name | text | Yes | |
| Business / Company | text | Yes | |
| Market | select | Yes | Egypt · Saudi Arabia · Both · Other |
| Industry | select | No | Healthcare · Ecommerce · Service Business · Real Estate · Automotive · Retail · Multi-Branch · Other |
| Primary Goal | select | No | Stronger digital presence · Better lead generation · Integrated growth management · Creative execution · Not sure yet |
| Services of Interest | multi-checkbox | No | Brand Presence · Performance Marketing · Integrated Growth · Creative Production · SEO · Other |
| Monthly Budget Range | select | No | Under $1,000 · $1,000–3,000 · $3,000–6,000 · $6,000+ · Prefer not to say |
| WhatsApp Number | tel | Yes | With country code |
| Email Address | email | No | |
| Brief Note | textarea | No | "Tell us about your business and goals..." |

- Validation: React Hook Form
- Submission: Formspree or EmailJS (to be configured)
- Submit button: Full-width Orange "Send Message"
- Success state: Inline success message — "Thank you! We'll review your inquiry and be in touch shortly."
- Error state: Inline error — "Something went wrong. Please try again or reach us via WhatsApp."

---

## 8. Bilingual Support (EN / AR)

- **Language toggle:** Top-right of Navbar, `EN | AR`
- **Arabic direction:** When AR is active, set `<html dir="rtl" lang="ar">`
- **Font for Arabic:** Sherika supports Arabic glyphs (verify) — fallback to system Arabic font
- **i18n keys:** All visible strings must be in translation files `/src/locales/en.json` and `/src/locales/ar.json`
- **RTL-aware layout:** All flex/grid layouts must reverse naturally with RTL (use logical CSS properties where possible: `margin-inline-start` instead of `margin-left`)
- **Arabic content:** Available for all pages from the docs — use as-is from the company profile and website copy documents.

**Arabic page titles:**
- Home H1: شريك نمو متكامل.
- About H1: عن نافارا
- Services H1: خدمات نمو مصممة للعلامات الطموحة
- Industries H1: مجالات عملنا
- How We Work H1: كيف نعمل؟
- Contact H1: ابدأ شراكة نمو واضحة مع نافارا

---

## 9. SEO & Meta Tags

Use `react-helmet-async`. Every page must have:
- `<title>`
- `<meta name="description">`
- `<meta property="og:title">`
- `<meta property="og:description">`
- `<meta property="og:image">` (use hero brand image)
- `<html lang="en">` / `<html lang="ar" dir="rtl">`
- Canonical URL

**Page titles (EN):**

| Page | Title |
|---|---|
| Home | Integrated Growth Marketing Partner in Egypt & KSA \| Navara |
| About | About Navara \| Integrated Growth Marketing Partner |
| Services | Growth Marketing, Performance & Creative Services \| Navara |
| Industries | Industries We Serve \| Navara — Egypt & KSA |
| How We Work | How Navara Works \| Structured Marketing Process |
| Contact | Book a Call with Navara \| Egypt & KSA |

---

## 10. Asset Inventory

All assets are in `/navara_assets/`.

| Asset | Path | Usage |
|---|---|---|
| Logo (white, 200px) | `web-ready/navara-logo-white-200w.png` | Navbar, footer |
| Logo (white, 500px) | `web-ready/navara-logo-white-500w.png` | Hero, large displays |
| Logo (white, 100px) | `web-ready/navara-logo-white-100w.png` | Favicon source |
| Logo SVG | `logo/navara-logo-simplified.svg` | Preferred for scalable use |
| Wave pattern 1 | `web-ready/wave_pattern_01.png` | Hero bg overlay |
| Wave pattern 2 | `web-ready/wave_pattern_02.png` | Alternate section decoration |
| Glancyr fonts | `Fonts/Glancyr-*.otf` | Heading font — convert to woff2 |
| Sherika fonts | `Fonts/Sherika/Sherika-*.otf` | Body font — convert to woff2 |

**Font weights to load (minimum set):**
- Glancyr: 400 (Regular), 600 (SemiBold), 700 (Bold)
- Sherika: 300 (Light), 400 (Regular), 500 (Medium), 700 (Bold)

---

## 11. Component Tree (Suggested)

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── Section.jsx          # Reusable section wrapper
│   ├── ui/
│   │   ├── Button.jsx           # Primary, Secondary, WhatsApp variants
│   │   ├── ServiceCard.jsx
│   │   ├── IndustryCard.jsx
│   │   ├── ProcessStep.jsx
│   │   ├── StatCounter.jsx      # Animated count-up
│   │   ├── FAQAccordion.jsx
│   │   ├── TestimonialCard.jsx
│   │   ├── CTABanner.jsx        # Reusable CTA block
│   │   └── LanguageToggle.jsx
│   └── animations/
│       └── FadeUp.jsx           # Reusable Framer Motion wrapper
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Industries.jsx
│   ├── HowWeWork.jsx
│   └── Contact.jsx
├── locales/
│   ├── en.json
│   └── ar.json
├── assets/
│   ├── fonts/                   # woff2 converted fonts
│   ├── images/                  # Logos, patterns
│   └── icons/                   # Any custom SVG icons
├── styles/
│   └── globals.css              # @font-face, CSS vars, base styles
├── App.jsx                      # Router setup + AnimatePresence
└── main.jsx
```

---

## 12. Responsive Breakpoints

| Name | Width | Behavior |
|---|---|---|
| Mobile | < 640px | Single column, hamburger nav, stacked sections |
| Tablet | 640–1024px | 2-col grids, condensed spacing |
| Desktop | > 1024px | Full layouts, 3–5 col grids, side-by-side sections |

---

## 13. Accessibility

- All interactive elements must have `aria-label` or visible label
- Color contrast: all text on `#001192` bg must be white — verified AA compliant
- Focus rings: visible on all interactive elements
- Images: meaningful `alt` text; decorative patterns get `alt=""`
- Keyboard navigation: full support
- `prefers-reduced-motion`: wrap all Framer motion in check, fall back to instant state

---

## 14. Performance Notes

- Lazy-load all images (`loading="lazy"`)
- Convert all fonts to `.woff2`, load only needed weights
- Code-split routes with `React.lazy` + `Suspense`
- Wave pattern images: compress to <150KB
- No autoplay video in MVP

---

## 15. Out of Scope (Frontend MVP)

The following are **not** included in this phase:

- Backend / API / database
- CMS integration
- Blog / articles section
- Portfolio / case studies (real content — placeholder only)
- Client testimonials (real content — placeholder only)
- Booking system (link out to Calendly or equivalent)
- WhatsApp deep link backend (just `https://wa.me/...` link with placeholder number)
- Analytics setup (placeholder `gtag` script in index.html, not configured)
- Authentication or client portal

---

## 16. Deliverables Checklist

- [ ] Vite + React project scaffolded
- [ ] Tailwind CSS configured with Navara design tokens
- [ ] Custom fonts loaded (Glancyr + Sherika)
- [ ] React Router v6 routing set up (6 pages)
- [ ] i18next bilingual setup (EN/AR + RTL)
- [ ] Framer Motion configured + `AnimatePresence` on route transitions
- [ ] Navbar (sticky, mobile menu, language toggle, CTA button)
- [ ] Footer (4-column, responsive)
- [ ] Home page (all 10 sections)
- [ ] About page (all 7 sections)
- [ ] Services page (all 4 sections)
- [ ] Industries page (all 4 sections)
- [ ] How We Work page (all 5 sections)
- [ ] Contact page (hero + split layout + form with validation)
- [ ] CTABanner reusable component (used on 5 pages)
- [ ] All animations implemented
- [ ] SEO meta tags on all pages
- [ ] Responsive: mobile, tablet, desktop
- [ ] Accessibility audit pass
- [ ] Placeholder content clearly labeled for real content replacement
- [ ] README in `/frontend` with setup instructions

---

*This document is the single source of truth for the Navara frontend build. The backend (contact form processing, potential CMS, booking integration) is a separate phase.*
