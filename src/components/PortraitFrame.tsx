import { useRef, useState } from 'react';
import { Camera } from '@phosphor-icons/react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useApp } from '../contexts/AppContext';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function PortraitFrame() {
  const { copy } = useApp();
  const [missing, setMissing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <motion.div
      ref={containerRef}
      initial={reduce ? false : { opacity: 0, transform: 'scale(0.96)' }}
      animate={{ opacity: 1, transform: 'scale(1)' }}
      transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
      className="relative"
    >
      <div
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle at 65% 35%, var(--aura), transparent 68%)',
        }}
        className="pointer-events-none absolute -inset-6 -z-10 blur-2xl"
      />

      <motion.div
        style={reduce ? undefined : { y: parallaxY }}
        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-elevated)]"
      >
        {!missing ? (
          <img
            src="/photo.jpg"
            alt={copy.hero.portraitAlt}
            width={640}
            height={800}
            fetchPriority="high"
            onError={() => setMissing(true)}
            className="aspect-[4/5] w-full object-cover object-[50%_20%]"
          />
        ) : (
          <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-[var(--surface)] p-6 text-center">
            <div
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle at 50% 30%, var(--accent-soft), transparent 72%)',
              }}
              className="pointer-events-none absolute inset-0"
            />
            <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
              <Camera size={22} weight="regular" aria-hidden="true" />
            </div>
            <div className="relative z-10 space-y-1.5">
              <p className="text-sm font-medium text-[var(--ink)]">Elia Cinti</p>
              <p className="max-w-[22ch] font-mono text-xs leading-relaxed text-[var(--ink-muted)]">
                {copy.hero.portraitHint}
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
