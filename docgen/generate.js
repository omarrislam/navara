const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  PageBreak, HorizontalPositionAlign, VerticalPositionAlign,
} = require('docx')
const fs = require('fs')

// ─── helpers ────────────────────────────────────────────────────────────────
const H1 = (text) => new Paragraph({
  text, heading: HeadingLevel.HEADING_1,
  spacing: { before: 400, after: 200 },
})
const H2 = (text) => new Paragraph({
  text, heading: HeadingLevel.HEADING_2,
  spacing: { before: 300, after: 160 },
})
const H3 = (text) => new Paragraph({
  text, heading: HeadingLevel.HEADING_3,
  spacing: { before: 200, after: 120 },
})
const Body = (text, opts = {}) => new Paragraph({
  children: [new TextRun({ text, size: 22, font: 'Calibri', ...opts })],
  spacing: { after: 120 },
})
const Bold = (text) => new Paragraph({
  children: [new TextRun({ text, bold: true, size: 22, font: 'Calibri' })],
  spacing: { after: 80 },
})
const Bullet = (text) => new Paragraph({
  children: [new TextRun({ text, size: 22, font: 'Calibri' })],
  bullet: { level: 0 },
  spacing: { after: 80 },
})
const Sub = (label, value) => new Paragraph({
  children: [
    new TextRun({ text: label + ': ', bold: true, size: 22, font: 'Calibri' }),
    new TextRun({ text: value, size: 22, font: 'Calibri' }),
  ],
  spacing: { after: 80 },
})
const Divider = () => new Paragraph({
  children: [new TextRun({ text: '─────────────────────────────────────────────────', color: 'AAAAAA', size: 18 })],
  spacing: { before: 200, after: 200 },
})
const Spacer = () => new Paragraph({ text: '', spacing: { after: 160 } })
const SectionBanner = (text) => new Paragraph({
  children: [new TextRun({ text: `  ${text}  `, bold: true, size: 28, color: 'FFFFFF', font: 'Calibri' })],
  shading: { type: ShadingType.SOLID, color: '060078' },
  alignment: AlignmentType.LEFT,
  spacing: { before: 400, after: 200 },
})
const SubBanner = (text) => new Paragraph({
  children: [new TextRun({ text: `  ${text}  `, bold: true, size: 22, color: 'FFFFFF', font: 'Calibri' })],
  shading: { type: ShadingType.SOLID, color: '3322cc' },
  alignment: AlignmentType.LEFT,
  spacing: { before: 200, after: 120 },
})
const LangBanner = (text) => new Paragraph({
  children: [new TextRun({ text: `  ${text}  `, bold: true, size: 20, color: '060078', font: 'Calibri' })],
  shading: { type: ShadingType.SOLID, color: 'E8F4FD' },
  alignment: AlignmentType.LEFT,
  spacing: { before: 160, after: 80 },
})

