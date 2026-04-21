# Quickstart: Navara Frontend Website

**Feature**: `001-navara-frontend`
**Date**: 2026-04-13
**Branch**: `001-navara-frontend`

---

## Prerequisites

- Node.js 20+ and npm 10+
- Git
- Access to `navara_assets/` directory at repository root (fonts and images)

---

## 1. Install Dependencies

```bash
npm install
```

---

## 2. Configure Environment Variables

Copy the example env file and fill in values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# Booking link (Calendly or equivalent — placeholder until provided)
VITE_BOOKING_URL=#

# WhatsApp deep link (replace with real number)
VITE_WHATSAPP_URL=https://wa.me/1234567890

# Formspree form ID (create a form at formspree.io and paste the ID)
VITE_FORMSPREE_FORM_ID=your_form_id_here
```

---

## 3. Prepare Fonts

Convert source `.otf` files to `.woff2` and copy to `src/assets/fonts/`.

Minimum required weights:
- Glancyr: 400 (Regular), 600 (SemiBold), 700 (Bold)
- Sherika: 300 (Light), 400 (Regular), 500 (Medium), 700 (Bold)

```bash
# Using fonttools (pip install fonttools brotli):
pyftsubset "navara_assets/Fonts/Glancyr-Regular.otf" \
  --output-file="src/assets/fonts/Glancyr-Regular.woff2" \
  --flavor=woff2 --layout-features='*'

# Repeat for each weight. Or use any online OTF→WOFF2 converter.
```

**Verify Arabic support in Sherika**: open `navara_assets/Fonts/Sherika/Sherika-Regular.otf`
in a font tool and check for glyphs in Unicode range U+0600–U+06FF. If present, Sherika
covers Arabic. If absent, the fallback system font stack applies automatically via CSS.

---

## 4. Prepare Images

Copy optimized images from `navara_assets/web-ready/` to `src/assets/images/`:

```bash
cp navara_assets/web-ready/navara-logo-white-200w.png src/assets/images/
cp navara_assets/web-ready/navara-logo-white-500w.png src/assets/images/
cp navara_assets/web-ready/navara-logo-white-100w.png src/assets/images/
cp navara_assets/logo/navara-logo-simplified.svg src/assets/images/
cp navara_assets/web-ready/wave_pattern_01.png src/assets/images/
cp navara_assets/web-ready/wave_pattern_02.png src/assets/images/
```

Verify wave pattern images are < 150KB. Compress further with `squoosh` or `sharp` if
needed.

---

## 5. Start Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 6. Test Both Languages and All Breakpoints

After any UI change, verify in all four combinations:

| Language | Direction | Test at |
|---|---|---|
| English | LTR | 375px, 768px, 1280px |
| Arabic | RTL | 375px, 768px, 1280px |

To switch to Arabic: click `AR` in the Navbar.

To simulate reduced motion: in Chrome DevTools → Rendering → Emulate CSS media feature
`prefers-reduced-motion: reduce`. Verify all animations are suppressed.

---

## 7. Verify No Pricing Displayed

After building any page, run a full-page text search (Ctrl+F in browser) for:
- Any currency symbols: `$`, `£`, `€`, `ر.س`, `ج.م`
- Any pricing words: "price", "package", "tier", "plan", "cost", "rate"

If any are found: remove immediately — this is a hard constitution constraint.

---

## 8. Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 9. Lint Check

```bash
npm run lint
```

All lint errors MUST be resolved before committing. ESLint + Prettier are configured in
`.eslintrc.cjs` and `.prettierrc`.

---

## File Reference

| Path | Purpose |
|---|---|
| `src/config/links.js` | BOOKING_URL, WHATSAPP_URL — single source for all CTAs |
| `src/locales/en.json` | English translation strings |
| `src/locales/ar.json` | Arabic translation strings |
| `src/styles/globals.css` | `@font-face` declarations + CSS custom properties |
| `tailwind.config.js` | Navara color tokens + font families |
| `src/App.jsx` | React Router + AnimatePresence + i18n dir/lang handler |
