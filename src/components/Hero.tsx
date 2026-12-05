import { ArrowDown, ArrowUpRight, GithubLogo } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import { GITHUB_URL } from '../data/copy';
import { Magnetic } from './Magnetic';
import { PortraitFrame } from './PortraitFrame';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function Hero() {
  const { copy } = useApp();
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 md:pt-20 md:pb-24"
    >
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(540px circle at 82% 18%, var(--aura), transparent 70%)',
        }}
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px]"
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <h1
            id="hero-heading"
            className="text-4xl font-medium tracking-[-0.04em] leading-[1.06] text-[var(--ink)] sm:text-5xl lg:text-[3.75rem]"
          >
            {copy.hero.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={reduce ? false : { opacity: 0, transform: 'translateY(105%)' }}
                  animate={{ opacity: 1, transform: 'translateY(0%)' }}
                  transition={{
                    duration: 0.56,
                    delay: index * 0.08,
                    ease: EASE_OUT,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, transform: 'translateY(12px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.48, delay: 0.16, ease: EASE_OUT }}
            className="mt-6 max-w-[50ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
          >
            {copy.hero.subtext}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, transform: 'translateY(12px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.48, delay: 0.24, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#progetti"
                className="pill-sweep tactile-press inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[var(--bg)]"
              >
                <span aria-hidden="true" className="pill-sweep-fill" />
                <span className="relative z-10">{copy.hero.primaryCta}</span>
                <ArrowDown size={15} weight="bold" className="relative z-10" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic strength={0.16}>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent-border)] hover:bg-[var(--surface-hover)]"
              >
                <GithubLogo size={16} weight="regular" aria-hidden="true" />
                <span>{copy.hero.secondaryCta}</span>
                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="mx-auto w-full max-w-[300px] sm:max-w-[320px] lg:col-span-4 lg:max-w-none">
          <PortraitFrame />
        </div>
      </div>
    </section>
  );
}
