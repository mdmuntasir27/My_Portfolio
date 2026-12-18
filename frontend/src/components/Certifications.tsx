import type { CertificationItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface CertificationsProps {
  certifications: CertificationItem[];
}

export function Certifications({ certifications }: CertificationsProps) {
  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="py-12">
      <SectionHeading
        id="certifications-heading"
        eyebrow="Verified Training"
        title="Certifications"
      />

      <ul className="grid gap-3 sm:grid-cols-2">
        {certifications.map((cert) => (
          <li
            key={`${cert.title}-${cert.issuer}`}
            className="print-avoid-break rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <p className="text-sm font-semibold text-[var(--text)] sm:text-base">{cert.title}</p>
            <p className="mt-1 text-xs font-medium text-[var(--accent)] sm:text-sm">
              {cert.issuer}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
