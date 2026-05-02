const {
  Document, Packer, Paragraph, TextRun,
  Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, ShadingType,
  HeadingLevel,
} = require('docx')
const fs = require('fs')

// ─── table helpers ────────────────────────────────────────────────────────────

const BLUE  = '060078'
const CYAN  = '03c9e0'
const WHITE = 'FFFFFF'
const GRAY  = '6b7280'
const LIGHT = 'EEF2FF'

const cellBorder = {
  top:    { style: BorderStyle.SINGLE, size: 1, color: 'D1D5DB' },
  bottom: { style: BorderStyle.SINGLE, size: 1, color: 'D1D5DB' },
  left:   { style: BorderStyle.SINGLE, size: 1, color: 'D1D5DB' },
  right:  { style: BorderStyle.SINGLE, size: 1, color: 'D1D5DB' },
}

function cell(text, opts = {}) {
  const {
    bold = false,
    color = '1a1a1a',
    shade = null,
    size  = 18,
    italic = false,
    align = AlignmentType.LEFT,
    width,
  } = opts

  const cellOpts = {
    borders: cellBorder,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [
      new Paragraph({
        alignment: align,
        children: [
          new TextRun({ text: String(text), bold, color, size, font: 'Calibri', italics: italic }),
        ],
      }),
    ],
  }

  if (shade) cellOpts.shading = { type: ShadingType.SOLID, color: shade }
  if (width) cellOpts.width = { size: width, type: WidthType.DXA }

  return new TableCell(cellOpts)
}

// header row (4 cols)
function headerRow() {
  return new TableRow({
    tableHeader: true,
    children: [
      cell('Element',  { bold: true, color: WHITE, shade: BLUE, size: 18, width: 1600 }),
      cell('English',  { bold: true, color: WHITE, shade: BLUE, size: 18, width: 3400 }),
      cell('Arabic',   { bold: true, color: WHITE, shade: BLUE, size: 18, width: 3400 }),
      cell('Font',     { bold: true, color: WHITE, shade: BLUE, size: 18, width: 2200 }),
    ],
  })
}

// content row
function row(element, en, ar, font, isAlt = false) {
  const shade = isAlt ? 'F5F7FF' : null
  return new TableRow({
    children: [
      cell(element, { color: '374151', size: 17, shade, width: 1600 }),
      cell(en,      { color: '111827', size: 18, shade, width: 3400 }),
      cell(ar,      { color: '111827', size: 18, shade, width: 3400 }),
      cell(font,    { color: GRAY,     size: 16, shade, italic: true, width: 2200 }),
    ],
  })
}

function makeTable(rows) {
  return new Table({
    width: { size: 10600, type: WidthType.DXA },
    borders: { insideH: { style: BorderStyle.SINGLE, size: 1, color: 'E5E7EB' } },
    rows: [headerRow(), ...rows],
  })
}

// Section banner paragraph
function sectionBanner(text) {
  return new Paragraph({
    children: [new TextRun({ text: `  ${text}  `, bold: true, size: 28, color: WHITE, font: 'Calibri' })],
    shading: { type: ShadingType.SOLID, color: BLUE },
    spacing: { before: 480, after: 200 },
  })
}

function spacer() {
  return new Paragraph({ text: '', spacing: { after: 120 } })
}

// ─── FONTS reference ──────────────────────────────────────────────────────────
const HANDICRAFTS = 'The Year of Handicrafts'
const SOMAR       = 'Somar Sans'

