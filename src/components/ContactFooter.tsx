import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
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
      `Portfolio Inquiry from ${formState.name || 'Visitor'}`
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
    <footer id="contact" className="scroll-mt-24 border-t border-white/[0.06] pb-12 pt-20 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Signature Folioxa Ember CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-surface p-7 sm:p-12"
        >
          <div className="pointer-events-none absolute inset-0 cta-ember-glow" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Pitch */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3.5 py-1.5 text-xs text-ink-secondary">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open for full-time roles &amp; select freelance builds
              </div>

              <h2 className="mt-6 text-3xl font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl">
                Let’s build something{' '}
                <span className="font-serif font-normal italic text-ink-secondary">
                  that actually ships
                </span>
                <span className="text-accent">.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
                Need a multi-agent N8N system, a production FastAPI/React platform, or an AI
                engineer on your team? Reach out directly—I reply within 24 hours.
              </p>

              {/* Direct Contact Actions */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/50 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-accent/50 hover:bg-black/70"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied {PROFILE.email}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-accent" />
                      {PROFILE.email}
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-white/25 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" />
                  {PROFILE.phone}
                </a>

                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-white/25 hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download CV
                </a>
              </div>
            </div>

            {/* Right Interactive Quick-Message Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.09] bg-canvas/80 p-5 backdrop-blur-md sm:p-6 lg:col-span-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-xl border border-white/[0.09] bg-surface px-3.5 py-2.5 text-sm text-white placeholder:text-ink-muted focus:border-accent/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border border-white/[0.09] bg-surface px-3.5 py-2.5 text-sm text-white placeholder:text-ink-muted focus:border-accent/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                >
                  Project or Role Details
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about the AI system, workflow, or role you're hiring for..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-white/[0.09] bg-surface px-3.5 py-2.5 text-sm text-white placeholder:text-ink-muted focus:border-accent/60 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-hover"
              >
                {submitted ? (
                  <>
                    <Check className="h-4 w-4" />
                    Opening Email Client...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Editorial Footer Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-medium text-ink-secondary">
              © 2026 {PROFILE.name}
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="font-mono">
              {PROFILE.location} {localTime ? `· ${localTime}` : ''}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
