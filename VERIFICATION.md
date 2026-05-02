# Navara — Dashboard ↔ Public Site Verification Matrix

A 10-minute walkthrough that proves every dashboard surface actually controls the public
site. Run this after every deploy.

> **Setup**: open two browser windows side-by-side — one with `/dashboard/...`, one with the
> public surface. Make a change → save → hard-refresh the public window → confirm.

---

## A. Site Config

`/dashboard/site-config` → `/api/site-config` → consumed by Footer, FloatingContacts,
StickyBooking, Contact info cards, and the geo-aware market block.

| Dashboard field | Public surface | How to verify |
|---|---|---|
| Global → LinkedIn URL | Footer "Connect" → LinkedIn link | Click link, lands on the saved URL |
| Global → Instagram URL | Footer "Connect" → Instagram link | Same |
| Global → Contact email | Footer "Connect" → mailto link, Contact page email card | Reload `/contact`, top email card shows new value |
| Global → Meta title / description | `<head>` `<title>` per page (where overridden) | View page source, search for the strings |
| EG / KSA → Phone | FloatingContacts phone tab (when scrolled) | Visit with that market's IP/VPN, hover the phone tab — number matches |
| EG / KSA → WhatsApp | FloatingContacts WA tab + Footer "WhatsApp Us" | Click — `wa.me/<digits>` matches |
| EG / KSA → Office | Contact page office card | Reload `/contact`, office card matches |
| EG / KSA → Hours | Contact page hours card | Same |
| EG / KSA → Cal.com path | Contact form **success state** "Book your call now" link | Submit form → success page CTA opens `cal.com/<path>` |

---

## B. Translations

`/dashboard/translations` → `/api/translations/:lang` → consumed by every `t('...')` call
in the public site via i18next.

| Dashboard action | Public surface | How to verify |
|---|---|---|
| Edit `nav.cta` (EN) | Navbar "Book a Call" button | Save → reload `/` → button text matches |
| Edit `home.faq.item1.q` | Home FAQ first question (when no DB FAQ rows exist) | Save → reload `/` → FAQ heading matches |
| Edit any `homeV2.*` key | Home page section | Save → reload `/` → text updates |
| Switch site language to AR | All text flips to AR + RTL | Click navbar AR button, layout flips, text reads RTL |

> ⚠ **Hard refresh required** — i18next caches the bundle in memory. Dashboard "Save All"
> calls `i18n.reloadFromBackend()` so the dashboard itself updates instantly, but other
> open tabs need a refresh.

---

## C. FAQ Module

`/dashboard/faq` → `/api/faq` (public, enabled-only, sorted) → Home FAQ accordion.

| Dashboard action | Public surface | How to verify |
|---|---|---|
| Add new item (EN + AR required) | Home FAQ section adds the new question at the next sort_order | Save → reload `/` → new accordion row at the bottom |
| Toggle `enabled = false` on an item | Item disappears from public list | Save → reload `/` → item gone |
| Reorder via "Position" field | Items sort in ascending sort_order | Save with `sortOrder=0` → reload → item moves to top |
| Switch site language to AR | Question/answer text switches to `questionAr`/`answerAr` | Toggle AR in navbar → FAQ now shows the Arabic strings |

---

## D. Testimonials Module

`/dashboard/testimonials` → `/api/testimonials` (public, published-only, sorted) → Home
testimonials carousel.

| Dashboard action | Public surface | How to verify |
|---|---|---|
| Add testimonial with `status=draft` | **Excluded** from carousel | Reload `/` → not visible |
| Flip to `status=published` | Appears in carousel | Reload `/` → appears at sort_order |
| Set rating to 3 | Stars in card show 3 filled, 2 empty | Reload `/` → carousel card matches |
| Upload photo | Author avatar in carousel uses uploaded image | Reload `/` → photo renders |
| Upload video file (or paste video URL) + thumbnail | Carousel renders an inline video player with the thumbnail as poster | Reload `/` → click play, video plays inline |
| Click a non-active card in the carousel | Card slides to center; inactive cards' video/audio stops immediately | Click peripheral card — sound from previous active card cuts |
| Delete a testimonial with media | Cloudinary asset is destroyed too | Cloudinary console → file gone |

---

## E. Logos Module

`/dashboard/logos` → `/api/logos` → Home `PlatformLogos` (renders both client + partner rows).

| Dashboard action | Public surface | How to verify |
|---|---|---|
| Upload a client logo | Appears in client marquee row | Reload `/` → top row marquee includes it |
| Upload a partner badge | Appears in partner row beneath clients | Same — partner row populates |
| Reorder by sortOrder | Marquee order matches | Save → reload → order updated |
| Delete a logo | Disappears from marquee + Cloudinary asset destroyed | Reload + Cloudinary check |

---

