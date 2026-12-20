# Mohammad Rehan — Personal Portfolio

A responsive, accessible personal portfolio built with **React**, **TypeScript**, and **Vite**, configured for free static hosting on **GitHub Pages** with no backend, database, paid service, or external API dependency.

## Local Development

### Prerequisites
- Node.js 20+ (tested on Node 24)
- npm 10+

### Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173/mohammad-rehan-portfolio/`).

### Type-check and build for production
```bash
npm run typecheck
npm run build
npm run preview
```

## Placeholders to Replace Before Publishing

### 1. GitHub repository name (Vite base path)
Open **`site.config.ts`** and change **one value** — `repoName`:

```ts
export const SITE_CONFIG = {
  repoName: 'mohammad-rehan-portfolio', // Change to match your GitHub repo name
  // Use '' if deploying to a root user site: https://Zoroluf.github.io/
  ...
};
```

`vite.config.ts` reads `SITE_CONFIG.repoName` automatically and sets Vite's `base` path so assets, the favicon, and the CV PDF resolve correctly on GitHub Pages.

### 2. Project repository URLs
Open **`src/data/projects.ts`** and replace each placeholder string with your real GitHub repository URL:

| Project | Placeholder to replace |
| --- | --- |
| Tiny ImageNet Image Classification | `REPLACE_WITH_TINY_IMAGENET_REPOSITORY_URL` |
| AQUIFER AI — Groundwater Analytics | `REPLACE_WITH_AQUIFER_AI_REPOSITORY_URL` |
| AI-Powered Customer Support & Solution Guidance Agent | `REPLACE_WITH_CUSTOMER_SUPPORT_REPOSITORY_URL` |
| Student Feedback & Restaurant Analytics Dashboards | `REPLACE_WITH_ANALYTICS_DASHBOARDS_REPOSITORY_URL` |

While a value still starts with `REPLACE_WITH_`, the site intentionally avoids creating a broken link and renders a clear **“Add repository URL”** label. Once replaced with a real `https://github.com/...` URL, it automatically becomes a working external link.

### 3. CV PDF
A valid placeholder PDF is currently located at:

```text
public/Mohammad-Rehan-CV-Placeholder.pdf
```

To add your real CV:
1. Replace `public/Mohammad-Rehan-CV-Placeholder.pdf` with your actual PDF, **or**
2. Place your PDF in `public/` (e.g., `public/Mohammad-Rehan-CV.pdf`) and update `cvFilename` in `site.config.ts`.

### 4. Favicon & social preview image (optional)
- Favicon placeholder: `public/favicon.svg`
- Social sharing preview placeholder: `public/og-placeholder.svg` (for best compatibility with LinkedIn/X scrapers, you can later export a 1200×630 PNG and set an absolute `https://...` URL on `og:image` and `twitter:image` in `index.html`).

### 5. Public contact details
- Phone number is intentionally omitted for privacy.
- Email (`rehan97395677@gmail.com`), GitHub (`https://github.com/Zoroluf`), and LinkedIn (`https://linkedin.com/in/mohammad-rehan-h-35220a270`) are configured in `site.config.ts`.

## Publishing to GitHub Pages

1. **Create a GitHub repository** (for example, `mohammad-rehan-portfolio`).
2. **Confirm `repoName` in `site.config.ts`** matches the repository name exactly (case-sensitive).
3. **Update `site.config.ts` and `src/data/projects.ts`** with your final URLs and replace the CV PDF in `public/`.
4. **Push your code to the `main` branch**:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/Zoroluf/<your-repo-name>.git
   git push -u origin main
   ```
5. **Enable GitHub Pages via GitHub Actions**:
   - Open your repository on GitHub.
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
6. **Deploy**:
   - The included workflow at `.github/workflows/deploy.yml` runs automatically on every push to `main` (and can also be triggered manually via **Actions → Deploy to GitHub Pages → Run workflow**).
   - Once complete, your site will be live at `https://Zoroluf.github.io/<your-repo-name>/`.

> **Note:** GitHub Actions runs `npm ci`, so remember to commit `package-lock.json` after running `npm install` locally.

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── public/
│   ├── .nojekyll
│   ├── favicon.svg                # Placeholder favicon
│   ├── og-placeholder.svg         # Placeholder Open Graph preview image
│   └── Mohammad-Rehan-CV-Placeholder.pdf
├── site.config.ts                 # Single source of truth for repoName, CV filename & links
├── vite.config.ts                 # Reads base path from site.config.ts
├── index.html                     # Metadata, favicon, social tags
└── src/
    ├── components/                # Navbar, Hero, About, Projects, ProjectVisuals, Experience, Skills, Education, Contact, Footer
    ├── data/                      # Central project & profile data (URL placeholders in projects.ts)
    ├── hooks/                     # Scroll-reveal hook respecting prefers-reduced-motion
    ├── styles/                    # Design tokens, global styles, section styles & micro-interactions
    ├── App.tsx
    └── main.tsx
```
