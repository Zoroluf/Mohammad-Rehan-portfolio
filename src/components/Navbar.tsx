import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../site.config';
import { NAV_LINKS } from '../data/profile';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  const cvHref = `${import.meta.env.BASE_URL}${SITE_CONFIG.cvFilename}`;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -54% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="Mohammad Rehan — back to top">
            <span className="brand-mark" aria-hidden="true">
              MR
            </span>
            <span>{SITE_CONFIG.fullName}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link${activeId === link.id ? ' is-active' : ''}`}
                aria-current={activeId === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={cvHref}
              download={SITE_CONFIG.cvFilename}
              className="btn btn-cv"
              aria-label="Download CV (placeholder PDF — replace with your actual CV)"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <nav
        id="mobile-navigation"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`mobile-nav-link${activeId === link.id ? ' is-active' : ''}`}
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleLinkClick}
          >
            <span>{link.label}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ))}

        <div className="mobile-drawer-footer">
          <a
            href={cvHref}
            download={SITE_CONFIG.cvFilename}
            className="btn btn-cv"
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleLinkClick}
          >
            <Download size={16} aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      </nav>
    </>
  );
}
