import { ExternalLink } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Section } from './Section';

export function AchievementsSection() {
  return (
    <Section id="achievements" label="04. Impact & Achievements" title="Key Outcomes">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {ACHIEVEMENTS.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <h3 className="text-base font-bold text-[var(--ink)]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {item.description}
            </p>
            {item.linkUrl && (
              <a
                href={item.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                {item.linkLabel}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
