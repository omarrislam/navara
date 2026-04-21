# Feature Spec: 002-creative-elevation
**Type:** Major UI/UX Enhancement  
**Target:** Navara Frontend — React + Tailwind CSS v4 + Framer Motion  
**Reference:** https://www.digitalgravity.ae/  
**Priority:** High — client-directed after first review  
**Constraint:** Fully responsive (mobile-first). All i18n keys preserved. No TypeScript.

---

## Overview

The client reviewed the live site and requested a dramatic creative and animation elevation to match the visual sophistication of the reference. Five specific directives were given:

1. **Hero banner is too wordy** — reduce copy, increase visual drama
2. **Case studies** — client will upload screenshots; build a real image card system
3. **Testimonials** — client will upload customer videos; build a video testimonial player
4. **Client logos** — implement a floating/scrolling marquee bar like the reference
5. **Overall creativity** — the site feels boring; make it visually stunning and interesting

All changes must remain fully responsive across mobile, tablet, and desktop.

---

## Section 1 — Hero Banner Overhaul

### Problem
The current hero has too much text: an eyebrow, an H1 (full sentence), a 2-line body paragraph, two CTAs, and a support line. It reads like a paragraph, not a headline.

### Solution
Reduce to 3 visual layers: **punchy headline + one-line sub + CTAs**. Replace the body paragraph entirely. Add a dramatic animated background treatment.

### Copy Changes (update `src/locales/en.json` and `src/locales/ar.json`)

```json
"hero": {
  "eyebrow": "Egypt & KSA",
  "h1Line1": "Structured Growth.",
  "h1Line2": "Premium Execution.",
  "sub": "One integrated partner for brand, content, and performance.",
  "support": "No disconnected activity. No guesswork."
}
```

Remove `home.hero.body` from JSX (keep key in locale for future use). The H1 is now two short lines rendered stacked.

### Visual Treatment

**Animated gradient orbs background** — replace the static wave pattern with 3 radial gradient orbs that drift slowly using Framer Motion `animate` with `repeat: Infinity`. Each orb is a `div` with `border-radius: 50%`, a blur filter (`blur-[120px]`), and an absolute position offset. Colors: `navara-blue`, `navara-turquoise/30`, `navara-orange/20`.

**Animated grid/noise overlay** — add a subtle repeating dot grid pattern using CSS `radial-gradient` on `::before` pseudo-element at 5% opacity. This adds texture without distracting.

**H1 word-by-word stagger animation** — split H1 into individual word `<span>` elements, each animated with `initial={{ opacity: 0, y: 40 }}` → `animate={{ opacity: 1, y: 0 }}` with `staggerChildren: 0.12` on the parent.

**Headline highlight accent** — wrap "Growth." in a `<span>` that renders with `text-navara-orange` color plus an animated underline SVG that draws itself on mount using `pathLength` Framer Motion.

**Scroll indicator** — add a bouncing arrow/chevron at the bottom center of the hero section (`absolute bottom-8 left-1/2 -translate-x-1/2`) with a `y: [0, 10, 0]` keyframe loop animation.

### Layout

```jsx
// Hero inner layout
<div className="max-w-[1200px] mx-auto px-6 md:px-8 relative z-10 py-32 text-center">
  <FadeUp delay={0}>
    <p className="eyebrow">Egypt & KSA</p>
  </FadeUp>
  <motion.h1 variants={staggerContainer} initial="hidden" animate="visible">
    {/* Each word = motion.span with wordVariant */}
    <span className="block">Structured <mark>Growth.</mark></span>
    <span className="block">Premium Execution.</span>
  </motion.h1>
  <FadeUp delay={0.5}>
    <p className="sub">{t('home.hero.sub')}</p>
  </FadeUp>
  <FadeUp delay={0.7}>
    {/* CTAs — same as current */}
  </FadeUp>
  <FadeUp delay={0.9}>
    <p className="support">{t('home.hero.support')}</p>
  </FadeUp>
</div>
```

---

## Section 2 — Client Logos Marquee (Infinite Scroll Bar)

### Problem
The current logos section shows 5 static placeholder boxes in a flex-wrap row. It looks dead and placeholder-like.

### Solution
Implement an **infinite horizontal scrolling marquee** using CSS `@keyframes scroll` + duplicate DOM for seamless loop. Driven by data from the CMS (dashboard). Has hover-to-pause functionality.

### New Component: `src/components/ui/LogosMarquee.jsx`

