import { SectionHeading } from './SectionHeading';
import type { Teaching } from '../types/portfolio';

interface TeachingProps {
  teaching: Teaching;
}

export function Teaching({ teaching }: TeachingProps) {
  return (
    <section id="teaching" aria-labelledby="teaching-heading" className="py-12">
      <SectionHeading id="teaching-heading" eyebrow="Instruction & Mentoring" title="Teaching" />

      <div className="space-y-8">
        <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <div>
              <h3 className="text-xl font-semibold text-[var(--text)]">
                {teaching.role}, {teaching.course}
              </h3>
              <p className="text-sm font-medium text-[var(--accent)]">{teaching.institution}</p>
            </div>
            <p className="text-sm text-[var(--text-muted)]">{teaching.period}</p>
          </div>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {teaching.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </article>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="print-avoid-break rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h3 className="text-lg font-semibold text-[var(--text)]">Courses I can teach</h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Undergraduate subjects prepared for lecture and laboratory instruction.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {teaching.courses_can_teach.map((course) => (
                <li
                  key={course}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--text)]"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>

          <div className="print-avoid-break rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h3 className="text-lg font-semibold text-[var(--text)]">Academic capabilities</h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Instructional, assessment, and student-support practices.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {teaching.academic_capabilities.map((capability) => (
                <li
                  key={capability}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--text)]"
                >
                  {capability}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="print-avoid-break rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-6">
          <h3 className="text-lg font-semibold text-[var(--text)]">Teaching philosophy</h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {teaching.teaching_philosophy}
          </p>
        </div>
      </div>
    </section>
  );
}
