# Navara — Deploy to Hostinger Business

End-to-end checklist for putting `navara.com` live on Hostinger Business shared hosting.
Covers backend (Node.js + Express + MySQL), frontend (Vite static build), and integrations
(Cloudinary, SMTP, Cal.com).

> Read the entire **Pre-flight** section once. Skipping it is the single biggest source of
> "it works locally but not in prod" pain.

---

## 1. Pre-flight (do once)

### 1.1 Accounts you need

| Account | What for | Notes |
|---|---|---|
| Hostinger Business | Node app, MySQL DB, domain, SSL | Already paid for |
| Cloudinary (free) | Image/video uploads, auto-thumbnails, CDN | 25 GB / 25 GB-bw free tier |
| SMTP provider | Lead notification + booking confirmation emails | Hostinger email, Gmail (app password), Brevo, or Mailtrap for testing |
| Cal.com | Auto-booking on form submit | Free tier is fine |

### 1.2 Generate the two hard secrets

Run on your local machine:

```bash
# Admin password hash — used by /api/auth/login
node -e "console.log(require('bcrypt').hashSync('REPLACE-WITH-YOUR-REAL-ADMIN-PASSWORD', 12))"

# JWT signing secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Keep these — you'll paste them into the Hostinger env vars in step 3.4.

### 1.3 Final code state

```bash
# from repo root
cd backend  && npm install --legacy-peer-deps && npm test
cd ../frontend && npm install --legacy-peer-deps && npm run build
```

All 48 backend tests pass. `frontend/dist/` builds without warnings. If either fails, **do
not deploy** — fix locally first.

---

## 2. Hostinger MySQL database

1. hPanel → **Databases → MySQL Databases**
2. Click **Create new database**:
   - Database name: `u123456_navara` (Hostinger prefixes with your account ID)
   - Username: `u123456_navara`
   - Password: generate a strong one — save it for step 3.4
3. Note the **MySQL Host** field at the top of the page (usually `localhost` for shared)
4. Note the **Port** (almost always `3306`)

---

## 3. Hostinger Node.js app

### 3.1 Create the application

1. hPanel → **Advanced → Node.js**
2. Click **Create Application**:
   - **Node.js version**: 20 (or 22 if available — both work)
   - **Application root**: `domains/navara.com/backend`
   - **Application URL**: `api.navara.com` (or your domain root if you don't want a subdomain)
   - **Application startup file**: `server.js`
3. Click **Create**.

### 3.2 Upload the code

Two options:

**(a) Git deployment (recommended)**:
- hPanel → **Advanced → Git**
- Add repository, point to your branch (e.g., `main` or `007-navara-backend`)
- Set deploy path to `domains/navara.com/backend`

**(b) SFTP / hPanel File Manager**:
- Upload `backend/` folder contents (everything except `node_modules/` and `.env`) to `domains/navara.com/backend/`

### 3.3 Install dependencies

In hPanel → **Node.js → Run NPM Install**, or via terminal:

```bash
cd domains/navara.com/backend
npm ci --omit=dev --legacy-peer-deps
```

`--legacy-peer-deps` is required because `multer-storage-cloudinary@4` declares a stale
peer for `cloudinary@^1` but works fine with v2.

### 3.4 Set environment variables

hPanel → **Node.js → Environment Variables** → paste each row. **Never commit these to git.**

```env
# Server
PORT=3001
NODE_ENV=production
FRONTEND_ORIGIN=https://navara.com

# MySQL (from step 2)
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=u123456_navara
MYSQL_PASSWORD=<paste real password>
MYSQL_DATABASE=u123456_navara

# Auth (from step 1.2)
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=<paste bcrypt hash>
JWT_SECRET=<paste 128-char hex>
JWT_EXPIRES_IN=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=<your cloud name>
CLOUDINARY_API_KEY=<your api key>
CLOUDINARY_API_SECRET=<your api secret>

# SMTP (Hostinger email or any provider)
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=hello@navara.com
SMTP_PASS=<smtp password>
NOTIFY_EMAIL=omar@navara.com

# Cal.com
CAL_API_KEY=cal_live_xxxxxxxxxxxxxxxx
CAL_EVENT_TYPE_ID_EGYPT=5386569
CAL_EVENT_TYPE_ID_KSA=5386570
EMAIL_BOOKING_CONFIRMATIONS=false   # set true if you want our SMTP to send booking emails too

# Translations seed (one-shot — disable after first deploy)
ALLOW_TRANSLATION_SEED=true
```

### 3.5 Run migrations + seed

In hPanel → **Node.js → Open Terminal**:

```bash
cd domains/navara.com/backend
npx sequelize-cli db:migrate     # creates 8 tables + singleton rows
node src/scripts/seed.js         # loads fixtures from frontend mocks + locales
```

Expected output: 8 migrations run cleanly; seed log says `seed: complete`.

After successful seed, set `ALLOW_TRANSLATION_SEED=false` in env vars.

### 3.6 Start the app

Hostinger's Node.js manager auto-starts the app once the startup file is configured. If it's
not running:

```bash
cd domains/navara.com/backend
pm2 start server.js --name navara-api
pm2 save
```

### 3.7 Smoke check the backend

```bash
# Health — should return ok:true and configured integrations
curl https://api.navara.com/api/health

# Public surfaces — must all return JSON
curl https://api.navara.com/api/site-config | head -c 200
curl https://api.navara.com/api/faq         | head -c 200
curl https://api.navara.com/api/translations/en | head -c 200
curl https://api.navara.com/api/geo

