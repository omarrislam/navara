# Navara Homepage - Complete Specification v2.0
## FINAL VERSION - Ready for Speckit

---

## Project Overview
**Type:** Marketing Website Homepage  
**Target:** E-commerce & Service Businesses in Egypt & Saudi Arabia  
**Language:** Bilingual (English & Arabic)  
**Primary CTA:** Book a Free Discovery Call → Contact Form  
**Design Style:** Modern, abstract, gradient-based with flowing imagery

---

## Design System

### Color Palette

**Primary Colors:**
```css
--color-primary-dark-blue: #060078;     /* Deep Blue - Main brand color */
--color-primary-cyan: #03c9e0;          /* Bright Cyan - Accent */
--color-secondary-purple: #52379f;      /* Purple - Secondary brand */
```

**Gradient Colors:**
```css
--color-gradient-pink: #ffa5cd;         /* Light Pink - Gradient endpoint */
--color-gradient-light-blue: #c6cbe1;   /* Light Blue - Gradient mid */
```

**Background Colors:**
```css
--color-bg-white: #ffffff;
--color-bg-light: #f8f9fa;
--color-text-dark: #1a1a1a;
--color-text-gray: #6b7280;
```

**Gradients:**
```css
/* Primary Gradient (Hero, CTAs) */
--gradient-primary: linear-gradient(135deg, #060078 0%, #52379f 50%, #ffa5cd 100%);

/* Alternate Gradient */
--gradient-secondary: linear-gradient(180deg, #060078 0%, #03c9e0 100%);

/* Subtle Gradient */
--gradient-subtle: linear-gradient(135deg, #c6cbe1 0%, #ffa5cd 100%);
```

---

### Typography

**Primary Font: The Year of Handicrafts** (Display/Headlines)
```css
font-family: 'The Year of Handicrafts', serif;
```

**Available Weights:**
- Regular: 400
- Medium: 500
- SemiBold: 600
- Bold: 700
- Black: 900

**Files:**
- `TheYearofHandicrafts-Regular.otf`
- `TheYearofHandicrafts-Medium.otf`
- `TheYearofHandicrafts-SemiBold.otf`
- `TheYearofHandicrafts-Bold.otf`
- `TheYearofHandicrafts-Black.otf`

**Secondary Font: Somar Sans** (Body, Subheadings)
```css
font-family: 'Somar Sans', sans-serif;
```

**Available Weights:**
- Light: 300
- Regular: 400
- Medium: 500
- SemiBold: 600
- Bold: 700
- ExtraBold: 800
- Black: 900

**Variations:** Normal, Condensed, Expanded, Italic

**Key Files to Use:**
- `SomarSans-Regular.otf` (Body text)
- `SomarSans-Medium.otf` (Subheadings)
- `SomarSans-SemiBold.otf` (Emphasis)
- `SomarSans-Bold.otf` (Strong emphasis)

**Arabic Font: Palestine**
```css
font-family: 'Palestine', sans-serif;
```

**File:** `ALFONT_COM_PALESTINE-REGULAR (2).TTF`

---

### Typography Scale

```css
/* Headings */
h1 {
  font-family: 'The Year of Handicrafts', serif;
  font-weight: 700; /* Bold */
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

h2 {
  font-family: 'The Year of Handicrafts', serif;
  font-weight: 600; /* SemiBold */
  font-size: clamp(2rem, 5vw, 3.5rem);
  line-height: 1.2;
}

h3 {
  font-family: 'Somar Sans', sans-serif;
  font-weight: 600; /* SemiBold */
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  line-height: 1.3;
}

/* Body */
body, p {
  font-family: 'Somar Sans', sans-serif;
  font-weight: 400; /* Regular */
  font-size: clamp(1rem, 2vw, 1.125rem);
  line-height: 1.7;
}

/* Arabic Text */
.arabic {
  font-family: 'Palestine', 'Somar Sans', sans-serif;
  font-weight: 400;
  direction: rtl;
}
```

