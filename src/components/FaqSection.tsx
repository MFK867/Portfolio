import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/portfolioData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[13px] text-ink-muted">05 / Questions</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-4xl">
              Common questions
            </h2>
          </div>

          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-base font-medium text-ink-primary sm:text-lg">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-ink-muted">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-ink-secondary">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
