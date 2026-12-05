import { Compass, Cube, Wrench } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../contexts/AppContext';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const PRINCIPLE_ICONS = [Cube, Wrench, Compass];

export function About() {
  const { copy } = useApp();
  const reduce = useReducedMotion();

  return (
    <section
      id="chi-sono"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl border-t border-[var(--border)] px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={reduce ? false : { opacity: 0, transform: 'translateY(14px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="lg:col-span-5"
        >
          <div className="mb-6 h-0.5 w-10 rounded-full bg-[var(--accent-bright)]" aria-hidden="true" />
          <h2
            id="about-heading"
            className="max-w-[16ch] text-3xl font-medium tracking-[-0.03em] leading-[1.08] text-[var(--ink)] sm:text-4xl"
          >
            {copy.about.heading}
          </h2>
          <p className="mt-5 font-mono text-xs leading-relaxed text-[var(--ink-muted)]">
            {copy.about.meta}
          </p>
        </motion.div>

        <div className="lg:col-span-7">
          <div className="space-y-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
            {copy.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-[58ch]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {copy.about.principles.map((principle, index) => {
              const Icon = PRINCIPLE_ICONS[index] ?? Cube;
              return (
                <motion.div
                  key={principle.title}
                  initial={reduce ? false : { opacity: 0, transform: 'translateY(10px)' }}
                  whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.38, delay: index * 0.06, ease: EASE_OUT }}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="flex items-center gap-2.5 sm:col-span-5">
                    <Icon
                      size={17}
                      weight="regular"
                      className="shrink-0 text-[var(--accent-ink)]"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-medium text-[var(--ink)]">{principle.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:col-span-7">
                    {principle.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
