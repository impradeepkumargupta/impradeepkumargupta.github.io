import { ExternalLink } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { Section } from './Section';

export function ExperienceSection() {
  return (
    <Section id="experience" label="03. Experience" title="Work History">
      <article className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-8">
        <div className="flex flex-col gap-2 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-[var(--ink)]">{EXPERIENCE.role}</h3>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--ink-secondary)]">
              <a
                href={EXPERIENCE.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
              >
                {EXPERIENCE.company}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden="true">·</span>
              <span>{EXPERIENCE.location}</span>
            </div>
          </div>
          <p className="font-mono-code tabular-nums whitespace-nowrap text-xs text-[var(--ink-secondary)] sm:text-sm">
            {EXPERIENCE.period}
          </p>
        </div>

        <ul className="mt-5 space-y-2.5">
          {EXPERIENCE.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 border-t border-[var(--line)] pt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
          {EXPERIENCE.coreStack.join(' · ')}
        </p>
      </article>
    </Section>
  );
}
