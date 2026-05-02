# Navarav2 Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-04-30

## Active Technologies
- JavaScript ES2022+ (no TypeScript). Node 20+ for build only. + React 18, Vite 5, Tailwind CSS v4, Framer Motion 11, i18next, react-i18next, Lucide React (001-navara-frontend)
- `src/data/mockDashboard.js` — in-memory mock with base64 support for image/video blobs (001-navara-frontend)
- JavaScript ES2022+ (no TypeScript). Node 20+ for build only. + React 19.2, Vite 8, Tailwind CSS v4, Framer Motion 12.38, i18next 26, react-i18next 17, lucide-react 1.8, react-router-dom 7, react-helmet-async 3. No new runtime dependency introduced by this feature. (004-pass-three-motion)
- N/A — no persisted state added. Slider index is component-local in-memory state; scroll-progress is derived from `useScroll`. (004-pass-three-motion)
- JavaScript ES2022+, React 19.2 (no TypeScript) + Framer Motion 12.38, Tailwind CSS v4, i18next 26, react-i18next 17, react-router-dom 7, lucide-react 1.8 (005-brand-asset-integration)
- N/A — static asset files served from `frontend/public/brand/` (005-brand-asset-integration)
- JavaScript ES2022+, React 19.2 (no TypeScript) + Vite 8, Tailwind CSS v4 (CSS-first), Framer Motion 12.38, i18next 26, react-i18next 17, react-router-dom 7, lucide-react 1.8 (006-navara-homepage-v2)
- N/A — static data only; testimonials and FAQs served from `mockDashboard.js` or inline translation keys (006-navara-homepage-v2)
- Node.js 20 LTS (backend); JavaScript ES2022+ (no TypeScript) — matches existing frontend convention. + Express 4, Sequelize 6 + mysql2, jsonwebtoken, bcrypt, Nodemailer, Cloudinary SDK, multer + multer-storage-cloudinary, cors, dotenv, express-rate-limit. (007-navara-backend)
- MySQL 8 (Hostinger hPanel-managed) for all relational data. Cloudinary (free tier) for image/video assets — only URLs and `public_id` strings persisted in MySQL. (007-navara-backend)

- JavaScript ES2022+ (no TypeScript for MVP); Node 20+ (build only) (001-navara-frontend)

## Project Structure

```text
src/
├── components/layout/   # Navbar, Footer, Section
├── components/ui/       # Button, ServiceCard, IndustryCard, CTABanner, etc.
├── components/animations/
├── pages/               # Home, About, Services, Industries, HowWeWork, Contact
├── locales/             # en.json, ar.json
├── assets/              # fonts/, images/, icons/
├── styles/              # globals.css
├── config/              # links.js (BOOKING_URL, WHATSAPP_URL)
├── App.jsx
└── main.jsx
specs/001-navara-frontend/  # Feature spec, plan, research, data-model, contracts
navara_assets/              # Source brand assets (fonts, images — not bundled directly)
```

## Commands

npm run dev; npm run build; npm run lint; npm run preview

## Code Style

- JavaScript ES2022+ (no TypeScript)
- Tailwind CSS utility classes — no inline `style={{}}` except for dynamic `clamp()` values
- i18next translation keys for ALL user-facing strings — no hardcoded copy in JSX
- Framer Motion for all animations; wrap in `useReducedMotion` check
- Design tokens: use `text-navara-blue`, `bg-navara-orange` etc. — never raw hex in classes

## Recent Changes
- 007-navara-backend: Added Node.js 20 LTS (backend); JavaScript ES2022+ (no TypeScript) — matches existing frontend convention. + Express 4, Sequelize 6 + mysql2, jsonwebtoken, bcrypt, Nodemailer, Cloudinary SDK, multer + multer-storage-cloudinary, cors, dotenv, express-rate-limit.
- 006-navara-homepage-v2: Added JavaScript ES2022+, React 19.2 (no TypeScript) + Vite 8, Tailwind CSS v4 (CSS-first), Framer Motion 12.38, i18next 26, react-i18next 17, react-router-dom 7, lucide-react 1.8
- 005-brand-asset-integration: Added JavaScript ES2022+, React 19.2 (no TypeScript) + Framer Motion 12.38, Tailwind CSS v4, i18next 26, react-i18next 17, react-router-dom 7, lucide-react 1.8


<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