## F. Case Studies Module

`/dashboard/case-studies` → `/api/case-studies` (public, published-only, sorted).

| Dashboard action | Public surface | How to verify |
|---|---|---|
| Save a case study | Available via `GET /api/case-studies` and `GET /api/case-studies/:slug` | `curl /api/case-studies` → JSON contains it |
| `status=draft` | Excluded from public endpoint | `curl` returns it under `/admin` only |
| Duplicate slug | Returns 409 | Save → red banner "Slug must be unique" |
| Upload cover image | Stored URL persists across reload | Refetch → JSON includes `coverImage` URL |

> ⚠ The public marketing site does **not yet have a case studies grid component**. The
> data flows correctly via the API but isn't rendered anywhere yet. Add the component
> when you're ready to surface it.

---

## G. Geo Detection

`/api/geo` → consumed by GeoContext → drives FloatingContacts/Footer/StickyBooking/Contact
info cards.

| Visitor IP origin | Expected market | How to verify |
|---|---|---|
| Egyptian IP | `Egypt` (eg block) | Visit from Egypt or `?geo=Egypt` in dev |
| Saudi IP | `KSA` (ksa block) | Visit from KSA / VPN or `?geo=KSA` in dev |
| Any other / unknown / failed lookup | `Egypt` (fallback) | Visit from Europe — fallback to EG |

In production, `/api/geo` reads `req.ip` directly from Hostinger's reverse proxy
(`trust proxy = 1`). The dev-only `?ip=` and `?market=` overrides are gated by
`NODE_ENV !== 'production'`.

---

## H. Lead Capture

Public form `/contact` → `POST /api/leads` → admin email + (optional) Cal.com booking.

| Action | Expected | How to verify |
|---|---|---|
| Submit valid form (real email + slot) | 201 + lead in `/dashboard/leads` + booking confirmation email | Check inbox + dashboard |
| Submit without picking a slot | Lead saved but no Cal.com booking | Dashboard shows lead; no booking email |
| Submit with broken SMTP | Lead still saved (no error to visitor); admin doesn't get email | Dashboard shows lead, backend logs SMTP error |
| Submit 11 times in an hour from same IP | 11th returns 429 "Too many submissions" | Stress-test with curl |
| Submit with invalid email format | 400 + form shows server error | Client validates first; server is the safety net |
| Honeypot `nv_check_x` filled | 400 "Invalid submission" | Bots only — humans won't see this |

---

## I. Admin auth

`/dashboard/login` → `POST /api/auth/login` → JWT in localStorage.

| Action | Expected | How to verify |
|---|---|---|
| Right credentials | 200 + token + redirect to `/dashboard` | Login flow works |
| Wrong password | 401 "Invalid credentials" (no enumeration) | Same response for wrong user too |
| 6 wrong attempts in a minute | 6th returns 429 | Hammer with curl |
| Visit `/dashboard/leads` with no token | Redirect to `/dashboard/login` | URL bar flips |
| Token expires (7 days) | API returns 401 → `navara:auth:expired` event → AuthContext logs out | Manually expire token in DevTools |

---

## J. Email config (admin)

`/dashboard/site-config` (or wherever email config UI lives) → `/api/email-config`.

| Action | Expected |
|---|---|
| GET | `smtpPass` shows as `••••••••` (never the real value) |
| PUT with `smtpPass: '••••••••'` | Stored password unchanged |
| PUT with new password | Stored password overwritten |
| POST `/api/email-config/test` | Sends a test email to `notify_email`; returns success or the SMTP error verbatim |

---

## K. Constitutional gates (Principle IV — Frontend / Backend Separation)

| Gate | Check |
|---|---|
| IV.a — No server secrets in client bundle | `npm run check:secrets` greps `frontend/dist/` for `JWT_SECRET`, `MYSQL_PASSWORD`, `SMTP_PASS`, `CLOUDINARY_API_SECRET`, `ADMIN_PASSWORD_HASH` — should print "OK" |
| IV.b — No raw SQL | `grep -rE "sequelize\.query\(\`" backend/src/` returns nothing |
| IV.c — Auth on every admin route | Every non-public router imports `requireAuth` (auth.js + geo.js + leads POST + slots are intentionally public) |
| IV.d — No local-disk uploads | `multer-storage-cloudinary` streams direct to Cloudinary |
| IV.e — CORS whitelist | Single origin `FRONTEND_ORIGIN`; no `*` |
| V — Bilingual | `SELECT lang FROM translations` returns both `en` AND `ar` |

---

## How to use this doc

After **every** deploy:

1. Walk sections A → K in order
2. For any failure, the row tells you which file/endpoint to investigate
3. If a row passes, tick the box mentally and move on

The whole thing should take **~10 minutes** for a clean deploy and **~30 minutes** if
you hit issues.
