import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../site.config';

const LINKS = [
  { id: 'platform', label: 'Platform' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const cvHref = `${import.meta.env.BASE_URL}${SITE_CONFIG.cvFilename}`;

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 140) setActiveId('');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (els.length === 0 || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 140) {
          setActiveId('');
          return;
        }
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis[0]?.target.id) setActiveId(vis[0].target.id);
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: [0.05, 0.25, 0.5] },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="shell nav-grid">
          <a href="#top" className="brand-lockup" aria-label="Mohammad Rehan — back to top">
            <span className="brand-box">rehan</span>
            <span className="brand-sub">AI/ML · Cloud</span>
          </a>

          <nav className="nav-right-group" aria-label="Primary navigation">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link${activeId === link.id ? ' is-active' : ''}`}
                aria-current={activeId === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
            <a
              href={cvHref}
              download={SITE_CONFIG.cvFilename}
              className="nav-cta-btn"
              aria-label="Download Mohammad Rehan's CV (PDF)"
            >
              <Download size={12} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <nav
        id="mobile-navigation"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`mobile-nav-link${activeId === link.id ? ' is-active' : ''}`}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <span>{link.label}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ))}
        <div style={{ marginTop: '1.5rem' }}>
          <a
            href={cvHref}
            download={SITE_CONFIG.cvFilename}
            className="nav-cta-btn"
            style={{ width: '100%', justifyContent: 'center', height: '46px' }}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <Download size={14} aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      </nav>
    </>
  );
}
