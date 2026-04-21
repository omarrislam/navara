# Quickstart — Pass-Three Motion Implementation

A developer joining this task should be able to go from zero to shipped with the steps below. Follow the rollout order from the source brief exactly — each step is committable on its own and can be rolled back independently if a given motion doesn't land well.

## Prerequisites

- Node 20+, npm installed.
- Repo cloned, branch checked out: `git checkout 004-pass-three-motion`.
- Dev server reachable: from `frontend/`, run `npm install` once then `npm run dev`. Default URL is `http://localhost:5173/`.
- Browser with DevTools. Keep an RTL test open in a second tab (toggle via the site's EN/AR toggle in the Navbar).
- `prefers-reduced-motion` test: OS-level toggle is the source of truth; alternatively simulate in Chrome DevTools → Rendering → "Emulate CSS media feature prefers-reduced-motion".

## Step 0 — Asset copy + optimisation (20 min)

Copy all brand wave PNGs and the new client creative assets into the Vite public folder so they resolve at runtime. The source artboards are 4× exports (4320×5400px, up to 8 MB) and must be downscaled and compressed before committing — do **not** serve the raw exports.

### Wave pattern assets (existing)
```bash
cd "E:/Omar/Projects 2026/Navarav2/frontend/public"
mkdir -p images
cp "../../navara_assets/Links/back.png" "images/hero-wave-back.png"
cp "../../navara_assets/patterns/wave_pattern_01.png" "images/wave-pattern-01.png"
cp "../../navara_assets/patterns/wave_pattern_02.png" "images/wave-pattern-02.png"
```

### New client creative assets
Four artboard illustrations and one graphic poster have been added to `navara_assets/Links/`. These are transparent-background RGBA PNGs intended for animated decoration. Copy and rename them:

```bash
# Halftone poster — already web-sized (858×659, ~674 KB). Compress to ≤150 KB.
cp "../../navara_assets/Links/New Graphic Poster 1.png" "images/creative-poster-halftone.png"

# Artboard 1 — navy brand illustration (portrait, transparent bg). Downscale to ≤ 800px wide and compress to ≤ 150 KB.
cp "../../navara_assets/Links/Artboard 1@4x.png" "images/creative-artboard-01.png"

# Artboard 5 — light-blue brand illustration. Downscale to ≤ 800px wide, ≤ 150 KB.
cp "../../navara_assets/Links/Artboard 5@4x.png" "images/creative-artboard-05.png"

# Artboard 10 — teal brand illustration. Downscale to ≤ 800px wide, ≤ 150 KB.
cp "../../navara_assets/Links/Artboard 10@4x.png" "images/creative-artboard-10.png"
```

**Assets NOT copied in this pass** (deferred — too large or color mismatch): Artboard 2, 4, 11, 12, 13. Artboards 11 and 13 are 7–8 MB raw; if they are needed later, optimise first in a separate asset-prep task.

**Optimisation tooling** (use whichever is available):
```bash
# Option A — ImageMagick (if installed)
magick "images/creative-artboard-01.png" -resize 800x -strip "images/creative-artboard-01.png"

# Option B — Squoosh CLI
npx @squoosh/cli --oxipng '{}' --resize '{"width":800}' images/creative-artboard-01.png

# Option C — Online: squoosh.app or tinypng.com (download, replace file)
```

Verify each file is ≤ 150 KB after optimisation. Confirm via browser that each resolves at its public URL (e.g., `http://localhost:5173/images/creative-poster-halftone.png`).

## Step 1 — Button rewrite (60 min)

Open `frontend/src/components/ui/Button.jsx`. Replace the implementation per the contract in `contracts/Button.md`. Key points:
- Preserve the existing prop surface — no call-site touches required.
- Use Framer Motion `motion.<a|button>` with `whileHover="hover"` and child `variants`.
- Sweep layer is a separate absolutely-positioned `motion.span` at `z-0`; label group is `relative z-10`.
- Duration 450ms, ease `[0.7, 0, 0.3, 1]` for the sweep.
- Import `useReducedMotion` from `framer-motion` and branch to the pre-pass class string when reduced.
- Import `useTranslation` from `react-i18next` and read `i18n.language === 'ar'` for RTL sweep direction.
- Arrow: `ArrowRight` from `lucide-react`, size 18.

**Verify**:
1. Reload home page. Hover the hero primary CTA — blue sweep, label lift, arrow slides in.
2. Hover the hero WhatsApp CTA — darker-green sweep; WhatsApp icon stays leading; arrow trails.
3. Tab to the CTA — focus ring visible, sweep does not trigger.
4. Toggle to Arabic — sweep enters from the right.
5. Enable reduced motion — hover shows only translate-y + shadow, no sweep.

Commit: `feat(ui): rewrite Button with sweep + label-lift + trailing arrow motion`.

## Step 2 — Navbar link animation (45 min)

Open `frontend/src/components/layout/Navbar.jsx`. Add a `NavLinkAnimated` local component above `Navbar` export. Replace the inline `NAV_LINKS.map((...)) => <NavLink ... />` block with the new component. Preserve active-route styling (persistent underline + turquoise colour). Keep `activeLinkClass` removed — the new component internalises it.

**Verify**:
1. Reload. Hover each desktop nav link — label flips vertically, underline wipes from start edge.
2. Navigate to `/about` — the "About" link shows its underline permanently.
3. Toggle to Arabic — underline originates from the right.
4. Reduced motion — only colour change + static underline.
5. Mobile menu (hamburger) still opens and animates correctly (unchanged).

Commit: `feat(navbar): animated nav link with label swap + underline wipe`.

## Step 3 — HeroWaveBackdrop (90 min)

Create `frontend/src/components/ui/HeroWaveBackdrop.jsx` per `contracts/HeroWaveBackdrop.md`.

The component now renders **five** stacked layers (updated from four — see contract amendment):

| z | Asset | Role | Animation |
|---|-------|------|-----------|
| 0 | Orbs (inline divs) | Ambient glow | Existing x/y float loops, dimmed |
| 10 | `wave-pattern-01.png` (×2) | Wave band A | translateX 0% → -50% over 32s linear |
| 20 | `wave-pattern-02.png` (×2) | Wave band B | translateX -50% → 0% over 48s linear |
| 30 | `hero-wave-back.png` | Decorative poster | y: [0, -20, 0] over 8s easeInOut |
| 40 | `creative-poster-halftone.png` | Halftone circular accent | y: [0, -12, 0] over 10s easeInOut + slow rotate: [0, 6, 0] deg over 18s easeInOut |

The halftone poster (`creative-poster-halftone.png`) is the new halftone navy circular illustration. Position it bottom-left of the hero (`bottom-[-5%] start-[-8%]`, `w-[45%] max-w-[420px]`, `opacity-[0.12]`, `mix-blend-screen`). The dual y-float + subtle rotation makes it feel alive without competing with the wave bands.

In `Home.jsx`:
- Remove the inline `<div aria-hidden="true" className="absolute inset-0 ...">` containing the three orbs (`Home.jsx:122-141`).
- Add the import `import HeroWaveBackdrop from '../components/ui/HeroWaveBackdrop'`.
- Place `<HeroWaveBackdrop reduced={shouldReduceMotion} />` as the first child of the hero `<section>`.
- Keep the hero section's `relative overflow-hidden` on the outer wrapper and `relative z-10` on the text container — change to `z-40` to sit above all backdrop layers.

**Verify**:
1. Reload home. Two wave bands are drifting in opposite directions. `hero-wave-back.png` poster floats top-right. Halftone circular element floats bottom-left with a subtle rotation. Orbs are visibly present but dimmer than the waves.
2. No horizontal scroll at 320 / 375 / 768 / 1024 / 1440 / 1920 px.
3. Reduced motion — all five layers are static; composition still looks intentional.
4. DevTools → Performance tab — no paint-storm warnings.

Commit: `feat(home): add HeroWaveBackdrop layered hero composition`.

## Step 4 — LineShadeWrapper + integrate four sections (60 min)

Create `frontend/src/components/layout/LineShadeWrapper.jsx` per `contracts/LineShadeWrapper.md`.

Integrate into `Home.jsx` — add one `<LineShadeWrapper ... />` as a direct child of each of the following sections:
- Hero (below `<HeroWaveBackdrop />`, above text content): sparse turquoise horizontal.
- Why Navara (blue section): normal orange diagonal.
- Stats (dark section): normal orange horizontal, `direction="down"`.
- How We Work Summary (light section): sparse blue horizontal.

The sections are already `relative` — no wrapper changes needed. The wrapper sits at `z-0`; confirm no content element needs its own `z-10` re-application.

**Verify**:
1. Reload. Each of the four target sections shows a subtle line pattern.
2. Lines drift gently; do not overlap or clip content.
3. Click through each section — clicks pass through to content.
4. Mobile: line count is visibly lower.
5. Reduced motion: lines static.
6. `SectionDivider` components between sections still render unchanged.

Commit: `feat(home): add LineShadeWrapper decoration to four sections`.

## Step 5 — ServicesSlider (120 min)

Create `frontend/src/components/ui/ServicesSlider.jsx` per `contracts/ServicesSlider.md`.

In `Home.jsx`:
- Import `ServicesSlider`.
- Replace the `<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">...{SERVICES.map(...)}</div>` block (`Home.jsx:285-289`) with `<ServicesSlider services={SERVICES} />`.
- Keep the H2, subheading, and the "View all services" CTA below the slider.

**Verify**:
1. Desktop: 3 cards visible; after 5s of no interaction the track shifts by one card.
2. Hover pauses auto-advance; leave resumes.
3. Drag track; release snaps to nearest index.
4. Click pagination dots — jumps directly to that index.
5. Tablet (768–1023): 2 cards visible.
6. Mobile (< 768px): native snap-scroll strip; no dots; swiping feels native.
7. Tab backgrounded → auto-advance pauses; return → resumes.
8. RTL: first card on right; auto-advance moves rightward.
9. Reduced motion: no auto-advance, no drag, dots still navigate instantly.

Commit: `feat(home): replace services grid with ServicesSlider`.

## Step 6 — Wave motif reuse + scroll progress + RevealText + magnetic CTA wrap (60 min)

Still in `Home.jsx`:
- **Scroll progress accent**: define a small in-file `ScrollProgressAccent` sub-component that uses `useScroll()`'s `scrollYProgress` and renders a fixed `motion.div` on the right edge, `hidden lg:block`. Height 40, width 2px, `bg-navara-orange/60`. Inner fill uses `scaleY={scrollYProgress}` with `origin-top`.
- **Mid-page wave + creative accents**: The wave motif and the new artboard illustrations now share this step. All new mid-page decoration must remain `pointer-events-none`, `aria-hidden`, `opacity ≤ 0.12`, and use only `y`-axis float (no layout-triggering properties).
  - **Why Navara section** — add both:
    1. Wave: `<motion.img src="/images/wave-pattern-02.png" className="absolute bottom-0 end-0 w-[60%] rotate-180 opacity-[0.07] pointer-events-none select-none" animate={!shouldReduceMotion ? { y: [0, -15, 0] } : undefined} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} aria-hidden="true" alt="" />`
    2. Artboard 05 (light-blue): `<motion.img src="/images/creative-artboard-05.png" className="absolute top-[-5%] end-[-6%] w-[35%] max-w-[360px] opacity-[0.08] pointer-events-none select-none" animate={!shouldReduceMotion ? { y: [0, -18, 0] } : undefined} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} aria-hidden="true" alt="" />`
  - **Stats band section** — add:
    1. Artboard 10 (teal): `<motion.img src="/images/creative-artboard-10.png" className="absolute bottom-[-8%] start-[-4%] w-[28%] max-w-[280px] opacity-[0.10] pointer-events-none select-none" animate={!shouldReduceMotion ? { y: [0, 14, 0] } : undefined} transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }} aria-hidden="true" alt="" />`
  - **How We Work summary section** — add:
    1. Artboard 01 (navy): `<motion.img src="/images/creative-artboard-01.png" className="absolute top-[10%] end-[-3%] w-[22%] max-w-[240px] opacity-[0.07] pointer-events-none select-none" animate={!shouldReduceMotion ? { y: [0, -10, 0] } : undefined} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }} aria-hidden="true" alt="" />`
- **RevealText h2 conversion**: for each `<h2>` currently wrapped in `<FadeUp ...><h2>{...}</h2></FadeUp>`, replace with `<RevealText as="h2" className="...(same classes)">`. Remove the outer `<FadeUp>`. Headings that are not inside a `FadeUp` (rare — all current h2s are) do not need editing.
- **Magnetic CTA wrap**: wrap every primary/secondary CTA on the page in `<MagneticHover strength={0.3}>`. Audit:
  - Hero primary & whatsapp CTA — ALREADY wrapped. Leave.
  - `home.services.cta` link → wrap.
  - `home.proof.cta` link → wrap.
  - `home.howWeWorkSummary.cta` link → wrap.
  - `CTABanner`'s internal CTAs → wrap at the call site inside `CTABanner.jsx` (not inside `Home.jsx`). Open `CTABanner.jsx` and wrap its button children in `<MagneticHover>`.

In `Footer.jsx`:
- **Footer wave watermark**: add a second absolute-positioned `<img src="/images/wave-pattern-02.png" className="absolute top-0 inset-x-0 w-full opacity-[0.05] pointer-events-none select-none" alt="" aria-hidden="true" />` just inside the `<footer>` tag, above the existing logo watermark div.

**Verify**:
1. Reload. Scroll accent visible on right on desktop; invisible on mobile.
2. `why-navara` section shows a faint rotated wave in the corner.
3. Footer shows a faint wave above its content.
4. Every h2 reveals with a clip-path wipe (not a simple fade) when scrolling into view.
5. Hovering near any CTA on the page (not just hero) nudges it magnetically on fine-pointer devices.
6. Reduced motion: no scroll-linked fill (accent static), no wave float, no clip-path (plain headings), no magnetic attraction.

Commit: `feat(home): add scroll accent, wave motif reuse, RevealText h2, page-wide magnetic CTAs`.

## Step 7 — Polish pass (60 min)

- **RTL sweep audit**: run through the page in Arabic. Focus on:
  - Every button sweep mirrors correctly.
  - Nav link underlines originate from the right.
  - Slider first card on right, advance direction reversed.
  - Scroll accent on left edge (logical `start-8`).
- **Reduced-motion audit**: enable OS-level reduced motion. Check:
  - Zero continuous animation anywhere on the home page.
  - Slider auto-advance disabled; dots still navigate.
  - Count-up stats render final value (existing behaviour — no pass-three change).
  - Scroll progress bar in Navbar still renders (existing).
- **Viewport sweep**: 320, 375, 768, 1024, 1440, 1920. No horizontal scroll anywhere.
- **Browser sweep**: Chrome, Firefox, Safari. Same motion behaves identically.
- **Lint**: `npm run lint` — zero new warnings.
- **Build**: `npm run build` — zero errors, Vite output size delta within budget.
- **Perf spot check**: DevTools → Lighthouse → Mobile → Performance. Score within 3 points of pre-pass baseline.

Commit: `chore(home): pass-three polish — RTL/reduced-motion/cross-browser verification`.

## Step 8 — Commit + lint + final build (15 min)

- Squash-review the commit graph: one commit per implementation step.
- `npm run lint && npm run build` one more time as a gate.
- Push to the feature branch.
- Open PR against `main`; populate the PR description with the Section 9 checklist from the source brief.

## Troubleshooting

- **Wave images not loading**: confirm files are in `frontend/public/images/` (not `src/assets/`). Vite serves `public/*` at root URL.
- **Slider jump on resize**: recompute `cardWidth` on window resize; clamp `activeIndex`. Already covered in the contract.
- **Line-shade layer obscuring content**: ensure content siblings have `relative z-10` (or higher). The wrapper is `z-0` by default but background colours with `z-auto` can sometimes paint above.
- **Button sweep flicker on rapid hover-in/hover-out**: Framer Motion's `whileHover` handles this via variant reset. If you still see flicker, confirm you're not also attaching CSS `:hover` transitions to the same elements.
- **RTL nav underline on wrong side**: the underline uses `origin-start` Tailwind logical class. Verify the parent `<html>` has `dir="rtl"` when Arabic is active.
