import { Check, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Section } from './Section';

export function CertificationsSection() {
  return (
    <Section id="certifications" label="06. Certifications" title="Verified Credentials">
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.title}
            className={`flex items-start gap-3.5 rounded-xl border p-4 ${
              cert.featured
                ? 'border-[var(--accent)] bg-[var(--accent-tint)]/45 md:col-span-2'
                : 'border-[var(--line)] bg-[var(--surface)]'
            }`}
          >
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--ok-tint)] text-[var(--ok)]"
            >
              <Check className="h-3.5 w-3.5" />
            </span>

            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[var(--ink)]">{cert.title}</h3>
              <p className="mt-0.5 tabular-nums text-xs text-[var(--ink-secondary)]">
                {cert.issuer} · {cert.date}
              </p>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  Verify on Credly
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
