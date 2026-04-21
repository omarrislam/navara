# Component Contract: Navbar

**Type**: Layout component (appears on all 6 pages)
**File**: `src/components/layout/Navbar.jsx`

## Responsibilities

- Render the Navara logo (links to `/`)
- Render navigation links in the specified order
- Render the "Book a Call" CTA button
- Render the `EN | AR` language toggle
- Show a turquoise underline indicator on the active route
- On mobile: replace links with a hamburger button that opens a full-screen overlay
- Apply staggered Framer Motion entrance on link items

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| *(none)* | — | — | — | Navbar derives all state internally (active route from React Router, language from i18next) |

## Internal State

| State | Type | Description |
|---|---|---|
| `mobileOpen` | boolean | Whether the mobile overlay is visible |

## Behavior Contracts

- Background MUST be `#001192` at all times — no transparent variant.
- MUST be `position: sticky; top: 0; z-index: 1000`.
- Logo height MUST be 44px; src MUST be `navara-logo-white-200w.png`.
- Active route MUST show turquoise underline (`border-b-2 border-navara-turquoise`).
- Mobile hamburger MUST trigger a full-screen overlay with staggered link entrance
  animation (Framer Motion `staggerChildren: 0.1s`).
- In RTL mode: logo aligns right, links and language toggle mirror.
- Language toggle click MUST call `i18n.changeLanguage()` and update
  `document.documentElement.dir` + `document.documentElement.lang`.

## Accessibility

- Nav landmark: `<nav aria-label="Main navigation">`
- Hamburger button: `aria-label="Open menu"` / `aria-label="Close menu"` based on state
- Mobile overlay: `role="dialog"` with focus trap
- Active link: `aria-current="page"`