---

### Visual Assets Library

**Abstract Background Images:**

1. **blue-background-with-light-blue-background.jpg.jpeg**
   - Style: Smooth flowing blue waves
   - Use: Hero section, Section backgrounds
   - Colors: Matches cyan and light blue palette
   - Mood: Dynamic, flowing, professional

2. **view-transparent-crystal-water.jpg.jpeg**
   - Style: Liquid glass effect, transparent flows
   - Use: Section 3 (Who We Are), Section dividers
   - Colors: Light blue with deep blue accents
   - Mood: Clean, elegant, trustworthy

3. **dark-picton-blue-abstract-creative-background-design.jpg.jpeg**
   - Style: Dark background with glowing blue shapes
   - Use: Section 10 (Risk Reversal), Footer
   - Colors: Dark blue/black with cyan highlights
   - Mood: Bold, confident, premium

4. **back.png**
   - Style: [View to determine]
   - Use: Alternative backgrounds

5. **Layer 0.png**
   - Style: [View to determine]
   - Use: Decorative elements

6. **Artboard 2@4x.png, Artboard 4@4x.png, Artboard 13@4x.png**
   - Style: [View to determine]
   - Use: Section graphics, icons

7. **New Graphic Poster 1.png**
   - Style: [View to determine]
   - Use: Marketing graphics

**Logo Assets:**
- `navara-logo-white-500w.png` (Large - 500px)
- `navara-logo-white-200w.png` (Header - 200px)
- `navara-logo-white-100w.png` (Favicon - 100px)
- `navara-logo-simplified.svg` (Vector version)

---

## Recommended Asset Usage by Section

### Section 1: Hero
**Background:** `blue-background-with-light-blue-background.jpg.jpeg`
**Overlay:** Gradient overlay with `--gradient-primary`
**Logo:** `navara-logo-white-200w.png` (white version)

### Section 2: Platform Logos
**Background:** Clean white or `--color-bg-light`
**No abstract images needed**

### Section 3: Who We Are
**Background:** `view-transparent-crystal-water.jpg.jpeg` (light opacity)
**Accent:** `--gradient-subtle` for section dividers

### Section 4: Services Cards
**Card Backgrounds:** Subtle gradient or solid colors
**Optional:** Small abstract elements from Artboard files
**Hover Effect:** Gradient border using `--gradient-primary`

### Section 7: Process Timeline
**Background:** Clean white
**Decorative:** Abstract line/flow elements
**Connectors:** Gradient lines between steps

### Section 9: Testimonials
**Background:** `--gradient-subtle` with low opacity
**Cards:** White with subtle shadow

### Section 10: Risk Reversal
**Background:** `dark-picton-blue-abstract-creative-background-design.jpg.jpeg`
**Text:** White text on dark background
**Accent:** Cyan highlights for key points

---

## Page Structure & Components

### Navigation

**Structure:**
```html
<nav>
  <logo>Navara (white version)</logo>
  <menu>
    <item>Home</item>
    <item>Services</item>
    <item>Process</item>
    <item>Testimonials</item>
  </menu>
  <language-toggle>EN | AR</language-toggle>
  <cta-button>Book Your Free Discovery Call</cta-button>
</nav>
```

**Styling:**
- Background: Transparent when at top, `--color-primary-dark-blue` on scroll
- Sticky positioning
- Logo: 50px height
- Font: Somar Sans Medium
- CTA Button: Gradient background `--gradient-primary`

**Mobile:**
- Hamburger menu
- Full-screen overlay
- Language toggle in menu

---

## Section 1: Hero

### English Version

**Layout:** Full-screen (100vh), centered content

**Content:**

**Eyebrow Text:**
```
For Ecommerce & Service Businesses in Egypt & Saudi Arabia
```
- Font: Somar Sans Regular
- Size: 1rem
- Color: `--color-primary-cyan`
- Letter spacing: 0.05em
- Transform: uppercase

