import { SITE_CONFIG } from '../../site.config';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          © {year} {SITE_CONFIG.fullName}. Built with React, TypeScript, and Vite.
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#top">Back to top</a>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in new tab)"
          >
            GitHub
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in new tab)"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