// ─── document children ───────────────────────────────────────────────────────
const children = [

  // COVER
  new Paragraph({
    children: [new TextRun({ text: 'NAVARA HOMEPAGE', bold: true, size: 64, font: 'Calibri', color: BLUE })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 600, after: 160 },
  }),
  new Paragraph({
    children: [new TextRun({ text: 'Full Content & Font Reference', size: 32, font: 'Calibri', color: '3322cc' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 120 },
  }),
  new Paragraph({
    children: [new TextRun({ text: 'Every sentence · English + Arabic · Font used per element', size: 22, font: 'Calibri', color: GRAY, italics: true })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 },
  }),

  // FONT KEY
  new Paragraph({
    children: [new TextRun({ text: '  FONT KEY  ', bold: true, size: 22, color: WHITE, font: 'Calibri' })],
    shading: { type: ShadingType.SOLID, color: CYAN },
    spacing: { before: 200, after: 120 },
  }),
  new Paragraph({
    children: [
      new TextRun({ text: 'The Year of Handicrafts', bold: true, size: 20, font: 'Calibri', color: BLUE }),
      new TextRun({ text: '  —  All major headings (H1, H2) and large display numbers', size: 20, font: 'Calibri', color: '374151' }),
    ],
    spacing: { after: 80 },
  }),
  new Paragraph({
    children: [
      new TextRun({ text: 'Somar Sans', bold: true, size: 20, font: 'Calibri', color: '3322cc' }),
      new TextRun({ text: '  —  All body text, subheadings, labels, buttons, captions, nav links (bilingual Latin + Arabic)', size: 20, font: 'Calibri', color: '374151' }),
    ],
    spacing: { after: 400 },
  }),

  // ═══════════════════════════════════════════════════════════════════════════
  // 1. NAVBAR
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('1 — NAVBAR'),
  makeTable([
    row('Nav link',         'Services',                    'الخدمات',                                   SOMAR,        false),
    row('Nav link',         'About',                       'من نحن',                                    SOMAR,        true),
    row('Nav link',         'Industries',                  'القطاعات',                                  SOMAR,        false),
    row('Nav link',         'How We Work',                 'كيف نعمل',                                  SOMAR,        true),
    row('Nav link',         'FAQs',                        'الأسئلة الشائعة',                           SOMAR,        false),
    row('Nav link',         'Contact',                     'تواصل معنا',                                SOMAR,        true),
    row('CTA button',       'Book a Call',                 'احجز مكالمة',                               SOMAR,        false),
    row('Lang toggle',      'AR (shown in EN mode)',        'EN (shown in AR mode)',                      SOMAR,        true),
  ]),
  spacer(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. HERO
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('2 — HERO SECTION'),
  makeTable([
    row('Eyebrow',          'For Ecommerce & Service Businesses in Egypt & Saudi Arabia',
                             'لأصحاب المتاجر والخدمات في مصر والسعودية',                               SOMAR,        false),
    row('H1 — line 1',      'Turn Your Marketing Spend Into',
                             'حوّل نفس ميزانيتك التسويقية إلى',                                        HANDICRAFTS,  true),
    row('H1 — line 2',      '+30% More Revenue in 90 Days with our',
                             'زيادة 30٪ او اكثر في إيراداتك خلال 90 يوم',                              HANDICRAFTS,  false),
    row('H1 — line 3',      'Completely Done-For-You Growth System',
                             'بنظام نمو مصمم بالكامل خصيصًا لمشروعك',                                  HANDICRAFTS,  true),
    row('Subheadline',      'More orders, more customers, more revenue, without risking your budget or time on guesswork',
                             'طلبات اكتر، حجوزات اكتر، وعائد اكبر، بدون مخاطرة بفلوس او وقت',        SOMAR,        false),
    row('CTA button',       'Book a free consultation call',
                             'احجز استشارتك المجانيه دلوقتي',                                           SOMAR,        true),
    row('CTA subtext',      "We'll show you exactly what's holding your growth back",
                             'في اقل من ساعه ، هتكتشف بالظبط ناقصك ايه علشان تعلي ايراداتك',         SOMAR,        false),
  ]),
  spacer(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. LOGOS MARQUEE
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('3 — PLATFORM LOGOS (MARQUEE)'),
  makeTable([
    row('Section heading',  'Trusted by',                  'موثوق بنا',                                SOMAR,        false),
    row('Logo name (fallback text)', 'Nike',               '—',                                        SOMAR,        true),
    row('Logo name (fallback text)', 'Samsung',            '—',                                        SOMAR,        false),
    row('Logo name (fallback text)', 'IKEA',               '—',                                        SOMAR,        true),
    row('Logo name (fallback text)', 'Uber',               '—',                                        SOMAR,        false),
    row('Logo name (fallback text)', 'Noon',               '—',                                        SOMAR,        true),
    row('Logo name (fallback text)', 'Talabat',            '—',                                        SOMAR,        false),
    row('Logo name (fallback text)', 'Carrefour',          '—',                                        SOMAR,        true),
    row('Logo name (fallback text)', 'Spotify',            '—',                                        SOMAR,        false),
    row('Logo name (fallback text)', 'Zara',               '—',                                        SOMAR,        true),
    row('Logo name (fallback text)', 'Amazon',             '—',                                        SOMAR,        false),
    row('Partner badge',    'Google Ads',                  '—',                                        SOMAR,        true),
    row('Partner badge',    'Meta',                        '—',                                        SOMAR,        false),
  ]),
  spacer(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. WHO WE ARE
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('4 — WHO WE ARE'),
  makeTable([
    row('Eyebrow',          'Who are we?',
                             'مين إحنا؟',                                                               SOMAR,        false),
    row('H2 — line 1',      'The Marketing Partner That Grows Your Business',
                             'الشريك التسويقي اللي بينمّي مشروعك',                                      HANDICRAFTS,  true),
    row('H2 — line 2',      'Not Just Your Engagement numbers',
                             'مش بس أرقام التفاعل',                                                    HANDICRAFTS,  false),
    row('Block 1 — title',  "We don't \"run your ads,\" we build your growth system",
                             'إحنا مش بنشغّل إعلاناتك، إحنا بنبني نظام نموّك',                        SOMAR,        true),
    row('Block 1 — body',   'Every creative, every campaign, every strategy decision connects back to one goal: More customers, more revenue. Not more impressions on a report.',
                             'كل محتوى، وكل حملة، وكل قرار استراتيجي بيرجع لهدف واحد: عملاء أكتر وإيراد أكبر. مش impressions في تقرير.',
                                                                                                        SOMAR,        false),
    row('Block 2 — title',  'You get one partner who sees the whole picture',
                             'بتاخد شريك واحد بيشوف الصورة كاملة',                                     SOMAR,        true),
    row('Block 2 — body',   'Not a content team, a media buyer, and an account manager who never talk to each other. One Project Manager. One unified strategy. Every part of your marketing working as one system.',
                             'مش فريق محتوى وmedia buyer ومدير حساب مبيتكلموش مع بعض. مدير مشروع واحد. استراتيجية واحدة موحدة. كل جزء في تسويقك بيشتغل كنظام واحد.',
                                                                                                        SOMAR,        false),
    row('Block 3 — title',  "We don't start with execution, we start with diagnosis",
                             'إحنا مش بنبدأ بالتنفيذ، بنبدأ بالتشخيص',                                SOMAR,        true),
    row('Block 3 — body',   "Before we build anything, we map exactly where your growth is stuck and why. Then we build the system that fixes it specific to your business, not copy-pasted from someone else's.",
                             'قبل ما نبني أي حاجة، بنحدد بالظبط فين نموّك واقف وليه. وبعدين بنبني النظام اللي يحل المشكلة بالذات لمشروعك، مش copy-paste من حد تاني.',
                                                                                                        SOMAR,        false),
    row('Block 4 — title',  'We only win when you win',
                             'إحنا بنكسب لما انت تكسب',                                                SOMAR,        true),
    row('Block 4 — body',   "No long contracts that trap you. No vague KPIs. One clear revenue target, agreed on day one, and we work until we hit it.",
                             'لا عقود طويلة بتحبسك. لا KPIs مبهمة. هدف إيراد واضح واحد، متفق عليه من أول يوم، وبنشتغل لحد ما نوصّله.',
                                                                                                        SOMAR,        false),
    row('Phone card — metric label', 'avg. revenue increase',    '—',                                  SOMAR,        true),
    row('Phone card — metric label', 'within first 90 days',     '—',                                  SOMAR,        false),
    row('Phone card — pill',         'Navara Growth',             '—',                                  SOMAR,        true),
    row('Phone card — stat labels',  'Clients · Countries · Avg. ROAS', '—',                           SOMAR,        false),
    row('Phone card — stat values',  '50+ · 3 · 4.2×',           '—',                              HANDICRAFTS,  true),
  ]),
  spacer(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 5. SERVICES CARDS
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('5 — OUR SERVICES (3-CARD GRID)'),
  makeTable([
    row('Eyebrow',          'Our Services',                'خدماتنا',                                  SOMAR,        false),
    row('H2',               'Three Ways We Grow Your Revenue',
                             'ثلاث طرق بنزوّد بيها إيراداتك',                                          HANDICRAFTS,  true),
    row('Card 1 — title',   'Brand Presence',              'إدارة الحضور الرقمي',                      SOMAR,        false),
    row('Card 1 — body',    'For businesses building a brand that earns trust before the sale. Monthly content strategy, design, motion, and social presence, planned around your business goals and delivered consistently, every single month.',
                             'للشركات اللي بتبني علامة تجارية بتكسب ثقة قبل البيع. استراتيجية محتوى شهرية وتصميم وموشن وحضور على السوشيال، مخطط حول أهداف أعمالك ومتسلّم باستمرار، كل شهر بدون استثناء.',
                                                                                                        SOMAR,        true),
    row('Card 2 — title',   'Demand Generation',           'التسويق الأدائي',                          SOMAR,        false),
    row('Card 2 — body',    'For businesses that need paying customers immediately. Meta and Google campaigns built around your offer, launched in 14 days, optimized weekly until the numbers move. Strategy, creative coordination, and performance reporting, all handled.',
                             'للشركات اللي محتاجة عملاء بيدفعوا فلوس فوراً. حملات ميتا وجوجل مبنية حول عرضك، بتنطلق في 14 يوم، بتتحسن أسبوعياً لحد ما الأرقام تتحرك. الاستراتيجية والتنسيق الإبداعي وتقارير الأداء، كلها متعمولة.',
                                                                                                        SOMAR,        true),
    row('Card 3 — title',   'Growth Partner 360',          'إدارة النمو المتكاملة',                    SOMAR,        false),
    row('Card 3 — body',    'For businesses that want everything running as one system. Brand, content, paid ads, and strategy, managed by one team, coordinated by one PM, accountable to one revenue target. This is the full partnership.',
                             'للشركات اللي عايزة كل حاجة تشتغل كنظام واحد. العلامة التجارية والمحتوى والإعلانات المدفوعة والاستراتيجية، مُدارة من فريق واحد، منسّقة من مدير مشروع واحد، مسؤولة عن هدف إيراد واحد. ده هو الشراكة الكاملة.',
                                                                                                        SOMAR,        true),
    row('Card CTA button',  'Get started',                 'ابدأ الآن',                                SOMAR,        false),
    row('Bottom nudge text',"Still can't decide? Let's chat and help you pick",
                             'لسه مش قادر تحدد؟ تكلمنا وهنساعدك تختار',                               SOMAR,        true),
    row('Bottom CTA button','Book a free consultation call',
                             'احجز استشارتك المجانيه دلوقتي',                                           SOMAR,        false),
  ]),
  spacer(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 6. PROCESS TIMELINE
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('6 — PROCESS TIMELINE (FROM FIRST CALL TO FIRST RESULTS)'),
  makeTable([
    row('H2',               'From First Call to First Results',
                             'من أول مكالمة لأول نتيجة',                                               HANDICRAFTS,  false),
    row('Subheading',       "Here's Exactly What Happens…",
                             'إليك بالظبط اللي هيحصل...',                                              SOMAR,        true),
    row('Step 1 — number',  '01',                          '01',                                       HANDICRAFTS,  false),
    row('Step 1 — title',   'Discovery',                   'الاكتشاف',                                 SOMAR,        true),
    row('Step 1 — body',    "We start with your business not your ad account. Where you are, where you want to go, and what's actually blocking your growth right now.",
                             'بنبدأ بمشروعك مش بحساباتك الإعلانية. فين انت دلوقتي، فين عايز توصل، وإيه اللي فعلاً واقف نموّك دلوقتي.',
                                                                                                        SOMAR,        false),
    row('Step 2 — number',  '02',                          '02',                                       HANDICRAFTS,  true),
    row('Step 2 — title',   'Recommendation',              'التوصية',                                  SOMAR,        false),
    row('Step 2 — body',    'We tell you exactly which package fits your situation and why. No upselling. No guesswork. Just the right system for where you are.',
                             'بنقولك بالظبط أنهي نظام يناسب وضعك وليه. لا upselling، لا تخمين. بس النظام الصح لفين انت.',
                                                                                                        SOMAR,        true),
    row('Step 3 — number',  '03',                          '03',                                       HANDICRAFTS,  false),
    row('Step 3 — title',   'Planning',                    'التخطيط',                                  SOMAR,        true),
    row('Step 3 — body',    'Your full growth plan, built, reviewed, and approved before anything goes live. You see every move before it\'s made.',
                             'خطة نموّك الكاملة, متبنية ومراجعة ومعتمدة قبل ما أي حاجة تنزل. بتشوف كل خطوة قبل ما تتعمل.',
                                                                                                        SOMAR,        false),
    row('Step 4 — number',  '04',                          '04',                                       HANDICRAFTS,  true),
    row('Step 4 — title',   'Execution',                   'التنفيذ',                                  SOMAR,        false),
    row('Step 4 — body',    'We execute. You run your business. Campaigns go live, content ships, and your PM keeps everything moving, full visibility the entire way.',
                             'إحنا بننفّذ. انت بتشغّل مشروعك. الحملات بتنزل والمحتوى بيتسلّم ومدير المشروع بيحرّك كل حاجة، بكامل الشفافية طول الوقت.',
                                                                                                        SOMAR,        true),
    row('Step 5 — number',  '05',                          '05',                                       HANDICRAFTS,  false),
    row('Step 5 — title',   'Reporting & Optimization',    'التقارير والتحسين',                        SOMAR,        true),
    row('Step 5 — body',    "Every month we review what worked, what didn't, and what gets sharper next cycle. The system compounds. Results improve.",
                             'كل شهر بنراجع إيه اللي اشتغل وإيه اللي ما اشتغلش وإيه اللي هيبقى أحسن في الدورة الجاية. النظام بيتراكم. النتايج بتتحسن.',
                                                                                                        SOMAR,        false),
    row('CTA button',       'Book a free consultation call',
                             'احجز استشارتك المجانيه دلوقتي',                                           SOMAR,        true),
  ]),
  spacer(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 7. TESTIMONIALS
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('7 — TESTIMONIALS CAROUSEL'),
  makeTable([
    row('Rating pill',      '4.9 / 5',                     '4.9 / 5',                                  SOMAR,        false),
    row('Rating label',     'from our clients',             'من عملائنا',                               SOMAR,        true),
    row('H2',               'This Is What Growth Looks Like',
                             'ده شكل النمو الحقيقي',                                                    HANDICRAFTS,  false),
    row('Subheading',       'What Our Clients Actually Say',
                             'كلام بعض عملائنا',                                                        SOMAR,        true),

    row('Card 1 — quote',   '"Navara brought real structure to our monthly operations. Every campaign we run now has clear goals, tracking, and a results review. We finally know what is working."',
                             '—',                                                                        SOMAR,        false),
    row('Card 1 — name',    'Dr. Sara K.',                  'د. سارة ك.',                               SOMAR,        true),
    row('Card 1 — title',   'CEO, Clinica Pro',             'رئيسة تنفيذية، كلينيكا برو',               SOMAR,        false),

    row('Card 2 — quote',   '"What set Navara apart was how quickly they understood our brand and audience. Within the first month our Instagram was unrecognisable — in the best way."',
                             '—',                                                                        SOMAR,        true),
    row('Card 2 — name',    'Mohamed Karim',                'محمد كريم',                                SOMAR,        false),
    row('Card 2 — title',   'Founder, FreshMart',           'مؤسس، فريش مارت',                          SOMAR,        true),

    row('Card 3 — quote',   '"Working with Navara on our KSA launch was the best decision we made. They handled everything from ad creative to performance reporting."',
                             '—',                                                                        SOMAR,        false),
    row('Card 3 — name',    'Tariq Al-Amri',                'طارق العمري',                              SOMAR,        true),
    row('Card 3 — title',   'Marketing Director, TechNova Solutions',
                             'مدير التسويق، تيكنوفا سولوشنز',                                          SOMAR,        false),

    row('Card 4 — quote',   '"From zero digital presence to 200+ qualified leads a month. The Navara team delivered beyond expectations and kept us in the loop every step of the way."',
                             'من صفر حضور رقمي لأكتر من ٢٠٠ عميل محتمل في الشهر. الفريق فاق توقعاتي.',
                                                                                                        SOMAR,        true),
    row('Card 4 — name',    'Khalid Al-Mansouri',           'خالد المنصوري',                            SOMAR,        false),
    row('Card 4 — title',   'CEO, Al-Mansouri Real Estate', 'رئيس تنفيذي، مطور عقاري',                 SOMAR,        true),
    row('Result badge',     '200+ Leads/mo',                '+٢٠٠ عميل/شهر',                           SOMAR,        false),
    row('Result badge',     '+40% Revenue',                 '+٤٠٪ إيراد',                              SOMAR,        true),
    row('Video placeholder','Video coming soon',             'الفيديو قريباً',                           SOMAR,        false),
  ]),
  spacer(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 8. RISK REVERSAL / GUARANTEE
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('8 — RISK REVERSAL / GUARANTEE'),
  makeTable([
    row('H2',               'The Risk Is Ours, The Growth Is Yours',
                             'المخاطرة علينا، والنمو ليك',                                              HANDICRAFTS,  false),
    row('Para 1',           "We'll map exactly where your business is leaking revenue and build your growth plan on the spot.",
                             'هنحدد بالظبط فين مشروعك بيخسر إيراد ونبني خطة نموّك على الفور.',         SOMAR,        true),
    row('Para 2',           'Keep the plan. Use it yourself if you want. No commitment, no pressure, no awkward follow-up.',
                             'خد الخطة. استخدمها لوحدك لو حبيت. لا التزام، لا ضغط، لا متابعة محرجة.',  SOMAR,        false),
    row('Para 3',           'Walk away whenever you want, no questions asked.',
                             'امشي وقت ما تحب، من غير أي أسئلة.',                                      SOMAR,        true),
    row('Subheading',       'And to make it even safer for you',
                             'وعلشان يبقى أأمن عليك',                                                  SOMAR,        false),
    row('Condition',        "If you work with us and don't see measurable revenue growth within 90 days",
                             'لو اشتغلت معنا ومشفتش نمو إيراد حقيقي خلال 90 يوم',                     SOMAR,        true),
    row('Promise',          'We work an additional month completely free until you hit your goals. No clauses. No fine print. We don\'t stop until the system works.',
                             'بنشتغل شهر إضافي مجانًا تمامًا لحد ما توصل لأهدافك. لا بنود، لا حروف صغيرة. مش بنوقف لحد ما النظام يشتغل.',
                                                                                                        SOMAR,        false),
    row('Tagline',          "We only make money when you grow. That's not a slogan, it's how we operate.",
                             'إحنا بنكسب بس لما انت تنمو. ده مش شعار، ده إزاي بنشتغل.',               SOMAR,        true),
    row('Badge label',      '90-Day Guarantee',             'ضمان 90 يوم',                              SOMAR,        false),
    row('CTA button',       'Book a free consultation call',
                             'احجز استشارة مجانية دلوقتي',                                              SOMAR,        true),
  ]),
  spacer(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 9. FAQ
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('9 — FAQ (FREQUENTLY ASKED QUESTIONS)'),
  makeTable([
    row('H2',   'Frequently Asked Questions',   'الأسئلة الشائعة',  HANDICRAFTS, false),

    row('Q1',   'What kind of businesses does Navara work with?',
                'ما نوع الشركات التي تعمل معها نافارا؟',                        SOMAR, true),
    row('A1',   'Navara works with established businesses in Egypt and KSA that need stronger digital presence, better acquisition systems, and a more structured marketing partner.',
                'تعمل نافارا مع الشركات الراسخة في مصر والسعودية التي تحتاج إلى حضور رقمي أقوى وأنظمة استقطاب أفضل وشريك تسويقي أكثر هيكلة.',
                                                                                SOMAR, false),

    row('Q2',   'Do you work on monthly retainers or one-off projects?',
                'هل تعملون بنظام الاشتراك الشهري أم المشاريع الفردية؟',        SOMAR, true),
    row('A2',   'Our preferred model is structured monthly retainers because they create better planning, accountability, and execution quality. Selected add-ons or launch work can be handled separately where relevant.',
                'نموذجنا المفضّل هو الاشتراكات الشهرية المنظّمة لأنها تخلق تخطيطاً ومساءلة وجودة تنفيذ أفضل.',
                                                                                SOMAR, false),

    row('Q3',   'Do you show package names publicly on the website?',
                'هل تعرضون أسماء الباقات على الموقع؟',                         SOMAR, true),
    row('A3',   'No. We present services publicly by business need and recommend the right structure after discovery.',
                'لا. نُقدّم الخدمات علناً حسب الحاجة التجارية ونوصي بالهيكل المناسب بعد الاكتشاف.',
                                                                                SOMAR, false),

    row('Q4',   'Is ad spend included in your management fee?',
                'هل ميزانية الإعلانات مدرجة في رسوم الإدارة؟',                  SOMAR, true),
    row('A4',   'Ad spend is separate from management fees unless otherwise agreed in writing.',
                'ميزانية الإعلانات منفصلة عن رسوم الإدارة ما لم يُتفق على خلاف ذلك كتابياً.',
                                                                                SOMAR, false),

    row('Q5',   'How do we get started?',
                'كيف نبدأ؟',                                                    SOMAR, true),
    row('A5',   "The fastest starting point is a short intro call or a WhatsApp inquiry so we can understand your goals, current setup, and the best-fit scope.",
                'أسرع نقطة بداية هي مكالمة تعريفية قصيرة أو استفسار على واتساب حتى نفهم أهدافك وإعدادك الحالي ونطاق العمل الأنسب.',
                                                                                SOMAR, false),

    row('Q6',   'What makes working with Navara different?',
                'ما الذي يجعل العمل مع نافارا مختلفاً؟',                        SOMAR, true),
    row('A6',   'We operate through a structured partnership model that combines strategy, execution, and follow-through, with a strong focus on service quality, operational clarity, and a premium client experience.',
                'نعمل من خلال نموذج شراكة منظّم يجمع الاستراتيجية والتنفيذ والمتابعة، مع تركيز قوي على جودة الخدمة والوضوح التشغيلي وتجربة عميل متميزة.',
                                                                                SOMAR, false),

    row('Q7',   'How do we know which service is right for our business?',
                'كيف نعرف أي خدمة مناسبة لأعمالنا؟',                           SOMAR, true),
    row('A7',   'We begin by understanding the nature of your business, your goals, and your current situation, then determine whether the right fit is digital presence development, growth and acquisition support, or integrated growth management.',
                'نبدأ بفهم طبيعة أعمالك وأهدافك ووضعك الحالي، ثم نحدد ما إذا كان الأنسب هو تطوير الحضور الرقمي أو دعم النمو والاستقطاب أو إدارة النمو المتكاملة.',
                                                                                SOMAR, false),
  ]),
  spacer(),

  // ═══════════════════════════════════════════════════════════════════════════
  // 10. FOOTER
  // ═══════════════════════════════════════════════════════════════════════════
  sectionBanner('10 — FOOTER'),
  makeTable([
    row('Tagline',          'integrated growth partner™',  'شريك نمو متكامل™',                        SOMAR,        false),
    row('Description',      'Structured marketing execution for ambitious brands in Egypt and KSA.',
                             'تنفيذ تسويقي منظّم للعلامات التجارية الطموحة في مصر والسعودية.',         SOMAR,        true),

    row('Services heading', 'Services',                    'الخدمات',                                  SOMAR,        false),
    row('Service link',     'Brand Presence Management',   'إدارة الحضور الرقمي',                      SOMAR,        true),
    row('Service link',     'Performance Marketing',        'التسويق الأدائي',                          SOMAR,        false),
    row('Service link',     'Integrated Growth Management','إدارة النمو المتكاملة',                     SOMAR,        true),
    row('Service link',     'Creative & Content Execution','الإنتاج الإبداعي والمحتوى',                 SOMAR,        false),
    row('Service link',     'SEO & Organic Support',       'تحسين محركات البحث والنمو العضوي',          SOMAR,        true),

    row('Company heading',  'Company',                     'الشركة',                                   SOMAR,        false),
    row('Company link',     'About',                       'من نحن',                                   SOMAR,        true),
    row('Company link',     'Industries',                  'القطاعات',                                 SOMAR,        false),
    row('Company link',     'How We Work',                 'كيف نعمل',                                 SOMAR,        true),
    row('Company link',     'Contact',                     'تواصل معنا',                               SOMAR,        false),

    row('Connect heading',  'Connect',                     'تواصل',                                    SOMAR,        true),
    row('Connect link',     'Chat with us on WhatsApp',    'تواصل معنا على واتساب',                    SOMAR,        false),
    row('Connect link',     'LinkedIn',                    'لينكد إن',                                 SOMAR,        true),
    row('Connect link',     'Instagram',                   'إنستغرام',                                 SOMAR,        false),
    row('Connect link',     'hello@navara.com',             'hello@navara.com',                         SOMAR,        true),

    row('Copyright',        '© 2026 Navara. All rights reserved.',
                             '© 2026 نافارا. جميع الحقوق محفوظة.',                                     SOMAR,        false),
    row('Disclaimer',       'Ad spend is separate from management fees unless otherwise agreed in writing.',
                             'ميزانية الإعلانات منفصلة عن رسوم الإدارة ما لم يُتفق على خلاف ذلك كتابياً.',
                                                                                                        SOMAR,        true),
  ]),
  spacer(),

  // footer
  new Paragraph({
    children: [new TextRun({ text: 'Generated from Navara codebase — 2026', size: 18, color: 'AAAAAA', font: 'Calibri', italics: true })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 400 },
  }),
]

// ─── build & save ─────────────────────────────────────────────────────────────
const doc = new Document({
  creator: 'Navara Development',
  title: 'Navara Homepage Content & Font Reference',
  description: 'Every sentence on the homepage — English, Arabic, font used',
  styles: {
    default: {
      document: { run: { font: 'Calibri', size: 20 } },
    },
  },
  sections: [{ properties: { page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } } }, children }],
})

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync('../Navara_Homepage_Content_Reference.docx', buffer)
  console.log('✅  Navara_Homepage_Content_Reference.docx saved to E:/Omar/Projects 2026/Navarav2/')
})
