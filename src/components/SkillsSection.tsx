import { SKILL_GROUPS } from '../data/portfolioData';
import { Section } from './Section';

export function SkillsSection() {
  return (
    <Section id="skills" label="02. Technical Skills" title="Core Stack">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <h3 className="mb-3.5 text-sm font-bold text-[var(--ink)]">{group.title}</h3>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
