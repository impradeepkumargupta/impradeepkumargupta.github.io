import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_ITEMS, PROFILE, RESUME_FILENAME, RESUME_URL } from '../data/portfolioData';
import { handleResumeDownload } from '../utils/downloadResume';

interface HeaderProps {
  activeSection: string | null;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({ activeSection, isDark, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--canvas)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="min-w-0 truncate whitespace-nowrap text-sm font-bold tracking-tight text-[var(--ink)] transition-colors hover:text-[var(--accent)] sm:text-base"
        >
          {PROFILE.name}
        </a>

        <nav className="hidden items-center gap-6 md:flex lg:gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  active ? 'text-[var(--accent)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[var(--accent)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)] sm:h-9 sm:w-9"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={RESUME_URL}
            download={RESUME_FILENAME}
            onClick={handleResumeDownload}
            className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[var(--accent)] px-3.5 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] sm:h-9 sm:px-4 sm:text-sm"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--line)] bg-[var(--canvas)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[var(--accent-tint)] text-[var(--accent)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
