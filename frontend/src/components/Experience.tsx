import type { ExperienceItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface ExperienceProps {
  experience: ExperienceItem[];
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-12">
      <SectionHeading
        id="experience-heading"
        eyebrow="Software & Systems Practice"
        title="Industry Experience"
      />

      <div className="space-y-6">
        {experience.map((item) => (
          <article
            key={`${item.role}-${item.organization}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="text-xl font-semibold text-[var(--text)]">{item.role}</h3>
                <p className="text-sm font-medium text-[var(--accent)]">
                  {item.organization} — {item.location}
                </p>
              </div>
              <p className="text-sm text-[var(--text-muted)]">{item.period}</p>
            </div>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
