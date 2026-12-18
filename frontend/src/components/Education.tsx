import type { EducationItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface EducationProps {
  education: EducationItem[];
}

export function Education({ education }: EducationProps) {
  return (
    <section id="education" aria-labelledby="education-heading" className="py-12">
      <SectionHeading id="education-heading" eyebrow="Academic Background" title="Education" />

      <ol className="relative space-y-6 border-l border-[var(--border)] pl-6">
        {education.map((entry) => (
          <li key={`${entry.degree}-${entry.period}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
            />
            <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="text-lg font-semibold text-[var(--text)]">{entry.degree}</h3>
                <p className="text-sm text-[var(--text-muted)]">
                  {entry.period} ({entry.status})
                </p>
              </div>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                {entry.institution}, {entry.location}
              </p>
              {entry.grade ? (
                <p className="mt-2 inline-block rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text)]">
                  {entry.grade}
                </p>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