# Admin login
curl -X POST https://api.navara.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"YOUR-REAL-PASSWORD"}'
# → { "token": "eyJ...", "expiresIn": "7d" }
```

If any return non-200, check `pm2 logs navara-api` (or hPanel → Node.js → Logs).

---

## 4. Frontend (Vite static build)

### 4.1 Build locally

```bash
cd frontend
echo "VITE_API_BASE_URL=https://api.navara.com" > .env.production
npm run build   # outputs to frontend/dist/
```

### 4.2 Deploy to Hostinger

1. hPanel → **File Manager** → navigate to `domains/navara.com/public_html`
2. Upload everything inside `frontend/dist/` (not the folder itself — its contents)
3. Add `.htaccess` at the root of `public_html` so React Router deep links work:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\.(js|css|woff2?|jpg|jpeg|png|webp|svg)$">
    Header set Cache-Control "max-age=31536000, immutable"
  </FilesMatch>
</IfModule>
```

### 4.3 Smoke check the frontend

Visit `https://navara.com`:
- Hero loads, navbar links work
- `/contact` form loads
- `/dashboard/login` opens — log in with admin credentials → land on Overview

---

## 5. Cal.com configuration

### 5.1 Per-market event types

1. Cal.com → **Event Types** → create two events:
   - `Discovery Call — Egypt`
   - `Discovery Call — KSA`
2. For each: open the event type → **Availability** tab → attach a schedule that uses
   **Sun–Thu** working hours (Egypt/KSA work week, not the default Mon–Fri)
3. **Limits** tab → set **Minimum Booking Notice** to 1–2 hours so today's slots show
4. Copy the numeric ID from the URL (`cal.com/event-types/<ID>`) and paste into:
   - `CAL_EVENT_TYPE_ID_EGYPT`
   - `CAL_EVENT_TYPE_ID_KSA`

### 5.2 API key

1. Cal.com → **Settings → Developer → API keys** → create a personal key
2. Paste into `CAL_API_KEY`

---

## 6. Constitutional checks (run before every prod deploy)

```bash
cd backend

# IV.a — no server secrets in client bundle
cd ../frontend && npm run build
cd ../backend && npm run check:secrets
# → "OK: no leaked secrets in frontend/dist/"

# IV.b — no raw SQL strings (should return nothing)
grep -rE "sequelize\.query\(\`" src/

# IV.c — every admin routes file uses requireAuth
# (auth.js + geo.js are public-only, which is correct)
grep -rL "requireAuth" src/routes/

# V — both translation rows present after seed
mysql -u $MYSQL_USER -p $MYSQL_DATABASE -e "SELECT lang FROM translations;"
# → must return both 'en' and 'ar'
```

---

## 7. Post-deploy validation walkthrough

See [`VERIFICATION.md`](./VERIFICATION.md) for the full dashboard ↔ public-site checklist.
Quick smoke (5 min):

1. Submit the contact form with a real email + a real Cal.com slot → check inbox for the
   booking invite
2. `/dashboard/leads` → see the lead you just submitted
3. `/dashboard/site-config` → change `eg.phone` → save → reload `/contact` → phone updated
4. `/dashboard/faq` → add a new item → reload `/` → FAQ accordion shows it

---

## 8. Troubleshooting

| Symptom | First check |
|---|---|
| `502 Bad Gateway` on any API call | Backend isn't running — `pm2 logs navara-api` |
| Frontend shows Egyptian phone everywhere | Either `req.ip` is wrong (verify `trust proxy` is set in `app.js`) or KSA fields in `site_config` are empty |
| Contact form 400 "Invalid submission" | Browser auto-filled the honeypot `nv_check_x` — verify the field has `autoComplete="new-password"` and obscure name |
| Contact form 429 | Lead rate limit (10/h per IP). Restart the backend or wait an hour |
| Cal.com booking returns "can't be booked" | Time picked isn't in `/v2/slots` response — verify schedule + minimum-notice settings on the event type |
| SMTP errors on lead submit | Lead is still saved (FR-010). Check `email_config` table or `SMTP_*` env vars |
| Translations dashboard saves don't reflect | Hard-refresh — i18next overwrites bundled resources from `/api/translations/:lang` on app start |
| Geo always returns Egypt | `app.set('trust proxy', 1)` not active OR Hostinger is fronted by Cloudflare (bump trust to 2) |
| 401 on every dashboard fetch | JWT expired (7-day default) — sign out and back in |
| `ENOSPC` writing files on upload | Cloudinary should be the destination, not local — verify `multer-storage-cloudinary` is the storage |

---

## 9. Routine ops

```bash
# Deploy a code change
git push origin main                        # or whichever branch Hostinger Git tracks
# Then on Hostinger terminal:
cd domains/navara.com/backend
npm ci --omit=dev --legacy-peer-deps
npx sequelize-cli db:migrate                # idempotent — only new migrations run
pm2 restart navara-api

# Reset admin password
node -e "console.log(require('bcrypt').hashSync('NEW-PASSWORD', 12))"
# Paste output into ADMIN_PASSWORD_HASH env var, restart

# Rotate JWT secret (invalidates all tokens — admin re-logs in)
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
# Paste into JWT_SECRET, restart

# Test SMTP without sending a real lead
curl -X POST https://api.navara.com/api/email-config/test \
  -H "Authorization: Bearer <token>"
```