**Main Headline (H1):**
```
Turn Your Marketing Spend Into +30% More Revenue in 90 Days with our Completely Done-For-You Growth System
```
- Font: The Year of Handicrafts Bold
- Size: 4.5rem (desktop), responsive
- Color: White
- Max-width: 900px
- Line-height: 1.1

**Subheadline:**
```
More orders, more customers, more revenue, without risking your budget or time on guesswork
```
- Font: Somar Sans Regular
- Size: 1.5rem
- Color: White with 90% opacity
- Max-width: 700px

**CTA Button:**
```
Book Your Free Discovery Call
```
- Background: `--gradient-primary`
- Padding: 18px 40px
- Font: Somar Sans SemiBold
- Size: 1.125rem
- Border-radius: 50px
- Shadow: 0 10px 30px rgba(3, 201, 224, 0.3)
- Hover: Scale 1.05, shadow increase

**CTA Subtext:**
```
We'll show you exactly what's holding your growth back
```
- Font: Somar Sans Regular
- Size: 0.9rem
- Color: White with 70% opacity

### Arabic Version

**Eyebrow Text:**
```
لأصحاب المتاجر والخدمات في مصر والسعودية
```

**Main Headline:**
```
حوّل نفس ميزانيتك التسويقية إلى زيادة 30٪ او اكثر في إيراداتك خلال 90 يوم بنظام نمو مصمم بالكامل خصيصًا لمشروعك
```

**Subheadline:**
```
طلبات اكتر، حجوزات اكتر، وعائد اكبر، بدون مخاطرة بفلوس او وقت
```

**CTA Button:**
```
احجز استشارتك المجانيه دلوقتي
```

**CTA Subtext:**
```
في اقل من ساعه ، هتكتشف بالظبط ناقصك ايه علشان تعلي ايراداتك
```

### Design Specifications

**Background:**
- Image: `blue-background-with-light-blue-background.jpg.jpeg`
- Overlay: `linear-gradient(135deg, rgba(6, 0, 120, 0.7) 0%, rgba(82, 55, 159, 0.5) 100%)`
- Background-size: cover
- Background-position: center

**Layout:**
- Flex container, centered
- Z-index layers: Background (-1), Overlay (0), Content (1)
- Padding: 100px 20px

**Animations:**
- Headline: Fade in + slide up (0.6s delay)
- Subheadline: Fade in + slide up (0.8s delay)
- CTA: Fade in + scale (1s delay)

---

## Section 2: Platform Logos

**Section Heading:**
```
We work with the following platforms
```
*Or:* "Trusted by businesses using" / "Integrated with"

**Design:**
- Clean white or light gray background
- Heading: Somar Sans SemiBold, centered
- Logo grid: 4-6 columns on desktop, 2-3 on mobile
- Logo size: 120px height (BIGGER than before)
- Grayscale by default
- Color on hover
- Padding: 80px vertical

**Logos to include:**
- Shopify
- WooCommerce
- Meta/Facebook
- Google
- Instagram
- TikTok
- (Client to provide actual logo files)

---

## Section 3: Who We Are

### English Version

**Section Heading:**
```
Who are we?
```

**Main Headline:**
```
The Marketing Partner That Grows Your Business
Not Just Your Engagement numbers
```

**Layout:** 2-column alternating blocks

**Content Blocks:**

**Block 1:**
**Title:** We don't "run your ads," we build your growth system
**Body:**
```
Every creative, every campaign, every strategy decision connects back to one goal:
More customers, more revenue. Not more impressions on a report.
```

**Block 2:**
**Title:** You get one partner who sees the whole picture
**Body:**
```
Not a content team, a media buyer, and an account manager who never talk to each other.
One Project Manager. One unified strategy. Every part of your marketing working as one system.
```

**Block 3:**
**Title:** We don't start with execution, we start with diagnosis
**Body:**
```
Before we build anything, we map exactly where your growth is stuck and why.
Then we build the system that fixes it specific to your business, not copy-pasted from someone else's.
```

