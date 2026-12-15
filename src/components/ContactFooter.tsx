import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} PKT`);
      } catch {
        setLocalTime('PKT (UTC+5)');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Faisal,\n\n${formState.message}\n\n— ${formState.name}${
        formState.email ? ` (${formState.email})` : ''
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <footer id="contact" className="scroll-mt-20 border-t border-line pb-12 pt-20 sm:pt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Direct Contact */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[13px] text-ink-muted">06 / Contact</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-4xl">
              Let’s talk about your project or role.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
              Looking for someone to build N8N multi-agent workflows, FastAPI or NestJS backends,
              or React web apps? Send a note here or write directly.
            </p>

            <div className="mt-8 space-y-3 border-t border-line pt-6 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-ink-muted">Email</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 font-mono text-xs text-ink-primary transition-colors hover:text-white sm:text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied {PROFILE.email}
                    </>
                  ) : (
                    <>
                      {PROFILE.email}
                      <Copy className="h-3.5 w-3.5 text-ink-muted" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-ink-muted">Phone</span>
                <a
                  href={PROFILE.phoneHref}
                  className="font-mono text-xs text-ink-primary transition-colors hover:text-white sm:text-sm"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-ink-muted">Resume</span>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-primary"
                >
                  Muhammad_Faisal_Kamran_CV.pdf
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-line bg-surface p-6 lg:col-span-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs text-ink-secondary">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-white/40 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs text-ink-secondary">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-white/40 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-xs text-ink-secondary">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Share a quick overview of the role or project."
                className="mt-1.5 w-full resize-none rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-white/40 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              {submitted ? 'Opening email client...' : 'Send message'}
            </button>
          </form>
        </div>

        {/* Bottom Footer Row */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-ink-secondary">© 2026 {PROFILE.name}</span>
            <span>·</span>
            <span className="font-mono">
              {PROFILE.location} {localTime ? `(${localTime})` : ''}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink-primary"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink-primary"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-ink-primary"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
