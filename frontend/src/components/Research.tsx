import { ExternalLink } from 'lucide-react';
import type { ResearchSection } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface ResearchProps {
  research: ResearchSection;
}

export function Research({ research }: ResearchProps) {
  return (
    <section id="research" aria-labelledby="research-heading" className="py-12">
      <SectionHeading id="research-heading" eyebrow="Academic Inquiry" title="Research" />

      <div className="space-y-6">
        {research.items.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
                  {item.label}
                </span>
                {item.institution ? (
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {item.institution}
                  </span>
                ) : null}
              </div>

              {item.github_url ? (
                <a
                  href={item.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  Repository
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            <h3 className="mt-3 text-xl font-semibold text-[var(--text)]">{item.title}</h3>

            <dl className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-[var(--bg)] p-4">
                <dt className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
                  Problem
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.problem}
                </dd>
              </div>
              <div className="rounded-lg bg-[var(--bg)] p-4">
                <dt className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
                  Approach
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.approach}
                </dd>
              </div>
              <div className="rounded-lg bg-[var(--bg)] p-4">
                <dt className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
                  Evaluation
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.evaluation}
                </dd>
              </div>
            </dl>

            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Methods and tools">
              {item.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}

        <div className="print-avoid-break rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h3 className="text-lg font-semibold text-[var(--text)]">Research interests</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {research.interests.map((interest) => (
              <li
                key={interest}
                className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--text)]"
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