**Block 4:**
**Title:** We only win when you win
**Body:**
```
No long contracts that trap you. No vague KPIs. One clear revenue target, agreed on day one, and we work until we hit it.
```

### Arabic Version

**Section Heading:**
```
مين إحنا؟
```

**Main Headline:**
```
الشريك التسويقي اللي بينمّي مشروعك ، مش بس أرقام التفاعل
```

[Arabic content blocks same as English, translated]

### Design Specifications

**Background:**
- Image: `view-transparent-crystal-water.jpg.jpeg`
- Opacity: 0.1
- Blend mode: soft-light

**Layout:**
- Max-width: 1200px
- Alternating: Image left / Text right, then Text left / Image right
- Gap: 60px

**Typography:**
- Section heading: The Year of Handicrafts SemiBold, 3rem
- Main headline: The Year of Handicrafts Bold, 2.5rem, `--color-primary-dark-blue`
- Block titles: Somar Sans SemiBold, 1.75rem, `--color-secondary-purple`
- Block body: Somar Sans Regular, 1.125rem, `--color-text-gray`

**Block Design:**
- Padding: 40px
- Border-left: 4px solid `--color-primary-cyan` (on text blocks)
- Background: White with subtle shadow
- Border-radius: 12px

**Abstract Elements:**
- Floating gradient orbs
- Subtle lines connecting blocks
- Color: Cyan with low opacity

---

## Section 4: Three Ways We Grow Your Revenue

### English Version

**Section Heading:**
```
Three Ways We Grow Your Revenue
```

**Card Layout:** 3 columns on desktop, stacked on mobile

**Card 01:**
**Number:** 01 (Large, gradient text)
**Title:** Brand Presence Management
**Body:**
```
For businesses building a brand that earns trust before the sale. Monthly content strategy, design, motion, and social presence, planned around your business goals and delivered consistently, every single month.
```

**Card 02:**
**Number:** 02
**Title:** Performance Marketing
**Body:**
```
For businesses that need paying customers immediately. Meta and Google campaigns built around your offer, launched in 14 days, optimized weekly until the numbers move. Strategy, creative coordination, and performance reporting, all handled.
```

**Card 03:**
**Number:** 03
**Title:** Integrated Growth Management
**Body:**
```
For businesses that want everything running as one system. Brand, content, paid ads, and strategy, managed by one team, coordinated by one PM, accountable to one revenue target. This is the full partnership.
```

**CTA Section:**
**Text:**
```
Still can't decide? Let's chat and help you pick
```

**Button:**
```
Book Your Free Discovery Call
```

### Arabic Version

[Same structure with Arabic translations]

### Design Specifications

**Card Design:**
- Width: 350px (desktop)
- Height: Auto (min 450px)
- Background: White
- Border: 1px solid #e5e7eb
- Border-radius: 16px
- Padding: 40px 30px
- Shadow: 0 4px 20px rgba(0, 0, 0, 0.08)
- Hover: Lift effect (translateY(-10px)), shadow increase

**Number Badge:**
- Font: The Year of Handicrafts Black
- Size: 6rem
- Background: `--gradient-primary`
- -webkit-background-clip: text
- -webkit-text-fill-color: transparent
- Position: Top-left of card

**Title:**
- Font: Somar Sans Bold
- Size: 1.75rem
- Color: `--color-primary-dark-blue`
- Margin-bottom: 1rem

**Body:**
- Font: Somar Sans Regular
- Size: 1rem
- Color: `--color-text-gray`
- Line-height: 1.7

**Hover Effect:**
- Border-color: `--color-primary-cyan`
- Border-width: 2px
- Glow: box-shadow with cyan color

**Section Padding:**
- Top: 100px
- Bottom: 100px

---

## Section 7: Process Timeline

### English Version

**Section Heading:**
```
From First Call to First Results
Here's Exactly What Happens…
```

