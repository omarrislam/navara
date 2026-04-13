# 🚀 NAVARA WEBSITE - QUICK START GUIDE

## 📦 What's in This Package

```
navara_assets/
├── web-ready/              ← USE THESE FOR YOUR WEBSITE
│   ├── logo/
│   │   ├── navara-logo-white-500w.png    (500px - Desktop)
│   │   ├── navara-logo-white-200w.png    (200px - Header)
│   │   └── navara-logo-white-100w.png    (100px - Favicon)
│   ├── patterns/
│   │   ├── wave_pattern_01.png           (Background)
│   │   └── wave_pattern_02.png           (Alternative)
│   ├── navara-brand.css                   (All brand styles)
│   └── README.md                          (Full documentation)
├── preview/                ← REFERENCE ONLY (design inspiration)
└── logo/                   ← HIGH-RES ORIGINALS (backup)
```

---

## ⚡ 3-Minute Setup

### Step 1: Copy Assets to Your Project
```
your-website/
├── css/
│   └── navara-brand.css          ← Copy this
├── images/
│   ├── logo/                     ← Copy logo folder
│   └── patterns/                 ← Copy patterns folder
└── fonts/
    ├── Glancyr-SemiBold.woff2    ← Add your fonts here
    └── Sherika-Regular.woff2
```

### Step 2: Link the Stylesheet
```html
<link rel="stylesheet" href="css/navara-brand.css">
```

### Step 3: Start Building!
Use the HTML template in `README.md` or start fresh with the CSS variables.

---

## 🎨 Brand Colors - Copy & Paste

```css
--navara-blue: #001192        /* Main brand color */
--navara-orange: #FB6107      /* CTA buttons */
--navara-turquoise: #06AED5   /* Links, accents */
--navara-white: #FFFFFF       /* Text on dark */
--navara-dark: #0C0F0A        /* Body text */
```

---

## 🖼️ Logo Usage

### Header (Desktop):
```html
<img src="images/logo/navara-logo-white-200w.png" 
     alt="Navara" 
     height="50">
```

### Hero Section (Large):
```html
<img src="images/logo/navara-logo-white-500w.png" 
     alt="Navara" 
     height="150">
```

### Favicon:
Use `navara-logo-white-100w.png` and convert to .ico

**IMPORTANT:** 
- White logo on dark backgrounds (#001192)
- Never distort or stretch the logo
- Minimum height: 40px

---

## 🌊 Wave Patterns

### As Hero Background:
```css
.hero {
  background: #001192 url('images/patterns/wave_pattern_01.png');
  background-size: cover;
  background-position: center;
}
```

### As Section Divider:
```html
<div style="height: 100px; overflow: hidden;">
  <img src="images/patterns/wave_pattern_02.png" 
       style="width: 100%; object-fit: cover;">
</div>
```

---

## 📝 Key Messaging (Approved Copy)

**Hero:**
- "Your Compass in the Ocean of Marketing"
- "We guide brands with clarity"

**Sections:**
- Clear Strategy
- Strong Execution  
- Built for Growth
- Trusted for Long-Term Growth

**Tagline:**
- "integrated growth partner™"

**About:**
"Navara guides brands with clear strategy, creative execution, and measurable growth."

---

## ✅ Pre-Flight Checklist

Before showing the client:

- [ ] Logo is white on blue backgrounds
- [ ] Using correct fonts (Glancyr for headings, Sherika for body)
- [ ] Brand colors match (#001192, #FB6107, #06AED5)
- [ ] CTA buttons are orange (#FB6107)
- [ ] Wave patterns used tastefully (not overwhelming)
- [ ] Copy uses approved messaging
- [ ] Mobile responsive (test on phone!)
- [ ] All images optimized (<200KB each)

---

## 🆘 Common Issues

**Q: Logo looks pixelated**
A: Use the SVG version or larger PNG (500w for big displays)

**Q: Fonts not loading**
A: Check font file paths in CSS and that .woff2 files are uploaded

**Q: Colors look different**
A: Use exact hex codes, don't approximate

**Q: Pattern too busy**
A: Reduce opacity: `opacity: 0.1;` or use as subtle overlay

---

## 📞 Questions to Ask Client Now

1. **Pages needed?**
   - Home
   - About
   - Services
   - Portfolio
   - Contact

2. **Content ready?**
   - Do they have copy or use brand messaging?
   - Photos/images available?

3. **Functionality?**
   - Contact form?
   - Newsletter signup?
   - Blog/news section?

4. **Timeline?**
   - When do they need the first draft?

5. **Hosting?**
   - Where will this be hosted?
   - Do they have a domain?

---

## 🎯 Recommended Site Structure

```
Homepage
├── Hero (Your Compass in the Ocean of Marketing)
├── Services (Clear Strategy, Strong Execution, Growth)
├── About (Who is Navara)
├── Case Studies / Portfolio
└── CTA (Let's Navigate Together)

About Page
├── Story
├── Team
└── Values

Services Page
├── Strategy
├── Execution
└── Growth Partnership

Contact Page
├── Form
└── Office Info
```

---

## 🚀 You're Ready!

Everything you need is in the `web-ready` folder. Start with the CSS file and build from there.

**Good luck with your first freelance project! 🎉**
