import React, { useRef, useState } from 'react';
import { AlertCircle, Check, ExternalLink, Loader2, Send } from 'lucide-react';
import { CONTACT_LINKS, PROFILE, TARGET_ROLES } from '../data/portfolioData';
import { Section } from './Section';

const INPUT_CLASS =
  'w-full min-h-[44px] rounded-lg border border-[var(--line-strong)] bg-[var(--canvas)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; title: string; desc: string } | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', title: 'Incomplete Form', desc: 'Please fill out all fields.' });
      return;
    }

    setIsLoading(true);
    setStatus(null);

    const formData = new FormData();
    formData.append('_subject', 'New Portfolio Contact Inquiry from impradeepkumargupta.github.io');
    formData.append('_captcha', 'false');
    formData.append('_template', 'table');
    formData.append('_honey', honey);
    formData.append('name', trimmedName);
    formData.append('email', trimmedEmail);
    formData.append('message', trimmedMessage);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      if (!response.ok) throw new Error('Request failed');

      await response.json();
      setStatus({ type: 'success', title: 'Message Sent', desc: `Sent to ${PROFILE.email}.` });
      setName('');
      setEmail('');
      setMessage('');
      setHoney('');
    } catch {
      setStatus({ type: 'error', title: 'Failed to Send', desc: `Please email ${PROFILE.email} directly.` });
    } finally {
      setIsLoading(false);
      statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <Section id="contact" label="07. Contact" title="Get in Touch">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="min-h-[44px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <span className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                  {link.label}
                  {link.external && <ExternalLink className="h-3 w-3" />}
                </span>
                <span className="mt-0.5 block break-all text-sm font-semibold text-[var(--ink)]">
                  {link.value}
                </span>
              </a>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
            Open to: {TARGET_ROLES.join(' · ')} — Remote, US, Europe &amp; Australia (visa sponsorship welcome).
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-6">
          <h3 className="text-base font-bold text-[var(--ink)]">Send a Message</h3>

          {status && (
            <div
              ref={statusRef}
              role="alert"
              className={`mt-4 flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs ${
                status.type === 'success'
                  ? 'border-[var(--ok)] bg-[var(--ok-tint)] text-[var(--ok)]'
                  : 'border-[var(--err)] bg-[var(--err-tint)] text-[var(--err)]'
              }`}
            >
              {status.type === 'success' ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <div>
                <span className="font-semibold">{status.title}: </span>
                {status.desc}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <input
              type="text"
              name="_honey"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />
            <input
              type="text"
              name="name"
              required
              autoComplete="name"
              aria-label="Your name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={INPUT_CLASS}
            />
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              aria-label="Email address"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={INPUT_CLASS}
            />
            <textarea
              name="message"
              rows={4}
              required
              aria-label="Message"
              placeholder="Message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${INPUT_CLASS} resize-y`}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-65"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
}
