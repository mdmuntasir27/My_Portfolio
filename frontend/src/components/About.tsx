import { SectionHeading } from './SectionHeading';

interface AboutProps {
  about: string;
}

export function About({ about }: AboutProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-12">
      <SectionHeading id="about-heading" eyebrow="Academic Profile" title="About" />
      <p className="max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">{about}</p>
    </section>
  );
}
