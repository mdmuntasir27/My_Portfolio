interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: string;
}

export function SectionHeading({ id, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-8 border-b border-[var(--border)] pb-3">
      {eyebrow ? (
        <p className="mb-1 text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
