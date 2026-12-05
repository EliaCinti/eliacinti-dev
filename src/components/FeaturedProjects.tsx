import { ArrowUpRight, Graph, Stack, Waveform } from '@phosphor-icons/react';
import { useApp } from '../contexts/AppContext';
import { PROJECTS, type Project } from '../data/projects';
import { SpotlightTile } from './SpotlightTile';

function ProjectIcon({ id }: { id: string }) {
  if (id === 'overmind') return <Graph size={20} weight="regular" aria-hidden="true" />;
  if (id === 'wadachi') return <Stack size={20} weight="regular" aria-hidden="true" />;
  return <Waveform size={20} weight="regular" aria-hidden="true" />;
}

export function FeaturedProjects() {
  const { lang, copy } = useApp();

  const featured = PROJECTS.filter((p): p is Project & { href: string } =>
    Boolean(p.featured && p.href),
  );

  const [lead, ...rest] = featured;
  if (!lead) return null;

  return (
    <section
      id="progetti"
      aria-labelledby="featured-heading"
      className="mx-auto max-w-6xl border-t border-[var(--border)] px-5 py-14 sm:px-8 md:py-20"
    >
      <div className="mb-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
          {copy.featured.eyebrow}
        </p>
        <h2
          id="featured-heading"
          className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-3xl"
        >
          {copy.featured.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <SpotlightTile href={lead.href} className="p-7 sm:p-9 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-on)]">
                <ProjectIcon id={lead.id} />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)] transition-colors duration-200 group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent-ink)]">
                <span>{lead.domainLabel}</span>
                <ArrowUpRight
                  size={13}
                  weight="regular"
                  className="arrow-shift"
                  aria-hidden="true"
                />
              </span>
            </div>

            <p className="mt-8 font-mono text-xs text-[var(--accent-ink)]">
              {lead.category[lang]}
            </p>
            <h3 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              {lead.name[lang]}
            </h3>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              {lead.summary[lang]}
            </p>
            <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-[var(--ink-muted)]">
              {lead.details[lang]}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
            <div className="flex flex-wrap gap-2">
              {lead.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[var(--surface-subtle)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ink)]">
              <span>{copy.featured.openSite}</span>
              <ArrowUpRight
                size={15}
                weight="regular"
                className="arrow-shift"
                aria-hidden="true"
              />
            </span>
          </div>
        </SpotlightTile>

        <div className="grid grid-cols-1 gap-4 lg:col-span-5">
          {rest.map((project, index) => (
            <SpotlightTile
              key={project.id}
              href={project.href}
              delay={(index + 1) * 0.07}
              className="p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink)] transition-colors duration-200 group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-ink)]">
                    <ProjectIcon id={project.id} />
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors duration-200 group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent-ink)]">
                    <span>{project.domainLabel}</span>
                    <ArrowUpRight
                      size={12}
                      weight="regular"
                      className="arrow-shift"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-medium tracking-[-0.025em] text-[var(--ink)]">
                  {project.name[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.summary[lang]}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="font-mono text-xs text-[var(--ink-muted)]">{project.year}</span>
              </div>
            </SpotlightTile>
          ))}
        </div>
      </div>
    </section>
  );
}
