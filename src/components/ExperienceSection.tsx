import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EASE = [0.22, 1, 0.36, 1] as const;

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Experience &amp; Education
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Hands-on across{' '}
                <span className="font-serif font-normal italic text-ink-secondary">
                  AI, web &amp; forensics
                </span>
                <span className="text-accent">.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Three technical internships spanning enterprise POS engineering, applied LLM
                chatbots, corporate web launches, and DFIR incident response—alongside a strong
                academic foundation in Artificial Intelligence.
              </p>

              {/* Education Card */}
              <SpotlightCard className="mt-8 p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                    <GraduationCap className="h-4 w-4" />
                    Education
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-white">
                    CGPA {EDUCATION.cgpa}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{EDUCATION.institution}</h3>
                <p className="mt-1 text-sm text-ink-secondary">{EDUCATION.degree}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{EDUCATION.department}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[11px] text-ink-muted">
                  <span>{EDUCATION.period}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {EDUCATION.location}
                  </span>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* Right Timeline Column */}
          <div className="space-y-5 lg:col-span-7">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.07, ease: EASE }}
              >
                <SpotlightCard className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-accent/25 bg-accent/[0.08] px-3 py-1 font-mono text-[11px] text-accent">
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {exp.company}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-ink-secondary">{exp.role}</p>
                  </div>

                  <ul className="mt-4 space-y-2.5 border-t border-white/[0.07] pt-4">
                    {exp.achievements.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.08] bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                      >
                        {tech}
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
