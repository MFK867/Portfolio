import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Eye, ShieldCheck, Workflow } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const ICON_MAP: Record<ServiceItem['icon'], React.ReactNode> = {
  workflow: <Workflow className="h-5 w-5 text-accent" />,
  code: <Code2 className="h-5 w-5 text-accent" />,
  eye: <Eye className="h-5 w-5 text-accent" />,
  shield: <ShieldCheck className="h-5 w-5 text-accent" />,
};

const EASE = [0.22, 1, 0.36, 1] as const;

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Capabilities
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            How I help teams{' '}
            <span className="font-serif font-normal italic text-ink-secondary">
              ship faster &amp; smarter
            </span>
            <span className="text-accent">.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Focused on reliable AI orchestration, clean full-stack architecture, and measurable
            production performance—not throwaway demos.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: EASE }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/[0.08]">
                      {ICON_MAP[service.icon]}
                    </div>
                    <span className="font-mono text-xs text-ink-muted">{service.number}</span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-white/[0.07] pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs text-ink-secondary"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
