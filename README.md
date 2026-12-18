# Mohammad Muntasir Haque — Portfolio

Academic and software engineering portfolio built with a stateless **Django REST Framework** API (`/backend`) and a **React + TypeScript + Vite + Tailwind CSS** frontend (`/frontend`), configured for single-project deployment on Vercel using **Vercel Services** (`/vercel.json`).

## Repository Structure

```text
.
├── backend/                  # Stateless Django + DRF JSON API (no database)
│   ├── config/               # Django project settings, URLs, WSGI entrypoint
│   ├── portfolio/            # content.py, DRF serializers, views, middleware, tests
│   ├── manage.py
│   ├── requirements.txt      # Exact pinned Python packages
│   └── .python-version       # Pins Python 3.12 on Vercel
├── frontend/                 # React + TypeScript + Vite + Tailwind CSS SPA
│   ├── public/               # favicon.svg, og-image.png, 404.html (and optional photo)
│   ├── scripts/              # check-phones.mjs build-output safety check
│   ├── src/                  # Components, hooks, types, and styles
│   ├── .nvmrc                # Pins Node 22
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts        # Dev /api proxy + build-time SEO/sitemap/robots plugin
├── vercel.json               # Vercel Services configuration & top-level rewrites
├── .env.example              # Optional environment variables (none required)
└── .gitignore
```

---

## 1. Run Locally

You will run two terminals: one for the Django API (`127.0.0.1:8000`) and one for the Vite frontend (`localhost:5173`). Vite automatically proxies `/api/*` requests to Django.

### Windows (PowerShell)

**Terminal 1 — Backend:**

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:DJANGO_DEBUG = "1"
python manage.py runserver
```

**Terminal 2 — Frontend:**

```powershell
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### macOS / Linux

**Terminal 1 — Backend:**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
DJANGO_DEBUG=1 python manage.py runserver
```

**Terminal 2 — Frontend:**

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### Running Tests and Checks

**Backend:**

```bash
cd backend
python manage.py test
python manage.py check
python manage.py check --deploy
```

Note on `python manage.py check --deploy`: Three warnings are intentionally left when running locally without TLS termination:
- `security.W003` (`CsrfViewMiddleware`): Omitted intentionally because the API is stateless with no sessions, cookies, or authentication.
- `security.W004` (`SECURE_HSTS_SECONDS`): Left unset in Django so local `DEBUG=False` HTTP testing is unaffected; HTTPS and security headers are handled at the Vercel edge.
- `security.W008` (`SECURE_SSL_REDIRECT`): Left `False` because Vercel redirects HTTP to HTTPS at the edge before traffic reaches Django.

**Frontend:**

```bash
cd frontend
npm run lint
npm run typecheck
npm run build
npm run check:phones
```

---

## 2. Edit Content & Add a Profile Photo

### Editing Text, Projects, and Links

All portfolio data lives in a single file:

- `backend/portfolio/content.py`

Open `backend/portfolio/content.py` and edit the Python dictionaries and lists (`CONTENT`).

- Leave any missing optional link (such as a GitHub repo URL) as `None`. The frontend automatically hides links whose value is `None`.
- Keep `# TODO:` comments only as Python `#` comments — never put `"TODO"` inside string values.
- Phone numbers are stored in `PHONE_NUMBERS` at the top of `backend/portfolio/content.py` and are served **only** via `POST /api/contact/phone/`. Never move them into `CONTENT`.
- After editing `content.py`, run `python manage.py test` in `backend/` to verify the DRF serializers validate every field cleanly.

### Adding a Profile Photo

1. Place your photo (for example, `profile.jpg` or `profile.webp`) inside `frontend/public/`.
2. Open `backend/portfolio/content.py` and set:
   ```python
   "photo_url": "/profile.jpg",
   ```
3. Run `python manage.py test` in `backend/` and reload the app. Until `photo_url` is set, the site displays the **MH** monogram.

---

## 3. Deploy to Vercel (Step by Step)

No environment variables, secrets, or databases are required.

### Step 1: Create a GitHub Repository and Push

From the repository root folder:

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### Step 2: Import Into Vercel