**Props:** `logos` (array of `{ id, name, imageUrl }` from backend) — falls back to placeholder render when empty.

**Behavior:**
- Two identical rows of logo items side by side, wrapped in a container with `overflow: hidden`
- CSS animation `translateX(-50%)` over 30 seconds, `linear`, `infinite`
- On hover over the track: `animation-play-state: paused`
- Each logo: white/gray toned image on white bg, or dark-mode dark bg option
- Logos are `<img>` tags with `object-contain`, fixed height `h-10 w-auto max-w-[120px]`
- Partner badges (Google, Meta, Snapchat) shown as a separate static row below marquee with real SVG icons

**Animation keyframe (add to `globals.css`):**
```css
@keyframes marqueeScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marqueeScroll 30s linear infinite;
}

.marquee-wrapper:hover .marquee-track {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
}
```

**Placeholder state:** When `logos` array is empty, show 6 placeholder boxes with a shimmer skeleton animation. Do NOT show raw text like "Client logos — coming soon".

### Dashboard Integration
- `DashboardLogos.jsx` already exists — it needs a new `imageUrl` field per logo entry (currently just text name)
- Add image upload input to each logo row (accepts PNG/JPEG/SVG, max 500KB)
- Store as base64 or blob URL in `mockDashboard.js` for now (CMS integration deferred)
- Dashboard logo table columns: `Order | Logo Name | Image Preview | Actions`

### Home.jsx Changes
Replace the static `<div className="flex flex-wrap justify-center gap-4 mb-6">` in Section 2 with `<LogosMarquee logos={logos} />`. Source `logos` from context/prop or a local data array in Home.jsx.

---

## Section 3 — Case Studies — Image-based Cards

### Problem
Case study cards are dashed placeholder boxes with italic text. Client wants to upload screenshots.

### Solution
Replace placeholder cards with a visually rich **image card** component. When no image is uploaded, show a styled dark placeholder (not a dashed box). When content exists, show a full image card with overlay text.

### New Component: `src/components/ui/CaseStudyCard.jsx`

**Props:**
```js
{
  clientName: string,
  industry: string,
  challenge: string,  
  outcome: string,
  imageUrl: string | null,  // screenshot uploaded by client
  accentColor: string,      // optional hex or token
}
```

**Visual Design (non-placeholder state):**
- Full aspect-ratio container: `aspect-[4/3]` rounded-2xl, `overflow-hidden`
- Background: `imageUrl` as `object-cover` fill image
- Dark gradient overlay from bottom: `linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)`
- Bottom overlay text: `clientName` (bold, white), `industry` chip (navara-turquoise, small), `outcome` stat/quote in orange
- On hover: slight scale `1.03` on the image, overlay gets slightly more opaque. Use `group` + Framer Motion `whileHover`.
- Top-right badge: `industry` label as a small pill

**Visual Design (placeholder state — no imageUrl):**
- Background: `bg-navara-blue` dark gradient
- Centered: large `+` icon in navara-orange, small text "Case study image coming soon"
- Bottom: same text structure but grayed
- Must look intentional and premium — NOT a placeholder error state

### Home.jsx Changes
Replace `[...Array(3)].map(...)` placeholder grid with 3 `CaseStudyCard` instances sourcing data from `HOME_CASE_STUDIES` const. Enable the "View Selected Work" CTA button (remove `disabled`).

### Dashboard Changes (`DashboardCaseStudies.jsx`)
Current status unknown. Ensure dashboard has:
- Image upload field per case study (drag-and-drop or file picker)
- `clientName`, `industry`, `challenge`, `outcome` text fields
- Image preview thumbnail after upload
- Add/delete/reorder via drag handle
- Image stored as base64 in mockDashboard for MVP

---

## Section 4 — Video Testimonials

### Problem
TestimonialCard renders a static placeholder with star icons and "Client testimonial coming soon". Client wants to upload customer videos like the reference site.

### Solution
Replace static card with a **video testimonial player card**. When a video URL is provided, show a video thumbnail with a play button overlay. On click, play inline or open a lightbox modal.

### New Component: `src/components/ui/VideoTestimonialCard.jsx`

**Props:**
```js
{
  clientName: string,
  clientTitle: string,
  clientCompany: string,
  videoUrl: string | null,        // hosted video URL (uploaded to Cloudflare/S3 or pasted YouTube/Vimeo)
  thumbnailUrl: string | null,    // auto-generated or manually uploaded
  quote: string,                  // short text excerpt from video
  rating: number,                 // 1-5 stars
}
```

