import type { SkillGroup } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface SkillsProps {
  skills: SkillGroup[];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-12">
      <SectionHeading id="skills-heading" eyebrow="Technical Inventory" title="Skills" />

      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((group) => (
          <div
            key={group.group}
            className="print-avoid-break rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <h3 className="text-base font-semibold text-[var(--text)]">{group.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)] sm:text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
