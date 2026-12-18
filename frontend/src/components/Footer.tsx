import type { Profile } from '../types/portfolio';

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="mx-auto flex max-w-[1000px] flex-col items-start justify-between gap-4 px-5 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
        <p>
          &copy; {year} {profile.name}
        </p>

        <div className="no-print flex flex-wrap items-center gap-5">
          <a href={`mailto:${profile.email}`} className="hover:text-[var(--text)] hover:underline">
            Email
          </a>
          {profile.linkedin ? (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)] hover:underline"
            >
              LinkedIn
            </a>
          ) : null}
          {profile.github ? (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)] hover:underline"
            >
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