**Visual Design (with video):**
- Card aspect ratio: `aspect-video` (16:9) for thumbnail area, then metadata below
- Thumbnail: full bleed image with centered play button (circle, white bg, navara-blue arrow icon)
- Play button: Framer Motion `whileHover={{ scale: 1.1 }}`, `whileTap={{ scale: 0.95 }}`
- On click → inline `<video>` replaces thumbnail with autoplay, OR opens `VideoLightbox` modal
- Below video: client name (bold), title + company (gray), star rating, quote excerpt in italic
- Card has subtle shadow and border, hover lifts slightly

**Visual Design (placeholder):**
- Gray gradient background mimicking a video thumbnail
- Centered camera icon (`lucide-react Camera`) in navara-turquoise
- Text: "Video testimonial coming soon"
- Stars pre-shown in navara-orange (5 stars)
- Client name/title placeholder lines (skeleton-ish styling)

### New Component: `src/components/ui/VideoLightbox.jsx`
- Full-screen overlay (`fixed inset-0 z-[2000] bg-black/90`)
- Centered `<video>` element at `max-w-4xl w-full`
- Close button top-right (X icon)
- Click outside to close
- ESC key to close
- Framer Motion fade in/out with `AnimatePresence`

### Home.jsx Changes
Replace `[0,1,2].map((i) => <TestimonialCard key={i} ... />)` with `HOME_TESTIMONIALS.map(...)` rendering `VideoTestimonialCard`. Source from `HOME_TESTIMONIALS` const with placeholder objects.

### Dashboard Changes (`DashboardTestimonials.jsx`)
Add fields:
- Video upload (accept mp4/mov/webm, max 100MB) OR video URL paste (YouTube/Vimeo/direct)
- Thumbnail upload (optional — auto-generate from video if not provided)
- `clientName`, `clientTitle`, `clientCompany`, `quote`, `rating` fields
- Video preview in dashboard table

---

## Section 5 — Overall Animation & Visual Elevation

### 5.1 New Animation Components

#### `src/components/animations/RevealText.jsx`
Splits text into lines/words, animates each line with a `clipPath` mask reveal (wipes up from bottom). More dramatic than simple fade. Uses Framer Motion `useInView`.

```js
// Usage
<RevealText as="h2" className="...">
  {t('section.heading')}
</RevealText>
```

#### `src/components/animations/MagneticHover.jsx`
Wraps a child element and applies a subtle magnetic pull effect on mouse move. The child follows the cursor at 20% of the distance delta. On mouse leave, spring back to center.

```js
// Usage — only apply to CTAs and primary buttons
<MagneticHover>
  <Button variant="primary">...</Button>
</MagneticHover>
```

#### `src/components/animations/CountUp.jsx`
Animated number counter. When element enters viewport, counts up from 0 to target value. Already a `StatCounter.jsx` exists — replace or extend it with this smoother implementation using `useMotionValue` + `useSpring`.

#### `src/components/animations/ParallaxSection.jsx`
Applies a vertical parallax offset to its children based on scroll position using `useScroll` + `useTransform`. Offset ratio configurable (default: 0.2).

```js
// Usage
<ParallaxSection offset={0.15}>
  <img src={heroVisual} ... />
</ParallaxSection>
```

### 5.2 Navbar Enhancements

**Glassmorphism scroll state:**
- On scroll past 80px: navbar background transitions from `bg-navara-blue` to `bg-navara-blue/90 backdrop-blur-md border-b border-white/10`
- Use `useMotionValue` + `useTransform` on `scrollY` to drive `backgroundColor` interpolation
- Transition: smooth 300ms

**Nav link hover effect:**
- Replace simple hover color change with a sliding underline that animates left-to-right using `layoutId` shared animation (Framer Motion `motion.span` as underline indicator)
- On hover: underline slides into position; on leave: slides out

**Mobile menu enhancement:**
- Current: full-screen blue overlay with simple fade
- New: menu slides in from the right (`x: "100%" → x: 0`) with a slight spring
- Background: `bg-navara-blue/95 backdrop-blur-xl`
- Links stagger in from right with `x: 40 → 0` per item
- Add social links (WhatsApp icon, Instagram icon) at bottom of mobile menu

### 5.3 ServiceCard Enhancement

