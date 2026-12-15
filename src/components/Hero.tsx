import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section className="pb-20 pt-14 sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 lg:pt-4">
            <p className="font-mono text-[13px] text-ink-muted">
              {PROFILE.location} · Open to AI Automation &amp; Full-Stack roles
            </p>

            <h1 className="mt-5 font-display text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink-primary sm:text-[3.35rem] lg:text-[3.65rem]">
              I build multi-agent AI workflows and full-stack web software.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-ink-secondary sm:text-[17px]">
              I’m <span className="font-medium text-ink-primary">{PROFILE.name}</span>.{' '}
              {PROFILE.bio}
            </p>

            {/* One primary action button + quiet secondary text links */}
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                View selected work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-primary"
              >
                Download CV
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
              </a>
            </div>

            {/* Quiet Direct Links */}
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-ink-secondary">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-ink-primary"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-ink-primary"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-[13px] transition-colors hover:text-ink-primary"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right Portrait Column — clean photo, zero pasted overlay pills */}
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="overflow-hidden rounded-lg border border-line bg-surface">
                <img
                  src={PROFILE.portraitPath}
                  alt={PROFILE.name}
                  className="aspect-[4/4.7] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs text-ink-muted">
                <span>
                  {EDUCATION.degree} · {EDUCATION.institution}
                </span>
                <span className="shrink-0 font-mono text-ink-secondary">
                  CGPA {EDUCATION.cgpa}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
