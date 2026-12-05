import { useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface SpotlightTileProps {
  href: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function SpotlightTile({ href, children, className = '', delay = 0 }: SpotlightTileProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 240, damping: 24 });

  const spotlightBg = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, var(--spotlight), transparent 70%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduce || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const relY = event.clientY - rect.top;
    mouseX.set(relX);
    mouseY.set(relY);

    const normX = relX / rect.width - 0.5;
    const normY = relY / rect.height - 0.5;
    rotateYRaw.set(normX * 4);
    rotateXRaw.set(-normY * 4);
  };

  const handlePointerLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={reduce ? false : { opacity: 0, transform: 'translateY(16px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, delay, ease: EASE_OUT }}
      style={
        reduce
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }
      }
      className={`bento-tile tactile-press group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-bright)]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </motion.a>
  );
}
