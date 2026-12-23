import { useEffect, useState } from 'react';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SkillsSection } from './components/SkillsSection';
import { NAV_ITEMS, PROFILE } from './data/portfolioData';

const SECTION_IDS = [...NAV_ITEMS.map((item) => item.id)];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') return stored;
      if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark';
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mediaQuery) return;
    const handleChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('theme')) setTheme(e.matches ? 'dark' : 'light');
      } catch {
        // ignore
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const onScrollSpy = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      if (scrollY < 160) return setActiveSection(null);
      if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 60) {
        return setActiveSection('contact');
      }

      const threshold = 110;
      let found: string | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && scrollY >= el.offsetTop - threshold && scrollY < el.offsetTop - threshold + el.offsetHeight) {
          found = id;
          break;
        }
      }
      if (!found) {
        for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
          const el = document.getElementById(SECTION_IDS[i]);
          if (el && scrollY >= el.offsetTop - threshold - 24) {
            found = SECTION_IDS[i];
            break;
          }
        }
      }
      setActiveSection(found);
    };

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        onScrollSpy();
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', onScrollSpy, { passive: true });
    onScrollSpy();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', onScrollSpy);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--canvas)] text-[var(--ink)]">
      <Header
        activeSection={activeSection}
        isDark={theme === 'dark'}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <Hero />
        <SkillsSection />
        <ExperienceSection />
        <AchievementsSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-[var(--line)] py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {PROFILE.name}</p>
          <div className="flex items-center gap-3">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--accent)]">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
