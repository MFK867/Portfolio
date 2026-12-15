import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

const CATEGORIES: ProjectCategory[] = ['All', 'AI & Automation', 'Full-Stack', 'Security'];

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
    <section id="work" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[13px] text-ink-muted">01 / Selected work</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-4xl">
              Systems built and shipped
            </h2>
          </div>

          <div className="flex flex-wrap gap-1 border-b border-line pb-1">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-elevated font-medium text-ink-primary'
                      : 'text-ink-muted hover:text-ink-primary'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group flex cursor-pointer flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-white/25"
            >
              <ProjectVisual type={project.visualType} compact />

              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                  <span>
                    {project.number} · {project.category}
                  </span>
                  <span>{project.year}</span>
                </div>

                <div className="mt-2.5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-ink-primary transition-colors group-hover:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-ink-muted">{project.client}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-primary" />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{project.summary}</p>

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono text-xs font-medium text-ink-primary">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[11px] text-ink-muted">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 border-t border-line pt-3 font-mono text-[11px] text-ink-muted">
                  {project.stack.slice(0, 5).join(' · ')}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
