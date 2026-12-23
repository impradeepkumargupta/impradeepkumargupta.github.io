import { useState } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { PROFILE, RESUME_FILENAME, RESUME_URL } from '../data/portfolioData';
import { handleResumeDownload } from '../utils/downloadResume';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
          <div className="md:col-span-7">
            <p className="mb-2.5 text-sm font-semibold text-[var(--accent)]">{PROFILE.badge}</p>
            <h1 className="mb-5 text-[clamp(2rem,4.6vw,3.35rem)] font-bold leading-[1.08] text-[var(--ink)]">
              {PROFILE.headline}
            </h1>
            <p className="mb-7 max-w-[58ch] text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {PROFILE.summary}
            </p>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <a
                href={RESUME_URL}
                download={RESUME_FILENAME}
                onClick={handleResumeDownload}
                className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--line-strong)] bg-[var(--canvas)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
              >
                GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--line-strong)] bg-[var(--canvas)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mt-6 text-xs text-[var(--ink-muted)]">
              {PROFILE.location} · Open to remote, relocation &amp; visa sponsorship
            </p>
          </div>

          <div className="flex justify-center md:col-span-5 md:justify-end">
            <div className="aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] sm:max-w-[300px] lg:max-w-[350px]">
              {!imgError ? (
                <img
                  src="./profile.jpg"
                  alt={PROFILE.name}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[var(--accent-tint)] text-5xl font-bold text-[var(--accent)]">
                  PG
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
