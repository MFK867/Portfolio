import React from 'react';
import { CAPABILITIES } from '../data/portfolioData';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[13px] text-ink-muted">02 / Capabilities</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-4xl">
            What I work on
          </h2>
        </div>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {CAPABILITIES.map((row) => (
            <div
              key={row.number}
              className="grid gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="font-mono text-xs text-ink-muted md:col-span-1">{row.number}</div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink-primary md:col-span-4">
                {row.title}
              </h3>
              <div className="md:col-span-7">
                <p className="text-sm leading-relaxed text-ink-secondary">{row.detail}</p>
                <p className="mt-2.5 font-mono text-xs text-ink-muted">{row.tools}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
