import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../../site.config';
import { GitHubMark, LinkedInMark } from './Icons';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const cvHref = `${import.meta.env.BASE_URL}${SITE_CONFIG.cvFilename}`;

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = SITE_CONFIG.email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }

    if (ok) {
      setCopied(true);
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <footer id="contact" className="contact-band" aria-labelledby="contact-heading">
      <div className="shell">
        <div className="contact-top">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <span className="sq-dot" aria-hidden="true" />
            <span className="mono-label">Contact</span>
          </div>

          <h2 id="contact-heading" className="display-wide contact-title">
            Start your next conversation
          </h2>

          <p className="contact-sub">
            Based in {SITE_CONFIG.location}. Open to AI/ML, data engineering, and
            AWS cloud roles, internships, and collaborations.
          </p>

          <div className="contact-cta-row">
            <button
              type="button"
              className={`btn-orange${copied ? ' is-copied' : ''}`}
              onClick={handleCopy}
              aria-label={copied ? 'Email address copied to clipboard' : 'Copy email address'}
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? 'Email copied' : 'Copy email'}</span>
            </button>

            <a href={`mailto:${SITE_CONFIG.email}`} className="btn-charcoal">
              <Mail size={14} aria-hidden="true" />
              <span>{SITE_CONFIG.email}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <span className="sr-only" role="status" aria-live="polite">
            {copied ? `${SITE_CONFIG.email} copied to clipboard.` : ''}
          </span>
        </div>

        {/* Straight-on hardware switch plugged into animated INCOMING / OUTGOING orange circuit traces (Frame 11) */}
        <div className="contact-circuit-wrap" aria-hidden="true">
          <svg
            viewBox="0 0 1200 200"
            fill="none"
            style={{ width: '100%', height: 'auto', maxHeight: '210px' }}
          >
            {/* Left schematic grid + INCOMING traces */}
            <g stroke="#B8B8C0" strokeWidth="1">
              <path d="M0 78 H480 M0 112 H480 M0 146 H480" />
            </g>
            <path d="M0 78 H210 L236 104 H510" stroke="#1C1C1E" strokeWidth="1.5" />
            <path d="M40 146 H260 L290 118 H510" stroke="#FF5500" strokeWidth="2.4" className="circuit-trace-flow" />
            <rect x="206" y="74" width="8" height="8" fill="#1C1C1E" />
            <rect x="286" y="114" width="8" height="8" fill="#FF5500" />
            <text x="28" y="66" fill="#595960" fontSize="10" fontFamily="ui-monospace, monospace" letterSpacing="1.5">
              INCOMING // INQUIRIES
            </text>

            {/* Right schematic grid + OUTGOING traces */}
            <g stroke="#B8B8C0" strokeWidth="1">
              <path d="M720 78 H1200 M720 112 H1200 M720 146 H1200" />
            </g>
            <path d="M690 104 H940 L968 78 H1200" stroke="#1C1C1E" strokeWidth="1.5" />
            <path d="M690 118 H900 L928 146 H1160" stroke="#FF5500" strokeWidth="2.4" className="circuit-trace-flow" />
            <rect x="936" y="100" width="8" height="8" fill="#1C1C1E" />
            <rect x="896" y="114" width="8" height="8" fill="#FF5500" />
            <text x="1172" y="66" textAnchor="end" fill="#595960" fontSize="10" fontFamily="ui-monospace, monospace" letterSpacing="1.5">
              OUTGOING // SOLUTIONS
            </text>

            {/* Center Straight-On Hardware Switch Elevation */}
            <g transform="translate(510, 44)">
              <rect width="180" height="156" rx="18" fill="#DFDDD7" stroke="#A8A49B" strokeWidth="1.5" />
              <rect x="18" y="18" width="144" height="114" rx="10" fill="#FF5500" />
              <text x="90" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace" letterSpacing="2">
                CONNECT
              </text>
              <rect x="44" y="48" width="92" height="68" rx="6" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
              <circle cx="90" cy="82" r="20" fill="#D4D4D8" stroke="#52525B" strokeWidth="1.5" />
              <rect x="83" y="62" width="14" height="36" rx="4" fill="#F4F4F6" stroke="#52525B" strokeWidth="1.2" />
              <circle cx="90" cy="60" r="6" fill="#FFFFFF" stroke="#52525B" strokeWidth="1.2" />
              {/* Side plugs */}
              <rect x="-10" y="66" width="12" height="16" fill="#262629" />
              <rect x="178" y="66" width="12" height="16" fill="#262629" />
            </g>
          </svg>
        </div>

        <div className="footer-bar">
          <span>© {new Date().getFullYear()} {SITE_CONFIG.fullName}</span>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem' }}>
            <a href={cvHref} download={SITE_CONFIG.cvFilename}>
              <Download size={12} aria-hidden="true" />
              <span>Download CV</span>
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in new tab)"
            >
              <GitHubMark width={13} height={13} />
              <span>GitHub</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in new tab)"
            >
              <LinkedInMark width={13} height={13} />
              <span>LinkedIn</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
