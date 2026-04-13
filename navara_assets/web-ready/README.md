# Navara Website Assets - Complete Guide

## 📁 What You Have

### **Logos**
- `navara-logo-white.png` - White logo on transparent background (USE THIS for dark backgrounds)
- `navara-logo-on-blue.png` - Logo preview on blue background
- `logo-construction-reference.png` - Construction grid (reference only, don't use on website)

### **Patterns**
- `wave_pattern_01.png` - First wave pattern design
- `wave_pattern_02.png` - Second wave pattern design

### **Preview/Reference**
- All other pages for design reference

---

## 🎨 Brand Colors (Copy-Paste Ready)

```css
:root {
  /* Primary Colors */
  --electric-royal: #001192;
  --white: #FFFFFF;
  
  /* Accent Colors */
  --turquoise-surf: #06AED5;
  --blaze-orange: #FB6107;
  
  /* Neutral */
  --onyx: #0C0F0A;
}
```

### Color Usage Guide:
- **Hero Background:** `#001192` (Electric Royal)
- **Primary CTA Buttons:** `#FB6107` (Blaze Orange)
- **Links/Hover:** `#06AED5` (Turquoise)
- **Body Text:** `#0C0F0A` (Onyx)
- **Headings on Blue:** `#FFFFFF` (White)

---

## 📝 Typography

### Fonts Setup:
```css
/* Headings (H1, H2, H3) */
h1, h2, h3 {
  font-family: 'Glancyr', sans-serif;
  font-weight: 600; /* Semi Bold */
}

/* Body Text */
body, p {
  font-family: 'Sherika', sans-serif;
  font-weight: 400; /* Regular */
  color: #0C0F0A;
}
```

### Font Weights Available:
**Glancyr:**
- Light: 300
- Regular: 400
- Medium: 500
- Semi Bold: 600
- Bold: 700

**Sherika:**
- Light: 300
- Regular: 400
- Medium: 500
- Bold: 600
- Extra Bold: 700

---

## 🌊 Using the Wave Patterns

### As Background:
```css
.hero-section {
  background-color: #001192;
  background-image: url('patterns/wave_pattern_01.png');
  background-size: cover;
  background-position: center;
  background-blend-mode: overlay;
  opacity: 0.9;
}
```

### As Decorative Element:
```html
<div class="wave-divider">
  <img src="patterns/wave_pattern_01.png" alt="" />
</div>
```

---

## 🎯 Key Messaging (From Brand Guidelines)

Use these phrases on the website:

**Hero Section:**
- "Your Compass in the Ocean of Marketing"
- "We guide brands with clarity"
- "Navara shapes bold brands that move with clarity"

**Value Props:**
- "Clear Strategy"
- "Strong Execution"
- "Built for Growth"
- "Trusted for Long-Term Growth"

**About:**
- "Navara guides brands with clear strategy, creative execution, and measurable growth"
- "Clarity in motion. Guided by strategy. Built to lead. Navigate with confidence."

**Tagline:**
- "integrated growth partner™"

---

## 🖥️ Quick HTML Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Navara - Your Compass in the Ocean of Marketing</title>
    <style>
        @font-face {
            font-family: 'Glancyr';
            src: url('fonts/Glancyr-SemiBold.woff2') format('woff2');
            font-weight: 600;
        }
        
        @font-face {
            font-family: 'Sherika';
            src: url('fonts/Sherika-Regular.woff2') format('woff2');
            font-weight: 400;
        }
        
        :root {
            --electric-royal: #001192;
            --blaze-orange: #FB6107;
            --turquoise: #06AED5;
            --white: #FFFFFF;
            --onyx: #0C0F0A;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Sherika', sans-serif;
            color: var(--onyx);
            line-height: 1.6;
        }
        
        h1, h2, h3 {
            font-family: 'Glancyr', sans-serif;
            font-weight: 600;
        }
        
        /* Header */
        header {
            background: var(--electric-royal);
            padding: 1rem 2rem;
        }
        
        .logo {
            height: 50px;
        }
        
        /* Hero Section */
        .hero {
            background: var(--electric-royal);
            background-image: url('patterns/wave_pattern_01.png');
            background-size: cover;
            background-blend-mode: overlay;
            color: var(--white);
            padding: 8rem 2rem;
            text-align: center;
        }
        
        .hero h1 {
            font-size: 3.5rem;
            margin-bottom: 1rem;
        }
        
        .hero p {
            font-size: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .cta-button {
            background: var(--blaze-orange);
            color: var(--white);
            padding: 1rem 2.5rem;
            font-size: 1.1rem;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-family: 'Glancyr', sans-serif;
            font-weight: 600;
            transition: transform 0.3s ease;
        }
        
        .cta-button:hover {
            transform: translateY(-2px);
            background: #E55506;
        }
        
        /* Services Section */
        .services {
            padding: 5rem 2rem;
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .services h2 {
            font-size: 2.5rem;
            color: var(--electric-royal);
            margin-bottom: 3rem;
            text-align: center;
        }
        
        .service-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }
        
        .service-card {
            padding: 2rem;
            border-left: 4px solid var(--turquoise);
            background: #f9f9f9;
        }
        
        .service-card h3 {
            color: var(--electric-royal);
            margin-bottom: 1rem;
        }
    </style>
</head>
<body>
    <header>
        <img src="logo/navara-logo-white.png" alt="Navara" class="logo">
    </header>
    
    <section class="hero">
        <h1>Your Compass in the Ocean of Marketing</h1>
        <p>We guide brands with clarity</p>
        <button class="cta-button">Get Started</button>
    </section>
    
    <section class="services">
        <h2>Built for Growth</h2>
        <div class="service-grid">
            <div class="service-card">
                <h3>Clear Strategy</h3>
                <p>Navigate with confidence through strategic brand positioning and market clarity.</p>
            </div>
            <div class="service-card">
                <h3>Strong Execution</h3>
                <p>Turn strategy into action with creative excellence and measurable results.</p>
            </div>
            <div class="service-card">
                <h3>Long-Term Growth</h3>
                <p>Build lasting market authority through integrated growth partnership.</p>
            </div>
        </div>
    </section>
</body>
</html>
```

---

## ✅ Next Steps

1. **Upload your fonts** to the project folder
2. **Copy this assets folder** to your website project
3. **Use the HTML template** as a starting point
4. **Reference the colors and typography** guide above
5. **Look at the social media templates** (preview folder) for design inspiration

---

## 📞 Questions to Ask Client

Before you start coding:
- How many pages? (Home, About, Services, Contact, Portfolio?)
- Do you have content/copy, or should I use the brand guideline phrases?
- Any specific features? (Contact form, blog, portfolio showcase?)
- Any competitor websites you like as reference?

---

**You're ready to build! 🚀**
