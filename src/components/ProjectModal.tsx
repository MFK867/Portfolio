import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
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

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#111114] p-6 shadow-[0_32px_100px_rgba(0,0,0,0.8)] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-secondary">
                  <span className="text-accent">CASE {project.number}</span>
                  <span>/</span>
                  <span>{project.category}</span>
                  <span>/</span>
                  <span>{project.year}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary transition-colors hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual Showcase */}
            <div className="mt-6">
              <ProjectVisual type={project.visualType} />
            </div>

            {/* Meta Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.08] bg-canvas p-4 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {m.label}
                  </div>
                  <div className="mt-1 font-mono text-base font-semibold text-white">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Role & Client */}
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-b border-white/[0.07] pb-5 text-xs text-ink-secondary">
              <span>
                <strong className="font-medium text-white">Role:</strong> {project.role}
              </span>
              <span>
                <strong className="font-medium text-white">Context:</strong> {project.client}
              </span>
            </div>

            {/* Challenge & Solution */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  The Challenge
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-2xl border border-accent/20 bg-accent/[0.04] p-4">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Architecture &amp; Execution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-primary/90">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Engineering Highlights */}
            <div className="mt-6">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Key Engineering Outcomes
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack & Links */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    Visit Live
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
