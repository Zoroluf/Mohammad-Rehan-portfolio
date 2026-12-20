# Mohammad Rehan — Personal Portfolio

**Live Website:** [https://zoroluf.github.io/Mohammad-Rehan-portfolio/](https://zoroluf.github.io/Mohammad-Rehan-portfolio/)

A responsive, accessible engineering portfolio built with **React**, **TypeScript**, and **Vite**, configured for free static hosting on **GitHub Pages** with no backend, database, paid service, or external API dependency.

## Local Development

```bash
npm install
npm run dev
```

### Type-check and production build
```bash
npm run typecheck
npm run build
npm run preview
```

## Configuration

### 1. GitHub repository name (Vite base path)
Open **`site.config.ts`** and set `repoName` in one place:

```ts
export const SITE_CONFIG = {
  repoName: 'mohammad-rehan-portfolio',
  // Set to '' if deploying to a user root site: https://Zoroluf.github.io/
  ...
};
```

`vite.config.ts` reads `SITE_CONFIG.repoName` automatically so all assets, favicon, and the CV PDF resolve cleanly on GitHub Pages.

### 2. Project Order & Verified Repository URLs
All 8 projects live in **`src/data/projects.ts`** in exhibition order:

| # | Project | Repository Link Status |
| --- | --- | --- |
| 01 | AQUIFER AI — Groundwater Analytics *(Flagship)* | [github.com/Zoroluf/aquifer-ai-premium](https://github.com/Zoroluf/aquifer-ai-premium) |
| 02 | Tiny ImageNet Image Classification | Coursework repository not published publicly |
| 03 | GreenVenture — Voice AI Business & Sustainability Adviser | [github.com/Zoroluf/The_last_4_agents_Ai_agentcontest_final](https://github.com/Zoroluf/The_last_4_agents_Ai_agentcontest_final) |
| 04 | AI-Powered Customer Support & Solution Guidance Agent (RAG) | Source repository not published publicly |
| 05 | Student Feedback & Restaurant Analytics Dashboards | Internship deliverable — source not published publicly |
| 06 | Restaurant Management System | Remote repository currently empty — source not published |
| 07 | Motorcycle Parts and Services Shop Management System | Internship source code not published publicly |
| 08 | Rash Driving Detection & Steering Control | Undergraduate project documentation not published online |

### 3. CV PDF
Your CV PDF is installed at **`public/Mohammad-Rehan-CV.pdf`**. Replace that file (or update `cvFilename` in `site.config.ts`) to publish a newer revision.

> **Privacy note:** Your phone number is not displayed anywhere in the website HTML. However, the PDF file itself contains the phone number printed in its page 1 header — swap in a redacted copy if you prefer downloads not to include it.

### 4. Favicon & Social Preview
- Favicon: `public/favicon.svg`
- Social sharing preview: `public/og-preview.svg`

## Publishing to GitHub Pages

1. Ensure `repoName` in `site.config.ts` matches your GitHub repository name (case-sensitive).
2. Commit and push to `main` (including `package-lock.json`).
3. On GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys automatically on every push to `main`.

## Project Structure

```text
├── .github/workflows/deploy.yml
├── public/
│   ├── .nojekyll
│   ├── favicon.svg
│   ├── og-preview.svg
│   └── Mohammad-Rehan-CV.pdf
├── site.config.ts
├── vite.config.ts
├── index.html
└── src/
    ├── components/   # Navbar, Hero, StatementBand, Workbench, Projects, FeaturedVisuals, ExperienceSection, Contact, Icons
    ├── data/         # projects.ts (ordered 01–08), profile.ts
    ├── hooks/        # useReveal.ts (prefers-reduced-motion safe)
    ├── styles/       # tokens.css, global.css, sections.css
    ├── App.tsx
    └── main.tsx
```
