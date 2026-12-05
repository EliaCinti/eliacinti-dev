import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from '@phosphor-icons/react';
import { useApp } from '../contexts/AppContext';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/copy';
import { Magnetic } from './Magnetic';

export function ContactFooter() {
  const { copy } = useApp();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <footer
      id="contatti"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(600px circle at 85% 20%, var(--aura), transparent 70%)',
        }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <img
                src="/photo.jpg"
                alt="Elia Cinti"
                width={48}
                height={48}
                loading="lazy"
                className="h-11 w-11 rounded-full border border-[var(--border-strong)] object-cover object-[50%_22%]"
              />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                {copy.contact.eyebrow}
              </p>
            </div>
            <h2
              id="contact-heading"
              className="mt-4 max-w-[16ch] text-3xl font-medium tracking-[-0.035em] leading-[1.06] text-[var(--ink)] sm:text-5xl"
            >
              {copy.contact.heading}
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              {copy.contact.subtext}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Magnetic>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="pill-sweep tactile-press inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[var(--bg)]"
              >
                <span aria-hidden="true" className="pill-sweep-fill" />
                <EnvelopeSimple size={16} weight="regular" className="relative z-10" aria-hidden="true" />
                <span className="relative z-10">{copy.contact.primaryCta}</span>
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="tactile-press inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-3.5 font-mono text-xs font-medium text-[var(--ink)] hover:border-[var(--accent-border)] hover:bg-[var(--surface-hover)]"
            >
              {copied ? (
                <Check
                  size={14}
                  weight="bold"
                  className="text-[var(--accent-ink)]"
                  aria-hidden="true"
                />
              ) : (
                <Copy size={14} weight="regular" aria-hidden="true" />
              )}
              <span>{copied ? copy.contact.copiedEmail : CONTACT_EMAIL}</span>
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-6 text-sm text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {copy.footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
            >
              <GithubLogo size={16} weight="regular" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
            >
              <LinkedinLogo size={16} weight="regular" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>

            <a
              href="#top"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
            >
              <span>{copy.footer.backToTop}</span>
              <ArrowUp size={14} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
