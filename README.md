# Richa Joshi — Portfolio

A modern, dark-themed, single-page portfolio built with **React + Vite + TypeScript + Tailwind CSS + Framer Motion**.

Live design highlights:

- Animated gradient hero with floating glow orbs and grid background
- Sticky glassmorphism navbar with mobile menu
- Stat cards, skill chips, glowing timeline for experience
- Animated project grid with featured card and hover effects
- Gradient contact card with mailto/tel/LinkedIn channels
- Fully responsive (mobile → desktop), accessible, and SEO-tagged

---

## 1. Local development

Prerequisites:

- **Node.js 18+** (recommend 20 LTS) — https://nodejs.org
- **npm** (ships with Node) or pnpm / yarn

```bash
# 1. install dependencies
npm install

# 2. start the dev server
npm run dev
# → opens http://localhost:5173

# 3. type-check + production build
npm run build

# 4. preview the production build locally
npm run preview
```

### Project structure

```
portfolio/
├── public/                  # static assets (favicon, resume PDF, OG images)
├── src/
│   ├── components/          # Navbar, Hero, About, Skills, Experience,
│   │                          Projects, Certifications, Contact, Footer
│   ├── data.ts              # ← single source of truth for content
│   ├── App.tsx              # composes all sections
│   ├── main.tsx             # React entry
│   └── index.css            # Tailwind layers + design tokens
├── index.html               # HTML shell + font preconnect + meta tags
├── tailwind.config.ts       # color palette, fonts, animations
├── vite.config.ts
├── tsconfig.json
└── vercel.json              # SPA rewrite for Vercel
```

### Editing content

Open [src/data.ts](src/data.ts) — that single file controls:

- `personal`     → name, title, tagline, email, phone, location, LinkedIn
- `stats`        → the 4 stat cards in the hero
- `skillGroups`  → tech-stack categories shown in the Skills section
- `experiences`  → timeline entries (role, company, period, highlight bullets)
- `projects`     → project card content (title, description, tags, accent color)
- `certifications` → cert list

Update text here and every section updates automatically.

### Adding your resume PDF

1. Save your CV as `public/Richa_Joshi_CV.pdf`.
2. Add a "Download CV" button anywhere (the URL is already wired in `personal.resumeUrl`).

---

## 2. Deploying to Vercel

You have **three ways** to deploy. Pick the one that fits your workflow.

### Option A — Deploy from GitHub (recommended, free)

This is the cleanest workflow: every `git push` automatically deploys a new version.

1. **Create a GitHub repo:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   # create an empty repo on github.com first, then:
   git remote add origin https://github.com/<your-username>/portfolio.git
   git branch -M main
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com) → sign up / log in (use the same GitHub account).
   - Click **Add New… → Project**.
   - Select **Import** next to your `portfolio` repo.

3. **Configure the project (auto-detected):**
   - **Framework Preset:** `Vite` ← Vercel detects this automatically
   - **Build Command:** `npm run build` (default)
   - **Output Directory:** `dist` (default for Vite)
   - **Install Command:** `npm install` (default)
   - No environment variables are needed.

4. **Click Deploy.** ~60 seconds later you'll get a live URL like `https://richa-joshi.vercel.app`.

5. **Push to deploy:** Every push to `main` → production deploy. Every push to any other branch / PR → automatic preview URL.

### Option B — Deploy via Vercel CLI

Faster if you don't want to use GitHub.

```bash
# 1. install Vercel CLI globally
npm i -g vercel

# 2. from inside the portfolio/ directory
vercel login        # browser auth
vercel              # first run → answers a few prompts, creates project
vercel --prod       # ship to production
```

Vercel will autodetect the Vite preset. The included [vercel.json](vercel.json) handles SPA routing.

### Option C — Drag-and-drop (no Git required)

1. Run `npm run build` locally → creates a `dist/` folder.
2. Go to [vercel.com/new](https://vercel.com/new) → drag the `dist/` folder onto the page.
3. Done. Note: you'll have to repeat this for every change — Option A is better long-term.

---

## 3. Custom domain (optional)

Once deployed:

1. In Vercel → your project → **Settings → Domains**.
2. Add a domain you own (e.g., `richajoshi.com`).
3. Vercel will show you DNS records to add at your registrar (GoDaddy, Namecheap, Cloudflare, etc.):
   - For an apex domain (`richajoshi.com`): add an `A` record → `76.76.21.21`.
   - For a subdomain (`www.richajoshi.com`): add a `CNAME` → `cname.vercel-dns.com`.
4. SSL is provisioned automatically. Propagation usually takes 5–30 minutes.

---

## 4. Performance / SEO checklist

The project ships with sensible defaults, but for a final polish:

- [ ] Replace placeholder GitHub URL in `src/data.ts` with your actual GitHub profile
- [ ] Add an `og-image.png` (1200×630) to `public/` and reference it in `index.html` with `<meta property="og:image">`
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev) on the deployed URL — expect 95+ scores out of the box
- [ ] (Optional) Add Vercel Analytics: in your project dashboard → **Analytics → Enable** (free tier is generous)
- [ ] (Optional) Add Vercel Speed Insights via `@vercel/speed-insights` for real-user web vitals

---

## 5. Common issues

| Problem | Fix |
|--------|-----|
| `npm install` fails on Windows with `EPERM` | Close VS Code's file watcher / antivirus, then retry. Or run PowerShell as Administrator. |
| Fonts look wrong on first load | They're loaded from Google Fonts via `<link>` in `index.html` — check your network. |
| Vercel build fails with `tsc` errors | Run `npm run build` locally first to catch errors. |
| Tailwind classes not applying | Check that the file is inside `src/` and ends in `.tsx` (matches `tailwind.config.ts` `content` glob). |
| 404 when refreshing a sub-route | The included `vercel.json` already handles SPA rewrites. |

---

## 6. License

Personal portfolio — content is © Richa Joshi. The code structure is yours to reuse.
