import { useState, type KeyboardEvent } from 'react';
import { ExternalLink } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface ProjectsProps {
  projects: ProjectItem[];
}

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = ['All', 'Research', 'Backend & APIs', 'Full-stack', 'Systems'];

export function Projects({ projects }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % FILTERS.length
        : (index - 1 + FILTERS.length) % FILTERS.length;
    setActiveFilter(FILTERS[nextIndex]);
    const nextTab = document.getElementById(`project-tab-${nextIndex}`);
    nextTab?.focus();
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-12">
      <SectionHeading id="projects-heading" eyebrow="Applied & Academic Work" title="Projects" />

      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="no-print mb-6 flex flex-wrap gap-2"
      >
        {FILTERS.map((filter, idx) => {
          const isSelected = activeFilter === filter;
          const count =
            filter === 'All'
              ? projects.length
              : projects.filter((p) => p.category === filter).length;
          return (
            <button
              key={filter}
              id={`project-tab-${idx}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="projects-grid"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveFilter(filter)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`rounded-md border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                isSelected
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]'
              }`}
            >
              {filter} <span className="ml-1 text-xs opacity-80">({count})</span>
            </button>
          );
        })}
      </div>

      <div
        id="projects-grid"
        role="tabpanel"
        aria-label={`${activeFilter} projects`}
        className="grid gap-5 md:grid-cols-2"
      >
        {filtered.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
                  {project.label}
                </span>
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold text-[var(--text)]">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.summary}
              </p>

              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 space-y-4 border-t border-[var(--border)] pt-4">
              <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-xs text-[var(--text-muted)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {project.live_url || project.github_url ? (
                <div className="no-print flex flex-wrap gap-2.5">
                  {project.live_url ? (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90 sm:text-sm"
                    >
                      Live site
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {project.github_url ? (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] sm:text-sm"
                    >
                      GitHub
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
