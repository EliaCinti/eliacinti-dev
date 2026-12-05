import { useState } from 'react';
import { List, Moon, Sun, X } from '@phosphor-icons/react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import type { Language } from '../data/projects';

export function Header() {
  const { lang, setLang, theme, toggleTheme, copy } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduce = useReducedMotion();

  const navItems = [
    { href: '#progetti', label: copy.nav.projects },
    { href: '#chi-sono', label: copy.nav.about },
    { href: '#contatti', label: copy.nav.contact },
  ];

  const languages: Language[] = ['it', 'en'];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="tactile-press shrink-0 text-[15px] font-medium tracking-tight text-[var(--ink)]"
        >
          Elia Cinti
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link whitespace-nowrap text-sm font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={copy.nav.switchLangLabel}
            className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5"
          >
            {languages.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={active}
                  className={`relative rounded-full px-2.5 py-1 font-mono text-[11px] font-medium uppercase transition-colors duration-150 ${
                    active
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[var(--surface)] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? copy.nav.switchThemeToLight : copy.nav.switchThemeToDark
            }
            className="tactile-press inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            {theme === 'dark' ? (
              <Sun size={17} weight="regular" aria-hidden="true" />
            ) : (
              <Moon size={17} weight="regular" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Menu"
            className="tactile-press inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] md:hidden"
          >
            {mobileOpen ? (
              <X size={17} weight="regular" aria-hidden="true" />
            ) : (
              <List size={17} weight="regular" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
