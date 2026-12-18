import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Phone } from 'lucide-react';
import type { PhoneContactResponse, Profile } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface ContactProps {
  profile: Profile;
}

export function Contact({ profile }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [phones, setPhones] = useState<string[] | null>(null);
  const [loadingPhones, setLoadingPhones] = useState(false);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleRevealPhone = async () => {
    if (phones || loadingPhones) return;
    setLoadingPhones(true);
    setPhoneError(null);
    try {
      const res = await fetch('/api/contact/phone/', {
        method: 'POST',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) {
        throw new Error(`Unable to retrieve phone numbers (status ${res.status}).`);
      }
      const data = (await res.json()) as PhoneContactResponse;
      setPhones(data.phones);
    } catch (err) {
      setPhoneError(
        err instanceof Error ? err.message : 'Unable to retrieve phone numbers right now.',
      );
    } finally {
      setLoadingPhones(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-12">
      <SectionHeading id="contact-heading" eyebrow="Get in Touch" title="Contact" />

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
                Email
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-base font-medium text-[var(--text)] hover:text-[var(--accent)] hover:underline"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {profile.email}
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="no-print inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  LinkedIn
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}

              {profile.github ? (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="no-print space-y-3 border-t border-[var(--border)] pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <p className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
              Phone (Bangladesh)
            </p>

            {phones ? (
              <ul className="space-y-2" aria-label="Phone numbers">
                {phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone}`}
                      className="inline-flex items-center gap-2 text-base font-medium text-[var(--text)] hover:text-[var(--accent)] hover:underline"
                    >
                      <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-2">
                <p className="text-sm text-[var(--text-muted)]">
                  Phone numbers are loaded on demand to avoid automated scraping.
                </p>
                <button
                  type="button"
                  onClick={() => void handleRevealPhone()}
                  disabled={loadingPhones}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] disabled:opacity-60"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {loadingPhones ? 'Revealing…' : 'Reveal phone'}
                </button>
                {phoneError ? (
                  <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                    {phoneError}
                  </p>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
