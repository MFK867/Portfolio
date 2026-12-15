import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div onClick={onClose} className="fixed inset-0 bg-black/80" />

      <div className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-line bg-surface p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-ink-muted">
              {project.number} · {project.category} · {project.year}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-primary sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line text-ink-secondary transition-colors hover:border-white/30 hover:text-ink-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectVisual type={project.visualType} />
        </div>

        <div className="mt-6 grid grid-cols-1 divide-y divide-line rounded-md border border-line bg-canvas sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {project.metrics.map((m) => (
            <div key={m.label} className="p-4">
              <div className="text-xs text-ink-muted">{m.label}</div>
              <div className="mt-1 font-mono text-sm font-medium text-ink-primary">{m.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 border-b border-line pb-5 text-sm text-ink-secondary">
          <span>
            <span className="text-ink-muted">Role:</span> {project.role}
          </span>
          <span>
            <span className="text-ink-muted">Context:</span> {project.client}
          </span>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold text-ink-primary">Problem</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.challenge}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink-primary">What I built</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.solution}</p>
          </div>
        </div>

        <div className="mt-6 border-t border-line pt-6">
          <h4 className="text-sm font-semibold text-ink-primary">Key details</h4>
          <ul className="mt-3 space-y-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                <span className="mt-2 h-1 w-1 shrink-0 bg-ink-muted" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <div className="font-mono text-xs text-ink-muted">{project.stack.join(' · ')}</div>

          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-ink-secondary underline decoration-line underline-offset-4 transition-colors hover:text-ink-primary"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Visit live site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
