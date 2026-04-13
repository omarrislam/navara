# 📂 Navara Website - Project Structure Guide

## Recommended Folder Structure

```
navara-website/
│
├── index.html                    ← Main homepage (provided)
├── about.html                    ← About page
├── services.html                 ← Services page
├── contact.html                  ← Contact page
│
├── css/
│   ├── navara-brand.css         ← Brand styles (provided)
│   └── custom.css               ← Your additional styles
│
├── js/
│   └── main.js                  ← Your JavaScript
│
├── images/
│   ├── logo/
│   │   ├── navara-logo-white-500w.png
│   │   ├── navara-logo-white-200w.png
│   │   └── navara-logo-white-100w.png
│   │
│   ├── patterns/
│   │   ├── wave_pattern_01.png
│   │   └── wave_pattern_02.png
│   │
│   └── content/
│       └── (your photos, screenshots, etc.)
│
├── fonts/
│   ├── Glancyr-Light.woff2
│   ├── Glancyr-Regular.woff2
│   ├── Glancyr-SemiBold.woff2
│   ├── Glancyr-Bold.woff2
│   ├── Sherika-Light.woff2
│   ├── Sherika-Regular.woff2
│   ├── Sherika-Medium.woff2
│   └── Sherika-Bold.woff2
│
└── favicon.ico                   ← Browser icon
```

---

## 🔧 Setup Instructions

### Step 1: Create Your Project Folder
```bash
mkdir navara-website
cd navara-website
```

### Step 2: Create Subfolders
```bash
mkdir css js images fonts
mkdir images/logo images/patterns images/content
```

### Step 3: Copy Files from Package
- Copy files from `web-ready/` folder
- Move `navara-brand.css` to `css/` folder
- Move logo images to `images/logo/`
- Move pattern images to `images/patterns/`
- Move `index.html` to root folder

### Step 4: Add Your Fonts
- Request the font files from client (Glancyr & Sherika in .woff2 format)
- Place them in the `fonts/` folder
- Update the `@font-face` paths in CSS

### Step 5: Update Image Paths
The `index.html` file expects images at:
- `images/logo/navara-logo-white-200w.png` (navigation)
- `images/patterns/wave_pattern_01.png` (hero background)

Make sure these paths match your folder structure.

---

## 📝 Creating Additional Pages

### About Page Template
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About - Navara</title>
    <link rel="stylesheet" href="css/navara-brand.css">
</head>
<body>
    <!-- Copy nav from index.html -->
    <nav>...</nav>
    
    <!-- Your about content -->
    <section class="about-hero">
        <h1>About Navara</h1>
        <p>Your integrated growth partner</p>
    </section>
    
    <!-- Copy footer from index.html -->
    <footer>...</footer>
</body>
</html>
```

### Services Page Ideas
- Service cards for each offering
- Process timeline
- Case studies/testimonials
- Pricing tables

### Contact Page Must-Haves
- Contact form (name, email, message)
- Office location (if applicable)
- Email address
- Social media links
- Map (optional)

---

## 🎨 Customization Tips

### Adding Your Own Styles
Create `css/custom.css`:
```css
/* Your additional styles that don't override brand guidelines */

.custom-section {
    padding: 4rem 2rem;
    background: #F9FAFB;
}

/* Add more custom styles here */
```

Then link it in HTML:
```html
<link rel="stylesheet" href="css/navara-brand.css">
<link rel="stylesheet" href="css/custom.css">
```

### Using Different Wave Pattern
```css
.hero {
    background-image: url('../images/patterns/wave_pattern_02.png');
}
```

### Creating Gradient Backgrounds
```css
.gradient-section {
    background: linear-gradient(135deg, #001192 0%, #06AED5 100%);
}
```

---

## 📱 Mobile Responsiveness

The provided template is already responsive, but test on:
- Desktop (1920px+)
- Laptop (1366px)
- Tablet (768px)
- Mobile (375px, 414px)

Use browser DevTools (F12 → Toggle device toolbar)

---

## 🚀 Before Going Live

### Checklist:
- [ ] All images optimized (<200KB each)
- [ ] Fonts loading correctly
- [ ] Colors match brand guidelines exactly
- [ ] Logo displays properly on all pages
- [ ] Mobile menu works
- [ ] All links functional
- [ ] Contact form connected (if applicable)
- [ ] Meta tags added (description, keywords)
- [ ] Favicon added
- [ ] Test on multiple browsers (Chrome, Firefox, Safari)
- [ ] Test on mobile devices
- [ ] Proofread all text
- [ ] Get client approval before launch

---

## 💡 Advanced Features (Optional)

### Add Smooth Animations
```html
<link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
<script src="https://unpkg.com/aos@next/dist/aos.js"></script>
<script>AOS.init();</script>
```

Then add to elements:
```html
<div data-aos="fade-up">Content</div>
```

### Add Contact Form (Formspree - Free)
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
    <input type="email" name="email" required>
    <textarea name="message" required></textarea>
    <button type="submit">Send</button>
</form>
```

### Google Analytics (Ask client for tracking ID)
```html
<!-- Add before </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🆘 Common Issues & Solutions

### Issue: Logo not showing
**Solution:** Check file path - use relative paths (`images/logo/...`)

### Issue: Fonts not loading
**Solution:** 
1. Verify font files are in `fonts/` folder
2. Check `@font-face` src paths in CSS
3. Make sure font files are .woff2 format

### Issue: Colors look different
**Solution:** Use exact hex codes, don't use color names

### Issue: Mobile menu not working
**Solution:** Check if JavaScript is enabled and `toggleMenu()` function is present

### Issue: Page looks broken on mobile
**Solution:** Add viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`

---

## 📞 Questions to Ask Client

Before you finalize:

1. **Domain & Hosting**
   - Do you have a domain name?
   - Where will the site be hosted? (Netlify, Vercel, traditional hosting?)

2. **Content**
   - Do you have all text/copy ready?
   - Do you have professional photos?
   - Do you have client testimonials/case studies?

3. **Features**
   - Do you need a blog?
   - Do you need a portfolio/case studies section?
   - Do you need a newsletter signup?
   - Do you need integration with CRM/email marketing?

4. **Timeline**
   - When do you need the first draft?
   - When is the final deadline?
   - How many revision rounds are included?

5. **Access**
   - Will you provide hosting access?
   - Do you have email addresses set up (info@navara.com)?

---

## 🎯 Deliverables Checklist

What to give the client:

- [ ] Complete website files (HTML, CSS, JS, images)
- [ ] Source files organized in folders
- [ ] Documentation on how to update content
- [ ] Login credentials (if applicable)
- [ ] Backup of all files
- [ ] Instructions for adding new pages
- [ ] Color codes & font names document
- [ ] Logo files in multiple formats

---

**You've got everything you need. Time to build! 💪**
