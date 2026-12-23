import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, label, title, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-[var(--line)] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-1.5 text-sm font-semibold text-[var(--accent)]">{label}</p>
        <h2 className="mb-6 text-2xl font-bold text-[var(--ink)] sm:text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