**Current:** white card, turquoise top border, lift on hover.  
**New:**
- Add a large faded icon background (the Lucide icon at 100px, `opacity-5`, positioned bottom-right)
- On hover: the large background icon rotates 15deg and increases to `opacity-10`
- Add a subtle gradient at the bottom of the card: `from-transparent to-navara-turquoise/5`
- Hover: card gets a left border accent (`border-l-4 border-navara-orange`) with smooth transition
- Number badge in top-right: `01`, `02`, etc. in navara-orange/30, small Glancyr font

### 5.4 Why Navara Section Enhancement

**Current:** Dark blue section, numbered points as plain flex rows.  
**New:**
- Add a large decorative SVG/CSS element on the right side (abstract geometric shape, navara-orange tinted, 15% opacity)
- Each point: add a hover state that highlights the row with `bg-white/5` and slides the number in orange
- Points animate in with horizontal stagger (already implemented — keep, but increase the visual weight)
- Add a thin horizontal rule between each point with a navara-turquoise/20 color

### 5.5 Process Steps Enhancement

**Current:** Grid of 5 small numbered cards with connector lines.  
**New:**
- On desktop: horizontal timeline with connecting animated dashed line that draws itself using `pathLength` SVG animation when section enters viewport
- Each step card: hover activates an elevation + navara-orange number highlight
- Add a small animated progress indicator (the line progressively fills as user scrolls through the section)
- On mobile: vertical timeline with a left-side connector line

### 5.6 Stats / Numbers Section (NEW)

**Location:** Insert between "Why Navara" (Section 5) and "How We Work Summary" (Section 6) in Home.jsx.

**Content (4 stats, i18n keys to be added):**
```json
"stats": {
  "stat1": { "number": "50+", "label": "Brands Served" },
  "stat2": { "number": "2", "label": "Markets — Egypt & KSA" },
  "stat3": { "number": "5+", "label": "Years of Growth Experience" },
  "stat4": { "number": "98%", "label": "Client Satisfaction Rate" }
}
```

**Visual:** Dark blue background (`bg-navara-blue`), 4-column grid on desktop, 2-col on tablet, 1-col on mobile. Numbers in massive Glancyr font (`clamp(3rem, 8vw, 5.5rem)`), navara-orange color. Labels in Sherika, white/70. `CountUp` animation on viewport entry. Subtle dividers between columns.

### 5.7 Hero Background — Animated Gradient Orbs

Replace the current `wave_pattern_01.png` static overlay with CSS-driven animated orbs:

```jsx
// In Hero section, inside the section element:
<div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
  {/* Orb 1 — blue-turquoise, top-right */}
  <motion.div
    className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-navara-turquoise/20 blur-[120px]"
    animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
  />
  {/* Orb 2 — orange, bottom-left */}
  <motion.div
    className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-navara-orange/15 blur-[100px]"
    animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
  />
  {/* Orb 3 — mid blue, center */}
  <motion.div
    className="absolute top-1/2 left-1/3 w-[300px] h-[300px] rounded-full bg-navara-blue/40 blur-[80px]"
    animate={{ scale: [1, 1.2, 1] }}
    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
  />
</div>
```

Keep `useReducedMotion` check — if true, render static orbs without animation.

### 5.8 Section Transitions

Add a decorative diagonal or curved divider between alternating sections (white ↔ light bg):

**New utility component: `src/components/layout/SectionDivider.jsx`**
- Props: `variant` (`diagonal` | `wave` | `curve`)
- Renders an SVG that acts as a visual transition between section backgrounds
- Used between Section 2→3, 3→4, 5→6 in Home.jsx
- Must be responsive (SVG `preserveAspectRatio="none"` with `width="100%"`)

### 5.9 Footer Enhancement

**Current:** Standard 4-column footer.  
**New:**
- Add a large decorative Navara logo watermark in the footer background (very large, ~20% opacity, centered behind content)
- Add a subtle gradient top fade from the background color to the footer dark bg
- Social icons: add actual icon components (WhatsApp, Instagram, LinkedIn) from lucide-react or inline SVG
- Animate each column's links with a hover state that shows a `→` arrow sliding in

---

## Section 6 — Dashboard Updates Required

All existing dashboard pages must be updated to support the new data structures introduced above.

### 6.1 `DashboardLogos.jsx`
- Add `imageUrl` field to each logo entry
- Drag-and-drop image upload (accept `image/*`, max 500KB) per row
- Show 40x80px thumbnail preview in table
- Remove any "coming soon" disabling — make fully functional for local mock data

