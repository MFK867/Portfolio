import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { SpotlightCard } from './SpotlightCard';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Multi-Agent',
  'Full-Stack & Systems',
  'Security & Research',
];

const EASE = [0.22, 1, 0.36, 1] as const;

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Selected Work
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Case studies{' '}
              <span className="font-serif font-normal italic text-ink-secondary">
                built for production
              </span>
              <span className="text-accent">.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex shrink-0 flex-wrap gap-1 rounded-2xl border border-white/[0.08] bg-surface p-1.5 lg:flex-nowrap">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-ink-secondary hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-white/[0.1]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: index * 0.05, ease: EASE }}
            >
              <SpotlightCard
                onClick={() => onSelectProject(project)}
                className="group flex h-full cursor-pointer flex-col p-4 sm:p-5"
              >
                {/* Visual Frame */}
                <ProjectVisual type={project.visualType} compact />

                {/* Card Meta */}
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                    <div className="flex items-center gap-2">
                      <span className="text-accent">{project.number}</span>
                      <span>·</span>
                      <span>{project.category}</span>
                    </div>
                    <span>{project.year}</span>
                  </div>

                  <div className="mt-2.5 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-accent">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-ink-muted">{project.client}</p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-ink-secondary transition-all duration-300 group-hover:border-accent/50 group-hover:bg-accent group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/[0.06] bg-canvas/80 p-3">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono text-xs font-semibold text-white">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-[10px] text-ink-muted">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.07] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="rounded-full border border-white/[0.07] px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
