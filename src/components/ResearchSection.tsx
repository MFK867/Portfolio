import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles } from 'lucide-react';
import { PROFILE, PUBLICATION, SKILL_GROUPS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EASE = [0.22, 1, 0.36, 1] as const;

export const ResearchSection: React.FC = () => {
  return (
    <section id="research" className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Published Research Feature */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <SpotlightCard className="relative overflow-hidden p-6 sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.1] px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                <BookOpen className="h-3.5 w-3.5" />
                {PUBLICATION.venue}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1 font-mono text-[11px] text-emerald-400">
                <Sparkles className="h-3 w-3" />
                {PUBLICATION.status}
              </span>
            </div>

            <div className="mt-6 max-w-4xl">
              <h2 className="text-2xl font-bold leading-snug tracking-[-0.025em] text-white sm:text-4xl">
                {PUBLICATION.title}
              </h2>
              <p className="mt-3 font-mono text-xs text-ink-secondary sm:text-sm">
                {PUBLICATION.authors}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {PUBLICATION.summary}
              </p>
            </div>

            {/* Empirical Findings Grid */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PUBLICATION.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.08] bg-canvas/85 p-4"
                >
                  <div className="font-mono text-xl font-bold text-white sm:text-2xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-ink-secondary">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5 font-mono text-xs text-ink-muted">
              <span>Dataset: {PUBLICATION.dataset}</span>
              <span>Propensity-Score Matching · LaTeX (IEEEtran)</span>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Technical Stack Matrix */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Technical Stack
              </span>
              <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Tools &amp; systems I work with daily<span className="text-accent">.</span>
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-ink-muted">
              <span>Languages: {PROFILE.languages.join(' · ')}</span>
              <span>•</span>
              <span>Interests: {PROFILE.interests.join(' · ')}</span>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                    <h4 className="text-base font-semibold text-white">{group.category}</h4>
                    <span className="font-mono text-xs text-accent">{group.code}</span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/[0.08] bg-canvas px-3 py-1.5 text-xs text-ink-secondary transition-colors hover:border-white/20 hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