### 6.2 `DashboardCaseStudies.jsx`
- Add `imageUrl` field (screenshot upload) to each case study
- Drag-and-drop or file picker upload (accept `image/*`, max 2MB)
- Add `accentColor` color picker field (hex input or preset swatches: navara-blue, navara-orange, navara-turquoise, custom)
- Show card preview thumbnail after image upload
- Fields: `clientName`, `industry`, `challenge`, `outcome`, `imageUrl`, `accentColor`

### 6.3 `DashboardTestimonials.jsx`
- Add `videoUrl` field: either direct upload (mp4/mov/webm, max 100MB) OR URL paste
- Add `thumbnailUrl` field (separate image upload for video cover)
- Add `clientTitle`, `clientCompany`, `quote`, `rating` fields (currently only name)
- Show video/thumbnail preview in dashboard table row
- "Test Playback" button opens VideoLightbox with the video

---

## Section 7 — Data Model Changes

### `src/data/mockDashboard.js` additions

```js
// Extend existing structure with:
export const MOCK_LOGOS = [
  { id: 1, name: 'Client A', imageUrl: null, order: 1 },
  { id: 2, name: 'Client B', imageUrl: null, order: 2 },
  // ... up to 8 placeholder entries
]

export const MOCK_CASE_STUDIES = [
  {
    id: 1,
    clientName: 'Brand Name',
    industry: 'Healthcare',
    challenge: 'Low digital visibility',
    outcome: '+120% reach in 90 days',
    imageUrl: null,
    accentColor: '#FB6107',
    order: 1,
  },
  // ... 3 entries
]

export const MOCK_TESTIMONIALS = [
  {
    id: 1,
    clientName: 'Ahmed Hassan',
    clientTitle: 'CEO',
    clientCompany: 'Brand Co.',
    videoUrl: null,
    thumbnailUrl: null,
    quote: 'Navara completely transformed our digital presence.',
    rating: 5,
    order: 1,
  },
  // ... 3 entries
]
```

---

## Section 8 — i18n Changes

### `src/locales/en.json` additions/modifications

**Modify `home.hero`:**
```json
"hero": {
  "eyebrow": "Egypt & KSA",
  "h1Line1": "Structured Growth.",
  "h1Line2": "Premium Execution.",
  "sub": "One integrated partner for brand, content, and performance.",
  "support": "No disconnected activity. No guesswork.",
  "body": "..."  // keep existing but no longer rendered in Hero
}
```

**Add `home.stats`:**
```json
"stats": {
  "heading": "Built on results, not promises",
  "stat1": { "number": "50+", "label": "Brands Served" },
  "stat2": { "number": "2", "label": "Markets Covered" },
  "stat3": { "number": "5+", "label": "Years Experience" },
  "stat4": { "number": "98%", "label": "Client Satisfaction" }
}
```

### `src/locales/ar.json` — mirror all changes above in Arabic.

---

## Section 9 — CSS / Globals Changes (`src/styles/globals.css`)

Add:
```css
/* Marquee scroll animation */
@keyframes marqueeScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marqueeScroll 30s linear infinite;
}

.marquee-wrapper:hover .marquee-track {
  animation-play-state: paused;
}

/* Text clip reveal */
.clip-reveal {
  clip-path: inset(0 0 100% 0);
}
.clip-reveal.visible {
  clip-path: inset(0 0 0% 0);
  transition: clip-path 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Shimmer skeleton */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.skeleton-shimmer {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

/* Reduced motion overrides */
@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
  .clip-reveal { transition: none; }
  .skeleton-shimmer { animation: none; }
}
```

---

## Section 10 — Responsive Requirements

All new components must follow these breakpoints (Tailwind v4 defaults):

| Breakpoint | Width      | Key layout changes |
|------------|------------|--------------------|
| `sm`       | ≥ 640px    | 2-col grids, larger fonts |
| `md`       | ≥ 768px    | 3-col case studies |
| `lg`       | ≥ 1024px   | Full desktop layout, horizontal timeline |
| `xl`       | ≥ 1280px   | Max content width 1200px capped |

