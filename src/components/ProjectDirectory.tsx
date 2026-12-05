import { useState } from 'react';
import { ArrowUpRight, Article, CaretDown, LockSimple } from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import { PROJECTS, type Project, type ProjectStatus } from '../data/projects';

type FilterValue = 'all' | ProjectStatus;

const FILTERS: FilterValue[] = ['all', 'live', 'in-progress', 'upcoming'];
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

function statusBadgeStyle(status: ProjectStatus): string {
  if (status === 'live') {
    return 'bg-[var(--accent-soft)] text-[var(--accent-ink)]';
  }
  if (status === 'in-progress') {
    return 'bg-[var(--surface-subtle)] text-[var(--ink)] border border-[var(--border-strong)]';
  }
  return 'bg-transparent text-[var(--ink-muted)] border border-dashed border-[var(--border-strong)]';
}

function ProjectIndexRow({
  project,
  expanded,
  onToggle,
}: {
  project: Project;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { lang, copy } = useApp();
  const reduce = useReducedMotion();
  const isLive = Boolean(project.href);
  const isStealth = project.format === 'stealth';

  if (isLive && project.href) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="index-row group grid grid-cols-1 items-center gap-3 px-2 py-6 transition-colors duration-200 hover:bg-[var(--surface-hover)] sm:px-4 lg:grid-cols-12 lg:gap-6 lg:py-7"
      >
        <div className="flex flex-wrap items-center gap-3 lg:col-span-5">
          <h3 className="row-title-glide text-2xl font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[1.75rem]">
            {project.name[lang]}
          </h3>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusBadgeStyle(
              project.status,
            )}`}
          >
            {copy.directory.statusLabels[project.status]}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-4">
          {project.tagline[lang]}
        </p>

        <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
          <span className="font-mono text-xs text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent-ink)]">
            {project.domainLabel}
          </span>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-on)]">
            <ArrowUpRight size={15} weight="regular" className="arrow-shift" aria-hidden="true" />
          </span>
        </div>
      </a>
    );
  }

  return (
    <div className="transition-colors duration-200 hover:bg-[var(--surface-hover)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="index-row group grid w-full grid-cols-1 items-center gap-3 px-2 py-6 text-left sm:px-4 lg:grid-cols-12 lg:gap-6 lg:py-7"
      >
        <div className="flex flex-wrap items-center gap-3 lg:col-span-5">
          <h3 className="row-title-glide text-2xl font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[1.75rem]">
            {project.name[lang]}
          </h3>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusBadgeStyle(
              project.status,
            )}`}
          >
            {copy.directory.statusLabels[project.status]}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-4">
          {project.tagline[lang]}
        </p>

        <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {copy.directory.formatLabels[project.format]}
          </span>
          <span
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
              expanded
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent-ink)]'
            }`}
            aria-hidden="true"
          >
            <CaretDown
              size={15}
              weight="regular"
              className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            />
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-6 px-2 pb-7 pt-1 sm:px-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {project.details[lang]}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[var(--surface-subtle)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-end lg:col-span-5 lg:justify-end">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-medium text-[var(--accent-ink)]">
                  {isStealth ? (
                    <LockSimple size={14} weight="regular" aria-hidden="true" />
                  ) : (
                    <Article size={14} weight="regular" aria-hidden="true" />
                  )}
                  <span>{project.availabilityNote?.[lang]}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ProjectDirectory() {
  const { copy } = useApp();
  const [filter, setFilter] = useState<FilterValue>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const counts: Record<FilterValue, number> = {
    all: PROJECTS.length,
    live: PROJECTS.filter((p) => p.status === 'live').length,
    'in-progress': PROJECTS.filter((p) => p.status === 'in-progress').length,
    upcoming: PROJECTS.filter((p) => p.status === 'upcoming').length,
  };

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.status === filter);

  return (
    <section
      aria-labelledby="directory-heading"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="max-w-2xl">
        <h2
          id="directory-heading"
          className="text-3xl font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-4xl"
        >
          {copy.directory.heading}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
          {copy.directory.subtext}
        </p>
      </div>

      <div
        role="tablist"
        aria-label={copy.directory.heading}
        className="mt-8 inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-1"
      >
        {FILTERS.map((value) => {
          const active = filter === value;
          return (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(value)}
              className={`relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                active
                  ? 'text-[var(--ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="directory-filter-pill"
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full border border-[var(--accent-border)] bg-[var(--surface)] shadow-xs"
                />
              )}
              <span className="relative z-10">{copy.directory.filters[value]}</span>
              <span
                className={`relative z-10 font-mono text-xs ${
                  active ? 'text-[var(--accent-ink)]' : 'text-[var(--ink-muted)]'
                }`}
              >
                {counts[value]}
              </span>
            </button>
          );
        })}
      </div>

      {visibleProjects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[var(--border-strong)] p-10 text-center text-sm text-[var(--ink-muted)]">
          {copy.directory.emptyState}
        </div>
      ) : (
        <div className="mt-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, transform: 'translateY(8px)' }}
                animate={{ opacity: 1, transform: 'translateY(0px)' }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-6px)' }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
              >
                <ProjectIndexRow
                  project={project}
                  expanded={expandedId === project.id}
                  onToggle={() =>
                    setExpandedId((current) => (current === project.id ? null : project.id))
                  }
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
