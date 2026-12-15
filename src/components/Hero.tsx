import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
      {/* Subtle architectural grid & warm ember spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid" />
      <div className="pointer-events-none absolute inset-0 hero-ember-glow" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-ink-secondary"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{PROFILE.availability}</span>
              <span className="hidden text-white/20 sm:inline">•</span>
              <span className="hidden items-center gap-1 text-ink-muted sm:inline-flex">
                <MapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
              className="text-[2.65rem] font-bold leading-[1.04] tracking-[-0.038em] text-ink-primary sm:text-6xl lg:text-[3.95rem]"
            >
              Engineering{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em] text-white">
                production
              </span>{' '}
              AI systems{' '}
              <span className="text-ink-secondary">&amp; full-stack software</span>
              <span className="text-accent">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[17px]"
            >
              I’m <span className="font-medium text-ink-primary">{PROFILE.name}</span> —{' '}
              {PROFILE.summary}
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(255,85,0,0.28)] transition-all hover:bg-accent-hover"
              >
                Explore Selected Work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-surface px-5 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-white/25 hover:bg-elevated"
              >
                <Download className="h-4 w-4 text-ink-secondary" />
                Download CV
              </a>

              <div className="ml-1 flex items-center gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.09] bg-surface text-ink-secondary transition-colors hover:border-white/20 hover:text-ink-primary"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.09] bg-surface text-ink-secondary transition-colors hover:border-white/20 hover:text-ink-primary"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.09] bg-surface text-ink-secondary transition-colors hover:border-white/20 hover:text-ink-primary"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Portrait Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
              {/* Subtle ember rim accent */}
              <div className="pointer-events-none absolute -inset-px rounded-[26px] bg-gradient-to-b from-accent/30 via-white/[0.08] to-transparent opacity-80" />

              <div className="relative overflow-hidden rounded-[25px] border border-white/[0.08] bg-surface p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[4/4.85] overflow-hidden rounded-[18px] bg-[#16161B]">
                  <img
                    src={PROFILE.portraitPath}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Editorial dark gradient scrim at bottom */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0A0A0C]/95 via-[#0A0A0C]/45 to-transparent" />

                  {/* Top left badge */}
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    IEEE INMIC ’26
                  </div>

                  {/* Bottom identity strip */}
                  <div className="absolute inset-x-3 bottom-3 flex items-end justify-between rounded-xl border border-white/[0.1] bg-black/55 px-3.5 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                      <p className="text-xs text-ink-secondary">{PROFILE.role}</p>
                    </div>
                    <span className="font-mono text-[11px] text-accent">BS AI</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Architectural Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          className="mt-14 grid grid-cols-2 divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.08] bg-surface/80 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="p-5 sm:p-6">
              <div className="font-mono text-2xl font-semibold tracking-tight text-ink-primary sm:text-[26px]">
                {metric.value}
              </div>
              <p className="mt-1.5 text-xs leading-snug text-ink-secondary">{metric.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