// ─── document children ──────────────────────────────────────────────────────
const children = [

  // ═══════════════════════════════════════════════════════════════════════════
  // COVER
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({
    children: [new TextRun({ text: 'NAVARA WEBSITE', bold: true, size: 56, font: 'Calibri', color: '060078' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 800, after: 200 },
  }),
  new Paragraph({
    children: [new TextRun({ text: 'Homepage Content & Design Reference', size: 32, font: 'Calibri', color: '3322cc' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
  }),
  new Paragraph({
    children: [new TextRun({ text: 'English + Arabic · Section-by-Section', size: 24, font: 'Calibri', color: '6b7280' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 600 },
  }),
  Divider(),

  // DESIGN SYSTEM
  H1('DESIGN SYSTEM OVERVIEW'),
  H2('Typography'),
  Sub('Display / Headlines', '"The Year of Handicrafts" (font-handicrafts) — weights: Regular 400, Medium 500, SemiBold 600, Bold 700, Black 900'),
  Sub('Body / UI', '"Somar Sans" (font-somar) — bilingual Latin + Arabic, weights: Regular 400, Medium 500, SemiBold 600, Bold 700'),
  Sub('Arabic fallback', '"Palestine" (font-palestine) — Arabic-specific glyphs, Regular 400'),
  Spacer(),
  H2('Color Palette'),
  Sub('Primary Dark Blue', '#060078 — main brand dark background'),
  Sub('Primary Cyan', '#03c9e0 — accent, highlights, interactive elements'),
  Sub('Secondary Purple', '#52379f — subtle violet touch'),
  Sub('Gradient Pink', '#ffa5cd — gradient accent on hero button'),
  Sub('BG Light', '#f8f9fa — light section backgrounds (FAQ)'),
  Sub('Text Gray', '#6b7280 — body copy on light backgrounds'),
  Sub('White', '#FFFFFF — text/elements on dark backgrounds'),
  Spacer(),
  H2('Key Gradients'),
  Sub('Brand gradient', 'linear-gradient(135deg, #060078, #3322cc, #03c9e0)'),
  Sub('Hero button', 'linear-gradient(to right, #0044ff, #3322cc, #bb33aa)'),
  Sub('Services section bg', 'linear-gradient(155deg, #060078, #0e0050, #1a0a6e)'),
  Sub('Testimonials bg', 'linear-gradient(160deg, #f5f7ff, #ffffff, #fdf5fb)'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 1. NAVBAR
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 1 — NAVBAR'),
  Sub('Component file', 'frontend/src/components/layout/Navbar.jsx'),
  Sub('Position', 'Fixed top, full-width, z-index 1000'),
  Sub('Background', 'Transparent → bg-primary-dark-blue/90 with backdrop-blur on scroll'),
  Spacer(),

  H2('Structure'),
  Bullet('Logo — links to "/" (navara-logo-icon.png, 44px height)'),
  Bullet('Desktop nav links — 6 links with animated slide-up hover effect + underline wipe'),
  Bullet('Language toggle button — switches EN ↔ AR, updates dir attribute on <html>'),
  Bullet('CTA button — "Book a Call" ghost pill (border-white/40, hover fills white)'),
  Bullet('Mobile hamburger — slides in panel from end-edge with staggered link animations'),
  Bullet('Scroll progress bar — 0.5px cyan line at bottom, scaleX driven by scrollYProgress'),
  Spacer(),

  H2('Typography'),
  Sub('Nav links', 'font-somar, font-medium'),
  Sub('CTA button', 'font-somar, font-semibold, text-sm'),
  Sub('Language toggle', 'font-somar, font-medium, text-sm'),
  Spacer(),

  H2('Animations'),
  Bullet('Nav height: 72px → 52px compressed on scroll via useSpring'),
  Bullet('Nav gap: 32px → 10px compressed on scroll via useSpring'),
  Bullet('Link hover: text slides up/down (100% translateY), underline wipes from start edge'),
  Bullet('Mobile panel: slides in from end-edge with AnimatePresence'),
  Bullet('Mobile links: stagger 0.07s each'),
  Spacer(),

  H2('English Content'),
  LangBanner('English'),
  Sub('Links', 'Services · About · Industries · How We Work · FAQs · Contact'),
  Sub('CTA button', 'Book a Call'),
  Sub('Lang toggle', 'AR (shows when in EN mode)'),
  Spacer(),

  H2('Arabic Content'),
  LangBanner('Arabic (RTL)'),
  Sub('Links', 'الخدمات · من نحن · القطاعات · كيف نعمل · الأسئلة الشائعة · تواصل معنا'),
  Sub('CTA button', 'احجز مكالمة'),
  Sub('Lang toggle', 'EN (shows when in AR mode)'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. HERO
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 2 — HERO SECTION'),
  Sub('Component file', 'frontend/src/components/ui/HeroSection.jsx'),
  Sub('Height', 'min-h-screen, flex items-center'),
  Sub('Background', 'Video (/brand/Animate_this_photo.mp4) + dark blue gradient overlay'),
  Spacer(),

  H2('Structure'),
  Bullet('Background video — autoPlay, loop, muted, playsInline, object-cover'),
  Bullet('Overlay — linear-gradient(155deg, rgba(6,0,120,0.92), rgba(14,0,80,0.88), rgba(26,10,110,0.92))'),
  Bullet('Secondary radial blue tint overlay'),
  Bullet('Eyebrow text — small uppercase label above H1'),
  Bullet('H1 — 3 lines with +30% and "90 Days" highlighted in cyan gradient text'),
  Bullet('Subheadline — uppercase tracking wide'),
  Bullet('LiquidGasCTAButton — animated blob button with 3 floating wisps'),
  Bullet('CTA subtext — small caption below button'),
  Spacer(),

  H2('Typography'),
  Sub('Eyebrow', 'font-somar, font-medium, text-white/70, uppercase, tracking-[0.18em], clamp(0.75rem, 1.3vw, 0.88rem)'),
  Sub('H1', 'font-handicrafts, font-black, clamp(2.2rem, 4.2vw, 2.8rem), lineHeight 1.1'),
  Sub('H1 highlights (+30% / 90 Days)', 'Cyan gradient: linear-gradient(135deg, #03c9e0, #a8f0ff), background-clip text'),
  Sub('Subheadline', 'font-somar, font-semibold, text-white/75, uppercase, tracking-[0.08em], clamp(0.8rem, 1.4vw, 0.97rem)'),
  Sub('CTA button', 'font-somar, font-bold, text-white, whitespace-nowrap'),
  Sub('CTA subtext', 'font-somar, text-white/55, uppercase, tracking-[0.1em], clamp(0.72rem, 1.1vw, 0.82rem)'),
  Spacer(),

  H2('CTA Button Detail'),
  Sub('Background', 'linear-gradient(to right, #0044ff, #3322cc, #bb33aa)'),
  Sub('Shape', 'rounded-full, px 2.8rem, py 1.1rem, minHeight 52px'),
  Sub('Border', '1px solid rgba(255,255,255,0.22)'),
  Sub('Box shadow', '0 8px 32px rgba(0,50,255,0.35), inset 0 1px 0 rgba(255,255,255,0.18)'),
  Sub('Hover', 'scale 1.03, brightness 1.1'),
  Sub('Wisps', '3 animated blob shapes inside button (violet wisp, pink wisp, center gloss)'),
  Spacer(),

  H2('Animations'),
  Bullet('Eyebrow: fadeIn + y:16→0, delay 0.3s'),
  Bullet('H1: fadeIn + y:28→0, delay 0.5s'),
  Bullet('Subheadline: fadeIn + y:16→0, delay 0.75s'),
  Bullet('CTA: fadeIn + scale 0.95→1, delay 0.95s'),
  Bullet('Button wisps: infinite organic blob morph (8s, 7s, 6s cycles)'),
  Spacer(),

  H2('English Content'),
  LangBanner('English'),
  Sub('Eyebrow', 'For Ecommerce & Service Businesses in Egypt & Saudi Arabia'),
  Sub('H1 line 1', 'Turn Your Marketing Spend Into'),
  Sub('H1 line 2', '+30% More Revenue in 90 Days with our'),
  Sub('H1 line 3', 'Completely Done-For-You Growth System'),
  Sub('Subheadline', 'More orders, more customers, more revenue, without risking your budget or time on guesswork'),
  Sub('CTA button', 'Book a free consultation call'),
  Sub('CTA subtext', "We'll show you exactly what's holding your growth back"),
  Spacer(),

  H2('Arabic Content'),
  LangBanner('Arabic (RTL)'),
  Sub('Eyebrow', 'لأصحاب المتاجر والخدمات في مصر والسعودية'),
  Sub('H1 line 1', 'حوّل نفس ميزانيتك التسويقية إلى'),
  Sub('H1 line 2', 'زيادة 30٪ او اكثر في إيراداتك خلال 90 يوم'),
  Sub('H1 line 3', 'بنظام نمو مصمم بالكامل خصيصًا لمشروعك'),
  Sub('Subheadline', 'طلبات اكتر، حجوزات اكتر، وعائد اكبر، بدون مخاطرة بفلوس او وقت'),
  Sub('CTA button', 'احجز استشارتك المجانيه دلوقتي'),
  Sub('CTA subtext', 'في اقل من ساعه ، هتكتشف بالظبط ناقصك ايه علشان تعلي ايراداتك'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. PLATFORM LOGOS
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 3 — PLATFORM LOGOS (MARQUEE)'),
  Sub('Component file', 'frontend/src/components/ui/PlatformLogos.jsx / LogosMarquee.jsx'),
  Sub('Background', 'White'),
  Spacer(),

  H2('Structure'),
  Bullet('"Trusted by" heading — centered, above the marquee'),
  Bullet('Infinite scrolling marquee strip — CSS animation (marqueeScroll, 30s linear infinite)'),
  Bullet('Logos from mockDashboard.js — client favicons fetched from Google S2 favicon API'),
  Bullet('10 client logos + 2 partner badges (Google Ads, Meta Business)'),
  Bullet('Marquee pauses on hover (CSS animation-play-state: paused)'),
  Spacer(),

  H2('Typography'),
  Sub('"Trusted by" heading', 'font-somar, font-semibold, text-primary-cyan, uppercase, tracking-[0.2em]'),
  Spacer(),

  H2('English Content'),
  LangBanner('English'),
  Sub('Heading', 'Trusted by'),
  Sub('Logos shown', 'Nike · Samsung · IKEA · Uber · Noon · Talabat · Carrefour · Spotify · Zara · Amazon + Google Ads Partner · Meta Business Partner'),
  Spacer(),

  H2('Arabic Content'),
  LangBanner('Arabic'),
  Sub('Heading', 'موثوق بنا'),
  Sub('Logos shown', 'Same logos (no translation needed for icons)'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. WHO WE ARE
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 4 — WHO WE ARE'),
  Sub('Component file', 'frontend/src/components/ui/WhoWeAreSection.jsx'),
  Sub('Background', 'White (bg-white)'),
  Sub('Layout', 'Two-column on desktop (phone mockup left, content right), stacks on mobile'),
  Spacer(),

  H2('Structure'),
  SubBanner('Left Column — Phone Mockup Frame'),
  Bullet('Rotating conic-gradient border (.frame-glow) — cyan → pink → purple → dark blue cycle'),
  Bullet('Ambient halo — blurred version of same gradient behind frame'),
  Bullet('Dark inner frame — gradient background #0e0050 → #060078 → #1a0a6e'),
  Bullet('Abstract fill image — /brand/AbstractBG/ab1.webp at 35% opacity, screen blend'),
  Bullet('Bottom gradient fade — dark overlay'),
  Bullet('Logo pill — "Navara Growth" with cyan dot, frosted glass style'),
  Bullet('+30% metric — large gradient text (cyan → white → pink), "avg. revenue increase" subtitle'),
  Bullet('3 stat pills — Clients: 50+, Countries: 3, Avg. ROAS: 4.2× (frosted glass)'),
  Spacer(),
  SubBanner('Right Column — Text Content'),
  Bullet('Eyebrow — "Who are we?" / "مين إحنا؟"'),
  Bullet('H2 — main headline (2 lines via \\n)'),
  Bullet('4 content blocks — numbered icon (01-04) + title + 2-line clamped body'),
  Spacer(),

  H2('Typography'),
  Sub('Eyebrow', 'font-somar, font-semibold, text-primary-cyan, uppercase, tracking-[0.2em], text-sm'),
  Sub('H2', 'font-handicrafts, font-bold, text-primary-dark-blue, clamp(1.75rem, 3.5vw, 2.75rem)'),
  Sub('Block title', 'font-somar, font-semibold, text-primary-dark-blue, clamp(0.95rem, 1.6vw, 1.15rem)'),
  Sub('Block body', 'font-somar, text-text-gray, clamp(0.85rem, 1.2vw, 0.95rem), 2-line clamp'),
  Sub('Number badges', 'font-handicrafts, font-bold, text-white, text-sm, gradient background'),
  Sub('+30% metric', 'font-handicrafts, font-black, clamp(4rem, 15vw, 5rem), gradient text'),
  Spacer(),

  H2('Animations'),
  Bullet('Phone frame: fadeLeft (x: -40→0) on scroll into view'),
  Bullet('Frame border: continuous 5s rotation (frame-spin CSS animation)'),
  Bullet('Blocks: stagger 0.1s each, fadeUp'),
  Spacer(),

  H2('English Content'),
  LangBanner('English'),
  Sub('Eyebrow', 'Who are we?'),
  Sub('Headline', 'The Marketing Partner That Grows Your Business\nNot Just Your Engagement numbers'),
  Sub('Block 1 title', "We don't \"run your ads,\" we build your growth system"),
  Sub('Block 1 body', 'Every creative, every campaign, every strategy decision connects back to one goal: More customers, more revenue. Not more impressions on a report.'),
  Sub('Block 2 title', 'You get one partner who sees the whole picture'),
  Sub('Block 2 body', 'Not a content team, a media buyer, and an account manager who never talk to each other. One Project Manager. One unified strategy.'),
  Sub('Block 3 title', "We don't start with execution, we start with diagnosis"),
  Sub('Block 3 body', 'Before we build anything, we map exactly where your growth is stuck and why.'),
  Sub('Block 4 title', 'We only win when you win'),
  Sub('Block 4 body', 'No long contracts that trap you. No vague KPIs. One clear revenue target, agreed on day one.'),
  Spacer(),

  H2('Arabic Content'),
  LangBanner('Arabic (RTL)'),
  Sub('Eyebrow', 'مين إحنا؟'),
  Sub('Headline', 'الشريك التسويقي اللي بينمّي مشروعك\nمش بس أرقام التفاعل'),
  Sub('Block 1 title', 'إحنا مش بنشغّل إعلاناتك، إحنا بنبني نظام نموّك'),
  Sub('Block 1 body', 'كل محتوى، وكل حملة، وكل قرار استراتيجي بيرجع لهدف واحد: عملاء أكتر وإيراد أكبر.'),
  Sub('Block 2 title', 'بتاخد شريك واحد بيشوف الصورة كاملة'),
  Sub('Block 2 body', 'مش فريق محتوى وmedia buyer ومدير حساب مبيتكلموش مع بعض. مدير مشروع واحد. استراتيجية واحدة موحدة.'),
  Sub('Block 3 title', 'إحنا مش بنبدأ بالتنفيذ، بنبدأ بالتشخيص'),
  Sub('Block 3 body', 'قبل ما نبني أي حاجة، بنحدد بالظبط فين نموّك واقف وليه.'),
  Sub('Block 4 title', 'إحنا بنكسب لما انت تكسب'),
  Sub('Block 4 body', 'لا عقود طويلة بتحبسك. لا KPIs مبهمة. هدف إيراد واضح واحد، متفق عليه من أول يوم.'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 5. SERVICES CARDS
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 5 — OUR SERVICES (3-CARD GRID)'),
  Sub('Component file', 'frontend/src/components/ui/ServicesCards.jsx'),
  Sub('Background', 'linear-gradient(155deg, #060078, #0e0050, #1a0a6e)'),
  Sub('Layout', '3-column grid on desktop (md:grid-cols-3), stacks on mobile'),
  Spacer(),

  H2('Structure'),
  Bullet('Eyebrow — uppercase label above section heading'),
  Bullet('H2 — section heading'),
  Bullet('3 TiltCard components — 3D interactive cards'),
  Bullet('Bottom CTA text + button'),
  Spacer(),
  SubBanner('TiltCard Component'),
  Bullet('3D tilt effect on hover — rotateX/rotateY via useSpring (stiffness 280, damping 26), up to ±16°'),
  Bullet('Mouse-tracking radial spotlight — radial-gradient circle 220px follows cursor'),
  Bullet('Accent top bar — 1px gradient strip (each card has unique gradient)'),
  Bullet('Abstract background image — low opacity (7%) abstract texture per card'),
  Bullet('CountUpNumber — animated count from 0→N on scroll into view'),
  Bullet('Card title — colored with card accent color'),
  Bullet('Card body — white/70 description'),
  Bullet('CTA button — gradient pill, "Get started" / "ابدأ الآن"'),
  Spacer(),

  H2('Card Accent Colors & Gradients'),
  Sub('Card 1 accent', '#03c9e0 (cyan), gradient: #060078 → #3322cc, abstract: ab3.webp'),
  Sub('Card 2 accent', '#ffa5cd (pink), gradient: #3322cc → #03c9e0, abstract: ab4.webp'),
  Sub('Card 3 accent', '#a8f0ff (light blue), gradient: #060078 → #03c9e0, abstract: ab1.webp'),
  Spacer(),

  H2('Typography'),
  Sub('Eyebrow', 'font-somar, font-semibold, text-primary-cyan, uppercase, tracking-[0.2em], text-sm'),
  Sub('H2', 'font-handicrafts, font-bold, text-white, clamp(2rem, 4vw, 3rem)'),
  Sub('Card number', 'font-handicrafts, font-black, clamp(3rem, 5vw, 4.5rem), gradient text'),
  Sub('Card title', 'font-somar, font-bold, accent-colored, clamp(1.15rem, 2vw, 1.4rem)'),
  Sub('Card body', 'font-somar, text-white/70, clamp(0.88rem, 1.3vw, 0.97rem)'),
  Sub('Card CTA', 'font-somar, font-semibold, text-white, text-sm, gradient background'),
  Sub('Bottom CTA text', 'font-somar, text-white/50'),
  Sub('Bottom CTA button', 'font-somar, font-semibold, text-white, gradient: #060078 → #3322cc → #03c9e0'),
  Spacer(),

  H2('Animations'),
  Bullet('Cards: stagger fade-up on scroll (0.15s between cards)'),
  Bullet('Card hover: 3D tilt via mouse position tracking'),
  Bullet('Spotlight: radial gradient follows mouse cursor inside card'),
  Bullet('Border glow: box-shadow on hover'),
  Bullet('Number: count-up animation when card enters viewport'),
  Bullet('Bottom CTA: fade-up on scroll'),
  Spacer(),

  H2('English Content'),
  LangBanner('English'),
  Sub('Eyebrow', 'Our Services'),
  Sub('Heading', 'Three Ways We Grow Your Revenue'),
  Sub('Card 1 title', 'Brand Presence'),
  Sub('Card 1 body', 'For businesses building a brand that earns trust before the sale. Monthly content strategy, design, motion, and social presence, planned around your business goals and delivered consistently, every single month.'),
  Sub('Card 2 title', 'Demand Generation'),
  Sub('Card 2 body', 'For businesses that need paying customers immediately. Meta and Google campaigns built around your offer, launched in 14 days, optimized weekly until the numbers move.'),
  Sub('Card 3 title', 'Growth Partner 360'),
  Sub('Card 3 body', 'For businesses that want everything running as one system. Brand, content, paid ads, and strategy, managed by one team, coordinated by one PM, accountable to one revenue target.'),
  Sub('Card CTA', 'Get started'),
  Sub('Bottom text', "Still can't decide? Let's chat and help you pick"),
  Sub('Bottom button', 'Book a free consultation call'),
  Spacer(),

  H2('Arabic Content'),
  LangBanner('Arabic (RTL)'),
  Sub('Eyebrow', 'خدماتنا'),
  Sub('Heading', 'ثلاث طرق بنزوّد بيها إيراداتك'),
  Sub('Card 1 title', 'إدارة الحضور الرقمي'),
  Sub('Card 1 body', 'للشركات اللي بتبني علامة تجارية بتكسب ثقة قبل البيع. استراتيجية محتوى شهرية وتصميم وموشن وحضور على السوشيال، مخطط حول أهداف أعمالك ومتسلّم باستمرار.'),
  Sub('Card 2 title', 'التسويق الأدائي'),
  Sub('Card 2 body', 'للشركات اللي محتاجة عملاء بيدفعوا فلوس فوراً. حملات ميتا وجوجل مبنية حول عرضك، بتنطلق في 14 يوم، بتتحسن أسبوعياً لحد ما الأرقام تتحرك.'),
  Sub('Card 3 title', 'إدارة النمو المتكاملة'),
  Sub('Card 3 body', 'للشركات اللي عايزة كل حاجة تشتغل كنظام واحد. العلامة التجارية والمحتوى والإعلانات المدفوعة والاستراتيجية، مُدارة من فريق واحد.'),
  Sub('Card CTA', 'ابدأ الآن'),
  Sub('Bottom text', 'لسه مش قادر تحدد؟ تكلمنا وهنساعدك تختار'),
  Sub('Bottom button', 'احجز استشارتك المجانيه دلوقتي'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 6. PROCESS TIMELINE
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 6 — FROM FIRST CALL TO FIRST RESULTS (PROCESS TIMELINE)'),
  Sub('Component file', 'frontend/src/components/ui/ProcessTimeline.jsx'),
  Sub('Background', 'White (bg-white)'),
  Sub('Layout', '5-column grid on desktop, vertical stack on mobile'),
  Spacer(),

  H2('Structure'),
  Bullet('H2 — section heading'),
  Bullet('Subheading — italic subtitle'),
  Bullet('Desktop: 5 numbered circles connected by horizontal gradient line'),
  Bullet('Mobile: vertical stack of circles + connecting lines'),
  Bullet('Each step: circle (80px) with 2-digit number, title, description'),
  Bullet('Connector: animated gradient line (scaleX 0→1 on scroll)'),
  Bullet('CTA button at bottom'),
  Spacer(),

  H2('Circle & Connector Design'),
  Sub('Circle background', 'linear-gradient(135deg, #060078, #3322cc, #03c9e0)'),
  Sub('Circle size desktop', '80×80px rounded-full, border-4 border-white, shadow-lg'),
  Sub('Circle size mobile', '64×64px'),
  Sub('Connector (desktop)', 'bg-gradient-to-r from-[#060078] via-[#3322cc] to-[#03c9e0] (RTL reverses direction)'),
  Sub('Mobile connector', 'Vertical 4px wide gradient line between circles'),
  Spacer(),

  H2('Typography'),
  Sub('H2', 'font-handicrafts, font-bold, text-primary-dark-blue, clamp(2rem, 4vw, 3rem)'),
  Sub('Subheading', 'font-somar, text-text-gray'),
  Sub('Step number', 'font-handicrafts, font-bold, text-white, text-3xl (desktop) / text-2xl (mobile)'),
  Sub('Step title', 'font-somar, font-bold, text-primary-dark-blue, clamp(1rem, 1.5vw, 1.25rem)'),
  Sub('Step description', 'font-somar, text-text-gray, clamp(0.875rem, 1.2vw, 1rem)'),
  Sub('CTA button', 'font-somar, font-semibold, text-white, gradient: #060078 → #3322cc → #03c9e0'),
  Spacer(),

  H2('Animations'),
  Bullet('Connector line: scaleX 0→1 animated on scroll (1s duration, delay 0.3s)'),
  Bullet('Circles: scale 0.5→1 + fadeIn on scroll (stagger 0.15s each)'),
  Bullet('Step content: y:20→0 + fadeIn on scroll'),
  Bullet('Mobile steps: slide in from start edge'),
  Spacer(),

  H2('English Content'),
  LangBanner('English'),
  Sub('Heading', 'From First Call to First Results'),
  Sub('Subheading', "Here's Exactly What Happens…"),
  Sub('Step 1', 'Discovery — We start with your business not your ad account. Where you are, where you want to go, and what\'s actually blocking your growth right now.'),
  Sub('Step 2', 'Recommendation — We tell you exactly which package fits your situation and why. No upselling. No guesswork. Just the right system for where you are.'),
  Sub('Step 3', 'Planning — Your full growth plan, built, reviewed, and approved before anything goes live.'),
  Sub('Step 4', 'Execution — We execute. You run your business. Campaigns go live, content ships, and your PM keeps everything moving.'),
  Sub('Step 5', 'Reporting & Optimization — Every month we review what worked, what didn\'t, and what gets sharper next cycle.'),
  Sub('CTA', 'Book a free consultation call'),
  Spacer(),

  H2('Arabic Content'),
  LangBanner('Arabic (RTL)'),
  Sub('Heading', 'من أول مكالمة لأول نتيجة'),
  Sub('Subheading', 'إليك بالظبط اللي هيحصل...'),
  Sub('Step 1', 'الاكتشاف — بنبدأ بمشروعك مش بحساباتك الإعلانية.'),
  Sub('Step 2', 'التوصية — بنقولك بالظبط أنهي نظام يناسب وضعك وليه.'),
  Sub('Step 3', 'التخطيط — خطة نموّك الكاملة, متبنية ومراجعة ومعتمدة قبل ما أي حاجة تنزل.'),
  Sub('Step 4', 'التنفيذ — إحنا بننفّذ. انت بتشغّل مشروعك.'),
  Sub('Step 5', 'التقارير والتحسين — كل شهر بنراجع إيه اللي اشتغل وإيه اللي ما اشتغلش.'),
  Sub('CTA', 'احجز استشارتك المجانيه دلوقتي'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 7. TESTIMONIALS
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 7 — TESTIMONIALS CAROUSEL'),
  Sub('Component file', 'frontend/src/components/ui/TestimonialsCarousel.jsx'),
  Sub('Background', 'linear-gradient(160deg, #f5f7ff, #ffffff, #fdf5fb) — light pastel'),
  Sub('Data source', 'mockDashboard.js TESTIMONIALS (all 4 published) — static EN content'),
  Spacer(),

  H2('Structure'),
  Bullet('Section header: 5-star rating pill (yellow, 4.9/5) + H2 + subheading'),
  Bullet('Carousel track: overflow-hidden with spring-animated translateX'),
  Bullet('Desktop: 3 cards visible, mobile: 1, tablet: 2'),
  Bullet('VideoCard component per testimonial'),
  Bullet('Arrows: ChevronLeft (previous) + ChevronRight (next), positioned -start-5 / -end-5'),
  Bullet('Dot navigation: pill-shaped, active expands to 28px width'),
  Bullet('Auto-advance: 4500ms interval, paused on hover/mouseEnter'),
  Spacer(),
  SubBanner('VideoCard Component'),
  Bullet('Video area (56.25% aspect ratio): embedded YouTube iframe OR placeholder gradient'),
  Bullet('Placeholder: #060078 → #52379f → #03c9e0 gradient + play icon + resultsBadge'),
  Bullet('5 yellow stars'),
  Bullet('Quote text — italic, text-text-gray'),
  Bullet('Client avatar: photo or initials circle (gradient bg: #060078 → #52379f)'),
  Bullet('Client name + title'),
  Bullet('Active card: cyan border glow, opacity 1.0 vs 0.7 for inactive'),
  Spacer(),

  H2('Typography'),
  Sub('Rating pill', 'font-somar, font-semibold, text-yellow-700, text-sm'),
  Sub('H2', 'font-handicrafts, font-bold, text-primary-dark-blue, clamp(2rem, 4vw, 3rem)'),
  Sub('Subheading', 'font-somar, text-text-gray'),
  Sub('Quote', 'font-somar, text-text-gray, italic, clamp(0.85rem, 1.3vw, 0.97rem)'),
  Sub('Client name', 'font-somar, font-semibold, text-primary-dark-blue, text-sm'),
  Sub('Client title', 'font-somar, text-text-gray, text-xs'),
  Sub('resultsBadge', 'font-somar, font-semibold, text-white, text-xs, frosted glass'),
  Spacer(),

  H2('Animations'),
  Bullet('Section header: fade-up on scroll'),
  Bullet('Carousel slide: spring animation (stiffness 300, damping 32)'),
  Bullet('Card opacity: 0.7 → 1.0 on active/hover (0.25s ease)'),
  Bullet('RTL direction: translateX sign flips to positive in Arabic'),
  Spacer(),

  H2('English Content'),
  LangBanner('English'),
  Sub('Heading', 'This Is What Growth Looks Like'),
  Sub('Subheading', 'What Our Clients Actually Say'),
  Sub('Rating label', 'from our clients'),
  Sub('Card 1', 'Dr. Sara K., CEO, Clinica Pro — "Navara brought real structure to our monthly operations..."'),
  Sub('Card 2', 'Mohamed Karim, Founder, FreshMart — "What set Navara apart was how quickly they understood our brand..."'),
  Sub('Card 3', 'Tariq Al-Amri, Marketing Director, TechNova Solutions — "Working with Navara on our KSA launch..."'),
  Sub('Card 4', 'Khalid Al-Mansouri, CEO, Al-Mansouri Real Estate — "From zero digital presence to 200+ qualified leads a month..."'),
  Spacer(),

  H2('Arabic Content'),
  LangBanner('Arabic (RTL)'),
  Sub('Heading', 'ده شكل النمو الحقيقي'),
  Sub('Subheading', 'كلام بعض عملائنا'),
  Sub('Rating label', 'من عملائنا'),
  Sub('Note', 'Card content comes from mockDashboard (English) — Arabic versions in ar.json homeV2.testimonials.items for future use when backend is wired'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 8. RISK REVERSAL
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 8 — RISK REVERSAL / GUARANTEE'),
  Sub('Component file', 'frontend/src/components/ui/RiskReversal.jsx'),
  Sub('Background', '#060078 (primary-dark-blue)'),
  Sub('BG texture', '/brand/dark-picton-blue-abstract-creative-background-design.jpg.jpeg at 15% opacity'),
  Sub('Layout', 'Single centered column, max-width 760px content, 1000px outer'),
  Spacer(),

  H2('Structure'),
  Bullet('H2 — section heading (whitespace-nowrap, single line forced)'),
  Bullet('3 body paragraphs — white/80'),
  Bullet('Subheading — uppercase tracking wide'),
  Bullet('Badge — "90-Day Guarantee" pulsing circle (stacked above CTA)'),
  Bullet('CTA button — white pill, hover inverts to dark'),
  Spacer(),
  SubBanner('90-Day Guarantee Badge'),
  Bullet('Circular badge: 96×96px, border-2 border-primary-cyan'),
  Bullet('Background: linear-gradient(135deg, #060078, #0a3a8a)'),
  Bullet('Box shadow: 0 0 28px rgba(3,201,224,0.45) — cyan glow'),
  Bullet('2 pulsing ring animations: scale 1→1.18→1, opacity oscillating'),
  Bullet('Label font: font-somar, font-bold, text-white, text-xs'),
  Bullet('Positioned stacked above the CTA button (flex column, gap-5)'),
  Spacer(),

  H2('Typography'),
  Sub('H2', 'font-handicrafts, font-black, text-white, clamp(1.3rem, 3vw, 2.2rem), whitespace-nowrap'),
  Sub('Body paragraphs', 'font-somar, text-white/80, clamp(0.95rem, 1.4vw, 1.05rem)'),
  Sub('Subheading', 'font-somar, font-bold, text-white, uppercase, tracking-[0.12em], clamp(0.85rem, 1.5vw, 1rem)'),
  Sub('Guarantee condition', 'font-somar, text-primary-cyan, font-semibold, clamp(0.9rem, 1.4vw, 1rem)'),
  Sub('Guarantee promise', 'font-somar, text-white/85, with "90 days" / "completely free" highlighted in cyan font-handicrafts / font-somar bold'),
  Sub('Guarantee tagline', 'font-somar, text-white/55, italic, clamp(0.85rem, 1.3vw, 0.95rem)'),
  Sub('CTA button', 'font-somar, font-semibold, bg-white, text-primary-dark-blue, rounded-full, px-9'),
  Spacer(),

  H2('Animations'),
  Bullet('All elements: fadeUp (y:30→0) on scroll with staggered delays'),
  Bullet('Badge rings: infinite pulse (scale 1→1.18→1, 2.6s, alternating delays)'),
  Spacer(),

  H2('English Content'),
  LangBanner('English'),
  Sub('Heading', 'The Risk Is Ours, The Growth Is Yours'),
  Sub('Para 1', "We'll map exactly where your business is leaking revenue and build your growth plan on the spot."),
  Sub('Para 2', 'Keep the plan. Use it yourself if you want. No commitment, no pressure, no awkward follow-up.'),
  Sub('Para 3', 'Walk away whenever you want, no questions asked.'),
  Sub('Subheading', 'And to make it even safer for you'),
  Sub('Condition', 'If you work with us and don\'t see measurable revenue growth within 90 days'),
  Sub('Promise', 'We work an additional month completely free until you hit your goals. No clauses. No fine print.'),
  Sub('Tagline', "We only make money when you grow. That's not a slogan, it's how we operate."),
  Sub('Badge label', '90-Day Guarantee'),
  Sub('CTA', 'Book a free consultation call'),
  Spacer(),

  H2('Arabic Content'),
  LangBanner('Arabic (RTL)'),
  Sub('Heading', 'المخاطرة علينا، والنمو ليك'),
  Sub('Para 1', 'هنحدد بالظبط فين مشروعك بيخسر إيراد ونبني خطة نموّك على الفور.'),
  Sub('Para 2', 'خد الخطة. استخدمها لوحدك لو حبيت. لا التزام، لا ضغط، لا متابعة محرجة.'),
  Sub('Para 3', 'امشي وقت ما تحب، من غير أي أسئلة.'),
  Sub('Subheading', 'وعلشان يبقى أأمن عليك'),
  Sub('Condition', 'لو اشتغلت معنا ومشفتش نمو إيراد حقيقي خلال 90 يوم'),
  Sub('Promise', 'بنشتغل شهر إضافي مجانًا تمامًا لحد ما توصل لأهدافك. لا بنود، لا حروف صغيرة.'),
  Sub('Tagline', 'إحنا بنكسب بس لما انت تنمو. ده مش شعار، ده إزاي بنشتغل.'),
  Sub('Badge label', 'ضمان 90 يوم'),
  Sub('CTA', 'احجز استشارة مجانية دلوقتي'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 9. FAQ
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 9 — FAQ (FREQUENTLY ASKED QUESTIONS)'),
  Sub('Component file', 'frontend/src/components/ui/FAQAccordion.jsx (inline in Home.jsx)'),
  Sub('Background', '#f8f9fa (bg-light)'),
  Sub('Layout', 'max-width 3xl (768px) centered'),
  Spacer(),

  H2('Structure'),
  Bullet('H2 — "Frequently Asked Questions"'),
  Bullet('FAQAccordion component with 7 items'),
  Bullet('Each item: question row (click to expand) + collapsible answer'),
  Bullet('Animated chevron: rotates 180° when open'),
  Bullet('Height: animated from 0 to auto via AnimatePresence'),
  Spacer(),

  H2('Typography'),
  Sub('H2', 'font-handicrafts, font-semibold, text-primary-dark-blue, clamp(1.5rem, 4vw, 3rem), whitespace-nowrap'),
  Sub('Question', 'font-somar, font-semibold, text-primary-dark-blue'),
  Sub('Answer', 'font-somar, text-text-gray'),
  Spacer(),

  H2('English Questions'),
  LangBanner('English'),
  Bullet('Q1: What kind of businesses does Navara work with?'),
  Bullet('Q2: Do you work on monthly retainers or one-off projects?'),
  Bullet('Q3: Do you show package names publicly on the website?'),
  Bullet('Q4: Is ad spend included in your management fee?'),
  Bullet('Q5: How do we get started?'),
  Bullet('Q6: What makes working with Navara different?'),
  Bullet('Q7: How do we know which service is right for our business?'),
  Spacer(),

  H2('Arabic Questions'),
  LangBanner('Arabic (RTL)'),
  Bullet('س١: ما نوع الشركات التي تعمل معها نافارا؟'),
  Bullet('س٢: هل تعملون بنظام الاشتراك الشهري أم المشاريع الفردية؟'),
  Bullet('س٣: هل تعرضون أسماء الباقات على الموقع؟'),
  Bullet('س٤: هل ميزانية الإعلانات مدرجة في رسوم الإدارة؟'),
  Bullet('س٥: كيف نبدأ؟'),
  Bullet('س٦: ما الذي يجعل العمل مع نافارا مختلفاً؟'),
  Bullet('س٧: كيف نعرف أي خدمة مناسبة لأعمالنا؟'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 10. FOOTER
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  SectionBanner('SECTION 10 — FOOTER'),
  Sub('Component file', 'frontend/src/components/layout/Footer.jsx'),
  Sub('Background', '#060078 (primary-dark-blue)'),
  Sub('Text color', 'gray-400 default, white on headings/interactive'),
  Spacer(),

  H2('Structure'),
  Bullet('BG watermark texture — /brand/ab-texture.png at 5% opacity'),
  Bullet('Wave pattern — /images/wave-pattern-02.png at 5% opacity, top edge'),
  Bullet('Logo watermark — navara-logo-white-200w.png at 7% opacity, pinned end edge'),
  Bullet('4-column grid (lg:grid-cols-4, sm:grid-cols-2, 1 on mobile)'),
  SubBanner('Column 1: Brand'),
  Bullet('Navara white logo (40px)'),
  Bullet('Tagline text'),
  Bullet('Description text'),
  SubBanner('Column 2: Services'),
  Bullet('Brand Presence Management'),
  Bullet('Performance Marketing'),
  Bullet('Integrated Growth Management'),
  Bullet('Creative & Content Execution'),
  Bullet('SEO & Organic Support'),
  SubBanner('Column 3: Company'),
  Bullet('About · Industries · How We Work · Contact'),
  SubBanner('Column 4: Connect'),
  Bullet('WhatsApp — icon + link'),
  Bullet('LinkedIn — icon + link'),
  Bullet('Instagram — icon + link'),
  Bullet('Email — icon + link (hello@navara.com)'),
  Spacer(),
  H2('Bottom Bar'),
  Bullet('Copyright: © 2026 Navara. All rights reserved.'),
  Bullet('Disclaimer: "Ad spend is separate from management fees unless otherwise agreed in writing."'),
  Spacer(),

  H2('Typography'),
  Sub('Column headings', 'font-somar, font-semibold, text-white, text-sm, uppercase, tracking-wider'),
  Sub('Links', 'font-somar, text-sm, text-gray-400, hover:text-primary-cyan'),
  Sub('Tagline', 'font-somar, text-sm, font-medium, text-white'),
  Sub('Description', 'font-somar, text-sm, text-gray-400'),
  Sub('Copyright', 'font-somar, text-xs'),
  Sub('Disclaimer', 'font-somar, text-xs, text-gray-500'),
  Spacer(),

  H2('English Content'),
  LangBanner('English'),
  Sub('Tagline', 'integrated growth partner™'),
  Sub('Description', 'Structured marketing execution for ambitious brands in Egypt and KSA.'),
  Sub('Copyright', '© 2026 Navara. All rights reserved.'),
  Sub('Disclaimer', 'Ad spend is separate from management fees unless otherwise agreed in writing.'),
  Spacer(),

  H2('Arabic Content'),
  LangBanner('Arabic (RTL)'),
  Sub('Tagline', 'شريك نمو متكامل™'),
  Sub('Description', 'تنفيذ تسويقي منظّم للعلامات التجارية الطموحة في مصر والسعودية.'),
  Sub('Copyright', '© 2026 نافارا. جميع الحقوق محفوظة.'),
  Sub('Disclaimer', 'ميزانية الإعلانات منفصلة عن رسوم الإدارة ما لم يُتفق على خلاف ذلك كتابياً.'),
  Divider(),

  // ═══════════════════════════════════════════════════════════════════════════
  // ENHANCEMENT SUGGESTIONS
  // ═══════════════════════════════════════════════════════════════════════════
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({
    children: [new TextRun({ text: '  ENHANCEMENT & ELEVATION SUGGESTIONS  ', bold: true, size: 32, color: 'FFFFFF', font: 'Calibri' })],
    shading: { type: ShadingType.SOLID, color: '03c9e0' },
    alignment: AlignmentType.CENTER,
    spacing: { before: 400, after: 300 },
  }),
  Body('The following suggestions are ranked by impact-to-effort ratio — highest value items first.'),
  Spacer(),

  H2('🔥 HIGH IMPACT — Visual Elevation'),

  Bold('1. Scroll-Triggered Particle System (Hero)'),
  Body('Add 20–30 floating micro-particles (2–4px dots) in the hero that drift upward and react to mouse proximity. Libraries: tsParticles or hand-rolled canvas. Creates depth and life without competing with the headline. Estimated effort: 2–3 hours.'),
  Spacer(),

  Bold('2. Magnetic CTA Buttons'),
  Body('Make the primary CTA buttons (hero + risk reversal) respond magnetically to the cursor — the button follows the mouse slightly (8–12px max) before snapping back. Framer Motion\'s useMotionValue + useSpring can handle this in ~30 lines. Creates an irresistible tactile pull effect. Estimated effort: 1–2 hours.'),
  Spacer(),

  Bold('3. Animated Number Counters in Hero Stats (Who We Are Card)'),
  Body('The +30% and the 3 bottom stats (50+ clients, 3 countries, 4.2× ROAS) in the phone mockup should count up when the section enters view. Currently +30% is static text. Add the CountUpNumber component logic already used in ServicesCards. Estimated effort: 1 hour.'),
  Spacer(),

  Bold('4. Horizontal Scroll Sections (Alternating Service Reveals)'),
  Body('Convert the Services section on mobile to a snap-scroll horizontal track where each card snaps into view. Use CSS scroll-snap-type: x mandatory + scroll-snap-align: center. Dramatically better mobile experience. Estimated effort: 2 hours.'),
  Spacer(),

  H2('🎨 MEDIUM IMPACT — Design Elevation'),

  Bold('5. Cursor Custom Design'),
  Body('Replace the default cursor with a custom circular cursor that: (a) grows on hover over CTA buttons, (b) shows a label like "Click" over buttons, (c) morphs color based on section (dark on light backgrounds, light on dark). This signals premium quality immediately. Libraries: react-cursor or Framer Motion. Estimated effort: 3–4 hours.'),
  Spacer(),

  Bold('6. Scroll-Linked Background Color Transitions'),
  Body('As the user scrolls through sections, the page background transitions smoothly between the dark blue (hero/services/risk reversal) and white (who we are/process/testimonials). Use Framer Motion\'s useScroll + useTransform to interpolate background colors. Creates a cohesive single-page feel. Estimated effort: 2–3 hours.'),
  Spacer(),

  Bold('7. Glassmorphism Testimonial Cards'),
  Body('Upgrade the testimonial cards from white/flat to frosted glass: backdrop-filter: blur(20px), bg-white/10, border border-white/20. Change the testimonials section background to a darker gradient to make the glass effect visible. Significantly more premium feel. Estimated effort: 1 hour.'),
  Spacer(),

  Bold('8. Text Reveal / Split Animation on H1 and H2 Headlines'),
  Body('Instead of simple fade-up on headings, split each headline word-by-word and animate them in with a 40ms stagger using Framer Motion variants. Each word slides up from a clip-path. This is the standard technique used on premium agency sites. Estimated effort: 2–3 hours.'),
  Spacer(),

  Bold('9. Video Background Parallax in Hero'),
  Body('The hero video currently plays flat. Add a subtle parallax effect: as the user scrolls down, the video scales from 1.0→1.08 using useScroll + useTransform, creating a depth pull effect. Framer Motion handles this in 4 lines. Estimated effort: 30 minutes.'),
  Spacer(),

  H2('⚡ QUICK WINS — Polish'),

  Bold('10. Progress Indicator for Process Timeline'),
  Body('Add a scroll-progress indicator above the Process section: a thin gradient line that fills from left to right as the section is scrolled through. Uses the existing scrollYProgress infrastructure. Visual confirmation of the user\'s journey through the 5 steps. Estimated effort: 1 hour.'),
  Spacer(),

  Bold('11. Hover State on FAQ Items'),
  Body('Currently FAQ items have no hover feedback. Add a subtle left-border accent glow (#03c9e0) on hover with a 0.2s transition. The open item gets the full border. Very quick, adds interactivity signal. Estimated effort: 20 minutes.'),
  Spacer(),

  Bold('12. Floating Scroll-Down Indicator in Hero'),
  Body('Add a bouncing chevron-down or animated mouse icon at the bottom-center of the hero section. Fades out after scrolling 100px. Guides new visitors to continue scrolling. Estimated effort: 30 minutes.'),
  Spacer(),

  Bold('13. Testimonial Cards Result Badge Highlight'),
  Body('The resultsBadge "+40% Revenue" and "200+ Leads/mo" should have a stronger design — consider a glowing pill with the brand cyan gradient and a subtle pulse animation. Currently it\'s a frosted glass chip. Make it visually pop as a proof point. Estimated effort: 30 minutes.'),
  Spacer(),

  Bold('14. Arabic Typography Upgrade'),
  Body('The Arabic content currently uses Somar Sans which has decent Arabic support but is not optimized for Arabic display. Consider upgrading to Tajawal or Cairo Google Fonts for better Arabic readability at headline sizes. These are free and performant. Load only in AR mode via i18n language detection. Estimated effort: 1 hour.'),
  Spacer(),

  H2('🏗️ STRUCTURAL IMPROVEMENTS'),

  Bold('15. Add a Social Proof Bar'),
  Body('Between the hero and the platform logos, add a small 3-stat bar: "50+ brands served · Egypt & KSA · 90-day guarantee". Styled as a dark ribbon with cyan accent. Anchors the value proposition immediately after the hero CTA. Estimated effort: 1 hour.'),
  Spacer(),

  Bold('16. Sticky CTA After Hero'),
  Body('After the user scrolls past the hero, have a slim sticky bottom bar appear with a CTA: "Ready to grow? Book a free call →". This appears after 100vh of scrolling and disappears near the risk reversal section to avoid duplication. Works especially well on mobile. Estimated effort: 2 hours.'),
  Spacer(),

  Bold('17. Micro-interactions on Service Cards'),
  Body('Add icon animations to each service card title on hover: Brand Presence → a small logo icon spins, Demand Generation → a graph icon animates upward bars, Growth Partner 360 → a globe icon rotates. Lucide React has all these icons. Adds delight without distraction. Estimated effort: 2 hours.'),
  Spacer(),

  Divider(),
  new Paragraph({
    children: [new TextRun({ text: 'Generated automatically from Navara codebase — 2026', size: 18, color: 'AAAAAA', font: 'Calibri', italics: true })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 200 },
  }),
]

// ─── build & save ────────────────────────────────────────────────────────────
const doc = new Document({
  creator: 'Navara Development',
  title: 'Navara Homepage Reference',
  description: 'Complete homepage content, design, and enhancement guide',
  styles: {
    default: {
      heading1: {
        run: { font: 'Calibri', size: 32, bold: true, color: '060078' },
        paragraph: { spacing: { before: 360, after: 180 } },
      },
      heading2: {
        run: { font: 'Calibri', size: 26, bold: true, color: '3322cc' },
        paragraph: { spacing: { before: 240, after: 120 } },
      },
      heading3: {
        run: { font: 'Calibri', size: 22, bold: true, color: '03c9e0' },
        paragraph: { spacing: { before: 160, after: 80 } },
      },
    },
  },
  sections: [{ properties: {}, children }],
})

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync('../Navara_Homepage_Reference.docx', buffer)
  console.log('✅  Navara_Homepage_Reference.docx saved to E:/Omar/Projects 2026/Navarav2/')
})
