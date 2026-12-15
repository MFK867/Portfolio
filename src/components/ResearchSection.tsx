import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Sparkles } from 'lucide-react';
import { PROFILE, PUBLICATIONS, SKILL_GROUPS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EASE = [0.22, 1, 0.36, 1] as const;

type PubFilter = 'All' | 'Accepted' | 'Manuscript';

export const ResearchSection: React.FC = () => {
  const [filter, setFilter] = useState<PubFilter>('All');

  const featuredPaper = PUBLICATIONS.find((p) => p.featured);
  const otherPapers = PUBLICATIONS.filter((p) => !p.featured);

  const visibleOtherPapers =
    filter === 'Accepted'
      ? []
      : otherPapers;

  const showFeatured = filter === 'All' || filter === 'Accepted';

  return (
    <section
      id="publications"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Publications
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Peer-reviewed &amp;{' '}
              <span className="font-serif font-normal italic text-ink-secondary">
                ongoing research
              </span>
              <span className="text-accent">.</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex shrink-0 gap-1 rounded-2xl border border-white/[0.08] bg-surface p-1.5">
            {(['All', 'Accepted', 'Manuscript'] as PubFilter[]).map((tab) => {
              const isActive = filter === tab;
              const label =
                tab === 'All'
                  ? `All (${PUBLICATIONS.length})`
                  : tab === 'Accepted'
                    ? 'Accepted (1)'
                    : `Manuscripts (${otherPapers.length})`;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-ink-secondary hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="publications-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-white/[0.1]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Accepted IEEE Paper */}
        {showFeatured && featuredPaper && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-10"
          >
            <SpotlightCard className="relative overflow-hidden p-6 sm:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.1] px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <BookOpen className="h-3.5 w-3.5" />
                  {featuredPaper.venue}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1 font-mono text-[11px] text-emerald-400">
                  <Sparkles className="h-3 w-3" />
                  {featuredPaper.statusLabel}
                </span>
              </div>

              <div className="mt-6 max-w-4xl">
                <h3 className="text-2xl font-bold leading-snug tracking-[-0.025em] text-white sm:text-3xl">
                  {featuredPaper.title}
                </h3>
                <p className="mt-3 font-mono text-xs text-ink-secondary sm:text-sm">
                  {featuredPaper.authors}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {featuredPaper.abstract}
                </p>
              </div>

              {featuredPaper.metrics && (
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {featuredPaper.metrics.map((metric) => (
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
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {featuredPaper.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-xs text-ink-muted">
                  {featuredPaper.domain}
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Research Manuscripts Grid */}
        {visibleOtherPapers.length > 0 && (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {visibleOtherPapers.map((paper, idx) => (
              <motion.div
                key={paper.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
                className={
                  idx === visibleOtherPapers.length - 1 && visibleOtherPapers.length % 2 === 1
                    ? 'md:col-span-2'
                    : ''
                }
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent">
                        <FileText className="h-3.5 w-3.5" />
                        {paper.number} · {paper.venue}
                      </span>
                      <span className="rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                        {paper.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-white">
                      {paper.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] text-ink-muted">
                      {paper.authors} · {paper.domain}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {paper.abstract}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                    {paper.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        )}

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
