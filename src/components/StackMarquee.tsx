import React from 'react';
import { STACK_MARQUEE } from '../data/portfolioData';

export const StackMarquee: React.FC = () => {
  const items = [...STACK_MARQUEE, ...STACK_MARQUEE];

  return (
    <div className="border-y border-white/[0.06] bg-[#0D0D10]/70 py-4">
      <div
        className="marquee-track relative mx-auto max-w-6xl overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {items.map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="flex items-center gap-8 font-mono text-xs tracking-wide text-ink-secondary/80 transition-colors hover:text-white"
            >
              <span>{tech}</span>
              <span className="h-1 w-1 rounded-full bg-accent/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
