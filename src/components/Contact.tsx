import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../../site.config';
import { useReveal } from '../hooks/useReveal';
import { GitHubMark, LinkedInMark } from './Icons';

export function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const email = SITE_CONFIG.email;
    let success = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand('copy');
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (success) {
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="contact"
      className="section section-divider"
      aria-labelledby="contact-heading"
    >
      <div
        ref={ref}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="contact-shell">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 id="contact-heading" className="section-title">
              Let’s talk about AI, data, or cloud opportunities.
            </h2>
            <p className="section-lead" style={{ marginBottom: '1.75rem' }}>
              Based in {SITE_CONFIG.location} and open to connecting with recruiters,
              engineering teams, and collaborators.
            </p>

            <div className="contact-email-box">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="contact-email-link"
                aria-label={`Send an email to ${SITE_CONFIG.email}`}
              >
                {SITE_CONFIG.email}
              </a>

              <button
                type="button"
                className={`copy-btn${copied ? ' is-copied' : ''}`}
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email address copied to clipboard' : 'Copy email address'}
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <span className="sr-only" role="status" aria-live="polite">
              {copied ? `${SITE_CONFIG.email} copied to clipboard.` : ''}
            </span>
          </div>

          <div className="contact-links" aria-label="Direct contact links">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="contact-row-link"
            >
              <div>
                <div className="contact-row-title">
                  <Mail size={16} aria-hidden="true" />
                  <span>Email</span>
                </div>
                <div className="contact-row-sub">Direct inbox</div>
              </div>
              <ArrowUpRight size={18} className="contact-row-arrow" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row-link"
              aria-label="Connect with Mohammad Rehan on LinkedIn (opens in new tab)"
            >
              <div>
                <div className="contact-row-title">
                  <LinkedInMark />
                  <span>LinkedIn</span>
                </div>
                <div className="contact-row-sub">linkedin.com/in/mohammad-rehan-h-35220a270</div>
              </div>
              <ArrowUpRight size={18} className="contact-row-arrow" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row-link"
              aria-label="Visit Mohammad Rehan on GitHub (opens in new tab)"
            >
              <div>
                <div className="contact-row-title">
                  <GitHubMark />
                  <span>GitHub</span>
                </div>
                <div className="contact-row-sub">github.com/Zoroluf</div>
              </div>
              <ArrowUpRight size={18} className="contact-row-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