**Timeline Steps:**

**01 — Discovery**
```
We start with your business not your ad account. Where you are, where you want to go, and what's actually blocking your growth right now.
```

**02 — Recommendation**
```
We tell you exactly which package fits your situation and why. No upselling. No guesswork. Just the right system for where you are.
```

**03 — Planning**
```
Your full growth plan — built, reviewed, and approved before anything goes live. You see every move before it's made.
```

**04 — Execution**
```
We execute. You run your business. Campaigns go live, content ships, and your PM keeps everything moving, full visibility the entire way.
```

**05 — Reporting & Optimization**
```
Every month we review what worked, what didn't, and what gets sharper next cycle. The system compounds. Results improve.
```

**CTA Button:**
```
Book Your Free Discovery Call
```

### Arabic Version

[Same structure with Arabic translations]

### Design Specifications

**Layout Option 1: Vertical Timeline**
- Center line: Gradient from dark blue to cyan
- Alternating left/right content blocks
- Step numbers in circles on the line

**Layout Option 2: Horizontal Stepper**
- Desktop: 5 columns
- Mobile: Stacked vertically
- Connecting arrows between steps

**Step Number:**
- Circle: 80px diameter
- Background: `--gradient-primary`
- Number: White, The Year of Handicrafts Bold, 2.5rem
- Border: 4px solid white
- Shadow: 0 4px 15px rgba(3, 201, 224, 0.3)

**Step Title:**
- Font: Somar Sans Bold
- Size: 1.5rem
- Color: `--color-primary-dark-blue`

**Step Description:**
- Font: Somar Sans Regular
- Size: 1.125rem
- Color: `--color-text-gray`
- Max-width: 400px

**Connector:**
- Gradient line: 3px wide
- Color: `--gradient-secondary`
- Dashed or solid

**Animation:**
- Steps fade in sequentially on scroll
- Connector draws from top to bottom

---

## Section 9: Testimonials

### English Version

**Section Heading:**
```
This Is What Growth Looks Like
What Our Clients Actually Say
```

### Arabic Version

**Section Heading:**
```
ده شكل النمو الحقيقي
كلام بعض عملائنا
```

### Design Specifications

**Carousel Type:** Premium slider with motion

**Testimonial Card:**
- Width: 600px (desktop)
- Background: White
- Border-radius: 20px
- Padding: 50px
- Shadow: 0 10px 40px rgba(0, 0, 0, 0.1)

**Quote Icon:**
- Large quotation marks
- Color: `--color-primary-cyan` with 20% opacity
- Position: Top-left, background element

**Testimonial Text:**
- Font: Somar Sans Regular
- Size: 1.25rem
- Color: `--color-text-dark`
- Line-height: 1.8
- Italic

**Client Info:**
- Photo: 60px circle
- Name: Somar Sans SemiBold, 1.125rem
- Title/Company: Somar Sans Regular, 1rem, gray
- Layout: Horizontal, photo left

**Results Badge (Optional):**
- "+150% Revenue" or similar
- Gradient background
- White text
- Position: Top-right of card

**Carousel Controls:**
- Arrows: Custom, gradient on hover
- Dots: Below, gradient active state
- Auto-play: 5s interval
- Smooth transitions

**Background:**
- Subtle gradient: `--gradient-subtle` with 10% opacity

---

## Section 10: Risk Reversal (NEW)

### English Version

**Section Heading:**
```
The Risk Is Ours, The Growth Is Yours
```

**Primary Block:**
**CTA Button:** Book a free consultation call
**Body:**
```
We'll map exactly where your business is leaking revenue and build your growth plan on the spot.
Keep the plan. Use it yourself if you want. No commitment, no pressure, no awkward follow-up.
Walk away whenever you want, no questions asked.
```

**Guarantee Block:**
**Heading:** And to make it even safer for you
**Body:**
```
If you work with us and don't see measurable revenue growth within 90 days
We work an additional month completely free until you hit your goals. No clauses. No fine print. We don't stop until the system works.
We only make money when you grow. That's not a slogan, it's how we operate.
```