### Specific responsive rules:
- **Hero H1:** `clamp(2.2rem, 7vw, 5rem)` — bigger than current
- **Stats section:** 2-col on mobile, 4-col on lg
- **Case study cards:** 1-col on mobile, 2-col on md, 3-col on lg
- **Testimonial cards:** 1-col on mobile, 2-col on md, 3-col on lg
- **Logo marquee:** same on all sizes, slightly slower on mobile (40s instead of 30s)
- **Process steps timeline:** vertical on mobile/tablet, horizontal on lg+
- **Video lightbox:** full-screen on mobile, centered modal on desktop
- **Gradient orbs:** scaled down significantly on mobile (`w-[300px]` max) to avoid layout issues

---

## Section 11 — Accessibility Requirements

- All animated elements must check `useReducedMotion()` and disable/reduce animations
- Video lightbox must trap focus when open; ESC key closes it
- Marquee must have `aria-hidden="true"` on the duplicate track (the second copy used for seamless loop)
- Video elements must have `<track>` element for captions (can be empty for now with comment)
- All `<img>` elements in CaseStudyCard and VideoTestimonialCard must have descriptive `alt` text
- Logo images: `alt={logo.name}` (company name)
- Play button in VideoTestimonialCard: `aria-label="Play testimonial video from [clientName]"`
- VideoLightbox: `role="dialog"`, `aria-modal="true"`, `aria-label="Video testimonial"`

---

## Section 12 — File Change Summary

### New files to create:
- `src/components/ui/LogosMarquee.jsx`
- `src/components/ui/CaseStudyCard.jsx`
- `src/components/ui/VideoTestimonialCard.jsx`
- `src/components/ui/VideoLightbox.jsx`
- `src/components/animations/RevealText.jsx`
- `src/components/animations/MagneticHover.jsx`
- `src/components/animations/CountUp.jsx`
- `src/components/animations/ParallaxSection.jsx`
- `src/components/layout/SectionDivider.jsx`

### Files to modify:
- `src/pages/Home.jsx` — hero restructure, new sections, replace placeholders
- `src/components/layout/Navbar.jsx` — glassmorphism scroll, enhanced hover, mobile slide-in
- `src/components/layout/Footer.jsx` — watermark, social icons, link hover
- `src/components/ui/ServiceCard.jsx` — background icon, accent border, number badge
- `src/components/ui/ProcessStep.jsx` — timeline connector, enhanced hover
- `src/components/ui/StatCounter.jsx` — replace with CountUp logic
- `src/styles/globals.css` — marquee, shimmer, clip-reveal keyframes
- `src/locales/en.json` — hero copy, stats section
- `src/locales/ar.json` — mirror
- `src/data/mockDashboard.js` — new data structures
- `src/pages/dashboard/DashboardLogos.jsx` — image upload
- `src/pages/dashboard/DashboardCaseStudies.jsx` — image upload, color picker
- `src/pages/dashboard/DashboardTestimonials.jsx` — video upload, new fields

---

## Section 13 — Non-Goals (Out of Scope for this Feature)

- Backend/API integration (all data stays in mockDashboard.js)
- Actual file upload to cloud storage (base64 or blob URL for MVP)
- TypeScript migration
- Page-level changes to Services, About, Industries, HowWeWork, Contact (only Home.jsx is priority)
- Cursor effects or WebGL-based animations (keep to CSS/Framer Motion only)
- Third-party animation libraries (no GSAP, ScrollTrigger — Framer Motion only)

---

## Acceptance Criteria

- [ ] Hero displays 2-line punchy headline with word-by-word stagger animation
- [ ] Hero body paragraph removed from render; only subtitle shown
- [ ] Animated gradient orbs visible in hero background; respects `prefers-reduced-motion`
- [ ] Client logos marquee scrolls infinitely; pauses on hover; falls back to placeholder skeleton
- [ ] Case study cards show uploaded screenshot with gradient overlay; shows premium dark placeholder when empty
- [ ] Video testimonial cards show thumbnail + play button; clicking plays video inline or in lightbox
- [ ] VideoLightbox closes on click outside, ESC key, and X button
- [ ] Stats section with 4 animated counters appears between Why Navara and How We Work
- [ ] Navbar glassmorphism activates on scroll; mobile menu slides in from right
- [ ] ServiceCard shows large faded background icon and accent number badge
- [ ] All new components are fully responsive across mobile, tablet, desktop
- [ ] All text content uses i18n translation keys — no hardcoded English strings
- [ ] All animations check `useReducedMotion` and degrade gracefully
- [ ] Dashboard updated to support image upload for logos, case studies, and video for testimonials
- [ ] `npm run build` passes with zero errors
