import { ExternalLink, Mail, MapPin } from 'lucide-react';
import type { Profile } from '../types/portfolio';

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section id="top" className="border-b border-[var(--border)] py-12 sm:py-16">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
        {profile.photo_url ? (
          <img
            src={profile.photo_url}
            alt={profile.name}
            width={96}
            height={96}
            className="h-24 w-24 shrink-0 rounded-xl border border-[var(--border)] object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--accent)] font-serif text-2xl font-semibold tracking-wide text-[var(--accent-fg)] sm:h-24 sm:w-24 sm:text-3xl"
          >
            {profile.monogram}
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-1.5 text-base font-medium text-[var(--accent)] sm:text-lg">
              {profile.headline}
            </p>
          </div>

          <p className="max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">
            {profile.intro}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              {profile.location}
            </span>
            <span aria-hidden="true" className="text-[var(--border)]">
              |
            </span>
            <span>
              Languages:{' '}
              {profile.languages.map((lang) => `${lang.name} (${lang.proficiency})`).join(', ')}
            </span>
          </div>

          <div className="flex flex-wrap gap-2" aria-label="Academic highlights">
            {profile.quick_facts.map((fact) => (
              <span
                key={fact}
                className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--text)] sm:text-sm"
              >
                {fact}
              </span>
            ))}
          </div>

          <div className="no-print flex flex-wrap gap-3 pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>

            {profile.github ? (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                GitHub
                <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            ) : null}

            {profile.linkedin ? (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <p className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 text-sm text-[var(--text)]">
            {profile.open_to}
          </p>
        </div>
      </div>
    </section>
  );
}