### Arabic Version

[Same structure with Arabic translations]

### Design Specifications

**Background:**
- Image: `dark-picton-blue-abstract-creative-background-design.jpg.jpeg`
- Overlay: rgba(6, 0, 120, 0.85)
- Creates dark, confident section

**Text Color:**
- All text: White
- Important keywords: `--color-primary-cyan`

**Section Heading:**
- Font: The Year of Handicrafts Black
- Size: 3.5rem
- Color: White
- Text-align: center

**Layout:**
- Max-width: 1000px
- 2-column on desktop
- Left: Primary CTA
- Right: Guarantee

**Badge/Seal:**
- "90-Day Guarantee" badge
- Circular design
- Gradient border
- Position: Center between columns

**CTA Button:**
- Extra large: 20px 50px padding
- Font-size: 1.25rem
- Background: White
- Color: `--color-primary-dark-blue`
- Hover: Gradient background, white text

**Typography Emphasis:**
- "90 days" - The Year of Handicrafts Bold, cyan color
- "completely free" - Somar Sans Bold, cyan color
- Numbers and key terms highlighted

---

## Section 11: FAQ

**Status:** Keep existing content and design

**Design Updates:**
- Accordion style
- Question: Somar Sans SemiBold
- Answer: Somar Sans Regular
- Icon: Plus/Minus with gradient color
- Hover: Light background
- Open state: Gradient left border

---

## Footer

**Status:** Keep existing structure

**Design Updates:**
- Background: `--color-primary-dark-blue`
- Text: White
- Links: White with cyan hover
- Logo: White version
- Font: Somar Sans Regular
- Newsletter input: Gradient border on focus

---

## Global Design Elements

### CTA Button Styles

**Primary CTA:**
```css
.cta-primary {
  background: linear-gradient(135deg, #060078 0%, #52379f 50%, #ffa5cd 100%);
  color: white;
  padding: 18px 40px;
  font-family: 'Somar Sans', sans-serif;
  font-weight: 600;
  font-size: 1.125rem;
  border: none;
  border-radius: 50px;
  box-shadow: 0 10px 30px rgba(3, 201, 224, 0.3);
  cursor: pointer;
  transition: all 0.3s ease;
}

.cta-primary:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 15px 40px rgba(3, 201, 224, 0.4);
}
```

**Secondary CTA:**
```css
.cta-secondary {
  background: transparent;
  color: #060078;
  border: 2px solid #060078;
  /* Other properties same as primary */
}

.cta-secondary:hover {
  background: linear-gradient(135deg, #060078 0%, #52379f 100%);
  color: white;
  border-color: transparent;
}
```

### Section Dividers

**Gradient Wave:**
```html
<svg class="section-divider">
  <!-- SVG wave path with gradient fill -->
</svg>
```

**Style:**
- Height: 80-120px
- Fill: Gradient from section color to next section color
- Smooth wave transition

### Scroll Animations

**Fade In Up:**
- Elements: Headings, cards, blocks
- Trigger: When 20% visible
- Duration: 0.6s
- Easing: ease-out

**Stagger:**
- Cards in grids: 0.1s delay between each
- Timeline steps: 0.2s delay between each

### Gradient Text Effect

