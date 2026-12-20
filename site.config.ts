/**
 * Central deployment and site configuration.
 * Change `repoName` here in ONE place when deploying to GitHub Pages.
 */
export const SITE_CONFIG = {
  /**
   * GitHub repository name used to compute the Vite `base` path.
   *
   * Examples:
   * - Deploying to https://Zoroluf.github.io/mohammad-rehan-portfolio/
   *   -> set `repoName: 'mohammad-rehan-portfolio'`
   * - Deploying to https://Zoroluf.github.io/portfolio/
   *   -> set `repoName: 'portfolio'`
   * - Deploying to a user root site (https://Zoroluf.github.io/) or custom domain
   *   -> set `repoName: ''`
   */
  repoName: 'Mohammad-Rehan-portfolio',

  /** Full deployed site URL used for metadata references. */
  siteUrl: 'https://zoroluf.github.io/Mohammad-Rehan-portfolio/',

  /** Name shown across navigation, metadata, and footer. */
  fullName: 'Mohammad Rehan',

  /**
   * Local CV filename stored in `public/`.
   */
  cvFilename: 'Mohammad-Rehan-CV.pdf',

  /** Contact and profile links */
  email: 'rehan97395677@gmail.com',
  githubUrl: 'https://github.com/Zoroluf',
  linkedinUrl: 'https://linkedin.com/in/mohammad-rehan-h-35220a270',
  location: 'Dubai, UAE',
} as const;

export function getBasePath(repoName: string = SITE_CONFIG.repoName): string {
  const cleaned = repoName.trim().replace(/^\/+|\/+$/g, '');
  return cleaned ? `/${cleaned}/` : '/';
}