1. Sign up or log in at [vercel.com](https://vercel.com) using your GitHub account.
2. Click **Add New > Project**.
3. Import your GitHub repository.

### Step 3: Project Settings for Vercel Services

According to Vercel's current **Services** documentation, multi-service deployments are driven by the root `vercel.json` (`services` + top-level `rewrites`):

1. Leave **Root Directory** at the repository root (`.`).
2. Leave **Framework Preset** as **Other** (the default when using root `vercel.json` with `services`), and leave **Build Command**, **Output Directory**, and **Install Command** overrides blank so Vercel uses each service's configuration (`frontend/` with `"framework": "vite"` and `backend/` with `"framework": "django"`).
3. Do not add any environment variables.
4. Click **Deploy**.

### Step 4: Verify the Live Deployment

Open the generated `https://<your-project>.vercel.app` URL and run all checks in **Section 4 (Post-Deploy Checks)** below.

### Step 5 (Optional): Attach a Custom Domain

1. In the Vercel dashboard, go to **Settings > Domains** and add your custom domain.
2. Go to **Settings > Environment Variables**, add `SITE_URL` set to `https://yourdomain.com` for the **Production** environment only, and redeploy so canonical tags, OpenGraph URLs, `sitemap.xml`, and `robots.txt` use your custom domain.

### Branch & Preview Behavior

- Every push to `main` automatically rebuilds and redeploys **Production**.
- Every other branch or pull request gets an isolated **Preview** URL. When `VERCEL_ENV` is not `production`, the frontend build automatically sets `<meta name="robots" content="noindex">` and `robots.txt` disallows all crawling so search engines ignore preview URLs.

### Alternative: Deploy with the Vercel CLI

From the repository root folder:

```bash
npx vercel
```

Follow the prompts, then deploy to production with:

```bash
npx vercel --prod
```

### Plan B: Two Separate Vercel Projects (If Services Is Unavailable)

If Vercel Services is unavailable on your account or encounters an issue, deploy the same GitHub repository as two separate Vercel projects:

1. **Backend Project:**
   - Click **Add New > Project** and import the repo.
   - Set **Root Directory** to `backend`.
   - Leave **Framework Preset** as **Django** (auto-detected via `backend/manage.py`).
   - Deploy and note the backend URL (for example, `https://portfolio-api-xyz.vercel.app`).
2. **Frontend Project:**
   - Create a temporary `frontend/vercel.json` with security headers and an external rewrite forwarding `/api/(.*)` to your backend project URL:
     ```json
     {
       "rewrites": [
         {
           "source": "/api/(.*)",
           "destination": "https://portfolio-api-xyz.vercel.app/api/$1"
         }
       ],
       "headers": [
         {
           "source": "/(.*)",
           "headers": [
             { "key": "X-Content-Type-Options", "value": "nosniff" },
             { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
             { "key": "X-Frame-Options", "value": "DENY" },
             { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
           ]
         }
       ]
     }
     ```
   - Push the change, then click **Add New > Project**, import the same repo, set **Root Directory** to `frontend`, keep **Framework Preset** as **Vite**, and deploy.
   - If you use a custom domain on the backend, add its hostname to `DJANGO_ALLOWED_HOSTS` in the backend project's environment variables. (Any `*.vercel.app` domain is already allowed by `.vercel.app` in `ALLOWED_HOSTS`.)

---

## 4. Post-Deploy Checks

Run through every check on your deployed URL:

- [ ] Open `https://<your-domain>/api/health/` — confirms `{"status":"ok"}`.
- [ ] Open `https://<your-domain>/api/content/` — confirms JSON loads and contains **no** phone numbers and **no** `"TODO"` strings.
- [ ] Test the site on a mobile phone (navigation menu, filter tabs, readable text, no horizontal scroll).
- [ ] Toggle **Light** and **Dark** mode and reload to verify theme persistence without flash.
- [ ] Click the **Live site** button on **Ruffy World** to confirm it opens `https://ruffy-world.vercel.app/`.
- [ ] Test the **Email** (`mailto:`) link and **Copy email** button.
- [ ] Click **Reveal phone** and confirm both numbers appear as `tel:` links.
- [ ] Right-click **View Page Source** on the homepage and inspect `/api/content/` to confirm phone numbers do not appear in either.
- [ ] Visit a nonexistent URL (for example, `/missing-page`) to confirm the custom `404.html` page renders and links home.
- [ ] Run **Lighthouse** (Desktop & Mobile) in Chrome DevTools and confirm 90+ across Performance, Accessibility, Best Practices, and SEO.
- [ ] Paste the deployed URL into **WhatsApp** and **LinkedIn** post/message composers to confirm the title, description, and `og-image.png` preview card appear cleanly.

---

## 5. Troubleshooting

| Issue | Cause | Fix |
| :--- | :--- | :--- |
| **Django not detected on Vercel** | `manage.py` is not in the backend service root (`backend/`). | Ensure `backend/manage.py` exists and `vercel.json` sets `"root": "backend/"` for the backend service. |
| **`/api/*` returns 404** | Top-level rewrite missing or URL prefix mismatch. | Verify `vercel.json` routes `"/api/(.*)"` to `{"service": "backend"}` *before* `"/(.*)"`, and that `backend/config/urls.py` mounts `api/` (Vercel Services preserves the `/api/` path). |
| **`DisallowedHost` (400 Bad Request)** | Custom domain is not listed in Django `ALLOWED_HOSTS`. | Set `SITE_URL` to your custom domain (or add the hostname to `DJANGO_ALLOWED_HOSTS`) in Vercel Environment Variables and redeploy. |
| **Wrong Python or Node version** | Build environment defaults to a different runtime. | Verify `backend/.python-version` contains `3.12`, `frontend/.nvmrc` contains `22`, and `frontend/package.json` specifies `"engines": { "node": "22.x" }`. |
| **Case-sensitive file import errors** | Windows filenames are case-insensitive, while Linux (Vercel) is case-sensitive. | Match exact casing in all `import` paths, `content.py` `photo_url`, and `public/` filenames. |
| **Missing `package-lock.json` or install errors** | Lockfile not committed or modified locally without reinstalling. | Run `npm install` in `frontend/` and commit `frontend/package-lock.json`. |
| **Slow first request (~1–3s) after inactivity** | Serverless cold start on Vercel's Python runtime when the function spins up from idle. | Expected behavior on serverless Hobby plans; `GET /api/content/` sets `s-maxage=3600, stale-while-revalidate=86400` so CDN edge caching serves most subsequent visits immediately. |
