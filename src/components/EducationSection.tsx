import { BTECH_EDUCATION, SCHOOL_EDUCATION } from '../data/portfolioData';
import { Section } from './Section';

export function EducationSection() {
  return (
    <Section id="education" label="05. Education" title="Academic Background">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
          <p className="font-mono-code tabular-nums text-xs font-semibold text-[var(--accent)]">
            {BTECH_EDUCATION.period}
          </p>
          <h3 className="mt-2 text-lg font-bold text-[var(--ink)]">{BTECH_EDUCATION.degree}</h3>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
            {BTECH_EDUCATION.institution}
          </p>
          <p className="mt-4 border-t border-[var(--line)] pt-3.5 text-xs leading-relaxed text-[var(--ink)]">
            {BTECH_EDUCATION.note}
          </p>
          <div className="mt-4 border-t border-[var(--line)] pt-3.5">
            <p className="mb-1.5 text-xs font-semibold text-[var(--ink-muted)]">Key Coursework</p>
            <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
              {BTECH_EDUCATION.subjects.join(' | ')}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
          {SCHOOL_EDUCATION.map((edu, index) => (
            <div key={edu.degree} className={index > 0 ? 'border-t border-[var(--line)] pt-5' : ''}>
              <p className="font-mono-code tabular-nums text-xs font-semibold text-[var(--accent)]">
                {edu.period}
              </p>
              <h3 className="mt-1.5 text-base font-bold text-[var(--ink)]">{edu.degree}</h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">{edu.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
