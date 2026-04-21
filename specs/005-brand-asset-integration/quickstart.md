# Quickstart: Visual Identity & Creative Asset Integration

**Feature**: 005-brand-asset-integration | **Date**: 2026-04-20

---

## Prerequisites

- Node 20+ installed
- `npm install` already run inside `frontend/`
- `navara_assets/Links/` directory present with all 9 source files

## Setup Steps

### 1. Copy brand assets

Run from repo root:

```bash
mkdir -p frontend/public/brand

cp "navara_assets/Links/Video Project 1.mp4"   frontend/public/brand/video-hero.mp4
cp "navara_assets/Links/Video Project.mp4"      frontend/public/brand/video-secondary.mp4
cp "navara_assets/Links/Artboard 2@4x.png"     frontend/public/brand/ab-phone.png
cp "navara_assets/Links/Artboard 4@4x.png"     frontend/public/brand/ab-texture.png
cp "navara_assets/Links/Artboard 5@4x.png"     frontend/public/brand/ab-figure.png
cp "navara_assets/Links/Artboard 11@4x.png"    frontend/public/brand/ab-lightbeam.png
cp "navara_assets/Links/Artboard 12@4x.png"    frontend/public/brand/ab-burst.png
cp "navara_assets/Links/Artboard 13@4x.png"    frontend/public/brand/ab-glitch.png
cp "navara_assets/Links/New Graphic Poster 1.png" frontend/public/brand/poster-arch.png
```

On Windows PowerShell:
```powershell
New-Item -ItemType Directory -Force -Path frontend/public/brand

Copy-Item "navara_assets/Links/Video Project 1.mp4"       "frontend/public/brand/video-hero.mp4"
Copy-Item "navara_assets/Links/Video Project.mp4"          "frontend/public/brand/video-secondary.mp4"
Copy-Item "navara_assets/Links/Artboard 2@4x.png"         "frontend/public/brand/ab-phone.png"
Copy-Item "navara_assets/Links/Artboard 4@4x.png"         "frontend/public/brand/ab-texture.png"
Copy-Item "navara_assets/Links/Artboard 5@4x.png"         "frontend/public/brand/ab-figure.png"
Copy-Item "navara_assets/Links/Artboard 11@4x.png"        "frontend/public/brand/ab-lightbeam.png"
Copy-Item "navara_assets/Links/Artboard 12@4x.png"        "frontend/public/brand/ab-burst.png"
Copy-Item "navara_assets/Links/Artboard 13@4x.png"        "frontend/public/brand/ab-glitch.png"
Copy-Item "navara_assets/Links/New Graphic Poster 1.png"  "frontend/public/brand/poster-arch.png"
```

### 2. Start dev server

```bash
cd frontend
npm run dev
```

Dev server runs at `http://localhost:5173`.

### 3. Verify assets are served

Open in browser:
- `http://localhost:5173/brand/ab-figure.png` — should render the atmospheric figure image
- `http://localhost:5173/brand/video-hero.mp4` — should stream video (or browser offers download)

### 4. Implement components

Follow task order from [plan.md](./plan.md):
1. Group A (setup + new components) before any page changes
2. Groups B–G (page changes) can be done in any order
3. Group H (typography) applied during or after page changes
4. Groups I–J (animation polish + QA) last

## Dev Testing Notes

- Toggle RTL by switching to Arabic in the Navbar language toggle
- Simulate reduced-motion in Chrome DevTools: Rendering tab → "Emulate CSS media feature `prefers-reduced-motion`"
- Simulate mobile bandwidth: DevTools → Network → Throttle to "Slow 3G" and verify video doesn't load (poster shows)
- Test at 375px, 768px, 1280px viewport widths