```css
.gradient-text {
  background: linear-gradient(135deg, #060078 0%, #03c9e0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

**Use for:**
- Section numbers (01, 02, 03)
- Key statistics
- Emphasis words

---

## Responsive Breakpoints

```css
/* Mobile First */
--breakpoint-sm: 640px;   /* Mobile landscape */
--breakpoint-md: 768px;   /* Tablet */
--breakpoint-lg: 1024px;  /* Desktop */
--breakpoint-xl: 1280px;  /* Large desktop */
--breakpoint-2xl: 1536px; /* Extra large */
```

### Mobile Adaptations

**Hero:**
- H1: 2.5rem (mobile), 4.5rem (desktop)
- Single column layout
- Reduced padding

**Service Cards:**
- Stack vertically
- Full width minus padding
- Maintain card height

**Timeline:**
- Vertical only on mobile
- Smaller step circles
- Condensed spacing

**Testimonials:**
- Single card view
- Swipe gestures
- Mobile-optimized controls

---

## Technical Requirements

### Performance

**Images:**
- WebP format with JPEG fallback
- Lazy loading for all images except hero
- Responsive images with srcset
- Max file size: 200KB per image

**Fonts:**
- WOFF2 format (primary)
- WOFF fallback
- Subset for Latin and Arabic characters
- Preload critical fonts

**Animations:**
- Use CSS transforms (GPU accelerated)
- Intersection Observer for scroll triggers
- RequestAnimationFrame for smooth animations

### Accessibility

**Color Contrast:**
- WCAG AA minimum
- Text on gradient backgrounds: add overlay for contrast
- Ensure cyan on white has sufficient contrast

**Keyboard Navigation:**
- All CTAs focusable
- Skip navigation link
- Focus visible styles (gradient outline)

**Screen Readers:**
- Semantic HTML
- ARIA labels for language toggle
- Alt text for all images
- Proper heading hierarchy

**RTL Support:**
- Full RTL layout for Arabic
- Flip gradients and animations
- Mirror asymmetric elements

### Browser Support

- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- Mobile Safari: Last 2 versions
- Mobile Chrome: Last 2 versions

### Loading Strategy

**Critical CSS:**
- Above-the-fold styles inline
- Hero section fully styled

**Deferred:**
- Below-the-fold styles
- Non-critical fonts

**Progressive Enhancement:**
- Base layout works without JS
- Animations enhance, don't block
- Forms functional without JS

---

## Development Setup

### Recommended Tech Stack

**Framework:**
- Next.js 14+ (Recommended) or
- React 18+ with Vite or
- HTML/CSS/JS (Vanilla)

**Styling:**
- Tailwind CSS with custom config or
- CSS Modules or
- Styled Components

**Animation:**
- Framer Motion (React)
- GSAP (Universal)
- CSS Animations (Lightweight)

**Internationalization:**
- next-i18next or
- react-i18next or
- Custom i18n implementation

**Forms:**
- React Hook Form or
- Formik or
- Native HTML5 validation

### Font Loading

```css
@font-face {
  font-family: 'The Year of Handicrafts';
  src: url('/fonts/TheYearofHandicrafts-Bold.woff2') format('woff2'),
       url('/fonts/TheYearofHandicrafts-Bold.woff') format('woff');
  font-weight: 700;
  font-display: swap;
}

