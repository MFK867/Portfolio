import React from 'react';
import { PROFILE, PUBLICATION, SKILL_GROUPS } from '../data/portfolioData';

export const ResearchSection: React.FC = () => {
  return (
    <section id="research" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Published Research */}
        <p className="font-mono text-[13px] text-ink-muted">04 / Research &amp; stack</p>

        <div className="mt-6 rounded-lg border border-line bg-surface p-6 sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4 font-mono text-xs">
            <span className="text-ink-primary">{PUBLICATION.venue}</span>
            <span className="text-ink-muted">{PUBLICATION.status}</span>
          </div>

          <div className="mt-6 max-w-4xl">
            <h2 className="font-display text-2xl font-semibold leading-snug tracking-[-0.025em] text-ink-primary sm:text-3xl">
              {PUBLICATION.title}
            </h2>
            <p className="mt-2.5 font-mono text-xs text-ink-secondary sm:text-sm">
              {PUBLICATION.authors}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {PUBLICATION.summary}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 divide-y divide-line border-y border-line sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {PUBLICATION.metrics.map((metric) => (
              <div key={metric.label} className="py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                <div className="font-mono text-xl font-medium text-ink-primary sm:text-2xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-ink-muted">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
            <span>Dataset: {PUBLICATION.dataset}</span>
            <span>Propensity-score matching · LaTeX (IEEEtran)</span>
          </div>
        </div>

        {/* Technical Stack */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-primary">
              Technical stack
            </h3>
            <p className="font-mono text-xs text-ink-muted">
              Languages: {PROFILE.languages.join(', ')} · Interests: {PROFILE.interests.join(', ')}
            </p>
          </div>

          <div className="mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category}>
                <h4 className="font-display text-base font-semibold text-ink-primary">
                  {group.category}
                </h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-line bg-surface px-2.5 py-1 text-xs text-ink-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
