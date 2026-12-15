import React from 'react';
import { EDUCATION, EXPERIENCES } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Sticky Summary & Education */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-[13px] text-ink-muted">03 / Experience</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-4xl">
                Internships &amp; education
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                Three internships across enterprise POS engineering, web portals, AI chatbots, and
                digital forensics alongside my BS in Artificial Intelligence.
              </p>

              <div className="mt-8 border-t border-line pt-6">
                <p className="font-mono text-xs text-ink-muted">Education · {EDUCATION.period}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink-primary">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">{EDUCATION.degree}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{EDUCATION.department}</p>
                <p className="mt-3 font-mono text-xs text-ink-primary">
                  CGPA {EDUCATION.cgpa} · {EDUCATION.location}
                </p>
              </div>
            </div>
          </div>

          {/* Right Open Typographic Timeline */}
          <div className="divide-y divide-line border-t border-line lg:col-span-8 lg:border-t-0">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={exp.id}
                className={idx === 0 ? 'pb-8 pt-8 lg:pt-0' : 'py-8'}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-ink-primary">
                    {exp.company}
                  </h3>
                  <span className="font-mono text-xs text-ink-muted">{exp.period}</span>
                </div>

                <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-sm text-ink-secondary">
                  <span>{exp.role}</span>
                  <span className="text-xs text-ink-muted">{exp.location}</span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.achievements.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span className="mt-2.5 h-1 w-1 shrink-0 bg-ink-muted" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-xs text-ink-muted">{exp.stack.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