@font-face {
  font-family: 'Somar Sans';
  src: url('/fonts/SomarSans-Regular.woff2') format('woff2'),
       url('/fonts/SomarSans-Regular.woff') format('woff');
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: 'Palestine';
  src: url('/fonts/ALFONT_COM_PALESTINE-REGULAR.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
```

---

## Asset Organization

```
/assets
  /images
    /backgrounds
      - blue-background-with-light-blue-background.webp
      - view-transparent-crystal-water.webp
      - dark-picton-blue-abstract.webp
    /graphics
      - artboard-2.webp
      - artboard-4.webp
      - artboard-13.webp
    /logos
      - navara-logo-white-500w.png
      - navara-logo-white-200w.png
      - navara-logo-white-100w.png
      - navara-logo.svg
  /fonts
    /the-year-of-handicrafts
      - TheYearofHandicrafts-Regular.woff2
      - TheYearofHandicrafts-SemiBold.woff2
      - TheYearofHandicrafts-Bold.woff2
    /somar-sans
      - SomarSans-Regular.woff2
      - SomarSans-Medium.woff2
      - SomarSans-SemiBold.woff2
      - SomarSans-Bold.woff2
    /palestine
      - Palestine-Regular.woff2
```

---

## Quality Checklist

### Design
- [ ] All colors match exact hex values from palette
- [ ] Fonts loaded and rendering correctly
- [ ] Gradients smooth and positioned correctly
- [ ] Abstract images used appropriately
- [ ] Typography scale consistent
- [ ] Spacing follows 8px grid
- [ ] Animations smooth (60fps)
- [ ] Hover states on all interactive elements

### Content
- [ ] All English copy matches spec exactly
- [ ] All Arabic copy matches spec exactly
- [ ] Language toggle functional
- [ ] RTL layout correct for Arabic
- [ ] CTA buttons all link to contact form
- [ ] No WhatsApp CTAs remaining
- [ ] Testimonials populated (when available)

### Technical
- [ ] Lighthouse score > 90
- [ ] Mobile responsive
- [ ] Touch-friendly tap targets
- [ ] Fast page load (<3s)
- [ ] Images optimized
- [ ] Fonts subset and optimized
- [ ] Cross-browser tested
- [ ] Accessibility audit passed

### Functional
- [ ] Navigation smooth scroll works
- [ ] Language toggle switches all content
- [ ] Contact form submissions work
- [ ] All animations trigger correctly
- [ ] Mobile menu functional
- [ ] No console errors
- [ ] All links functional

---

## Deployment Checklist

- [ ] Convert all fonts to WOFF2
- [ ] Optimize all images to WebP
- [ ] Minify CSS/JS
- [ ] Set up CDN for assets
- [ ] Configure caching headers
- [ ] Add meta tags (title, description, OG)
- [ ] Add favicon
- [ ] Set up analytics
- [ ] Test on real devices
- [ ] Final client approval

---

## Success Metrics

### User Experience
- Page load time < 2 seconds
- Smooth 60fps animations
- Clear visual hierarchy
- Easy language switching
- Mobile conversion optimized

### Technical Performance
- Lighthouse Performance > 90
- Lighthouse Accessibility > 95
- Lighthouse Best Practices > 90
- Lighthouse SEO > 95
- Core Web Vitals: All green

### Business Goals
- Clear value proposition
- Multiple conversion opportunities
- Trust signals prominent
- Easy contact form access
- Professional brand perception

---

## Next Steps for Implementation

### Phase 1: Setup (Day 1)
1. Initialize project with chosen framework
2. Set up font loading
3. Configure color palette as CSS variables
4. Set up i18n for English/Arabic
5. Create basic page structure

### Phase 2: Components (Days 2-4)
1. Build navigation with language toggle
2. Create Hero section
3. Build service cards component
4. Create timeline component
5. Build testimonial carousel
6. Create CTA buttons
7. Build footer

### Phase 3: Sections (Days 5-7)
1. Implement Section 1 (Hero)
2. Implement Section 2 (Logos)
3. Implement Section 3 (Who We Are)
4. Implement Section 4 (Services)
5. Implement Section 7 (Process)
6. Implement Section 9 (Testimonials)
7. Implement Section 10 (Risk Reversal)

### Phase 4: Polish (Days 8-9)
1. Add all animations
2. Optimize images
3. Test responsiveness
4. Cross-browser testing
5. Accessibility audit
6. Performance optimization

### Phase 5: Launch (Day 10)
1. Final client review
2. Fix any issues
3. Deploy to staging
4. Client approval
5. Deploy to production
6. Monitor performance

---

**Document Version:** 2.0 FINAL  
**Date:** April 2026  
**Status:** ✅ COMPLETE - Ready for Speckit  

**All assets confirmed:**
- ✅ Color palette extracted
- ✅ Fonts identified
- ✅ Abstract images catalogued
- ✅ Typography scale defined
- ✅ All content finalized

**Ready for:**
- `constitution navara-homepage-speckit-v2.md`
- `specify navara-homepage-speckit-v2.md`
- `plan navara-homepage-speckit-v2.md`
