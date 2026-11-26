import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/85 p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-[#0E0E11] text-zinc-950 dark:text-[#F4F4F5] rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="text-xs text-zinc-600 dark:text-zinc-400 font-medium flex items-center gap-2">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white hover:bg-[#2563EB] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#3B82F6]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 bg-zinc-100 dark:bg-zinc-900 aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
            <ResilientImage
              src={project.imageUrl}
              alt={`${project.title} full view`}
              fallbackTitle={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2
                id="project-modal-title"
                className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white"
              >
                {project.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.description}
              </p>

              <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="text-xs font-mono text-zinc-600 dark:text-zinc-400">Deliverables</h3>
                <p className="mt-2 text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-relaxed">
                  {project.deliverables.join(' · ')}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800">
              <h3 className="text-xs font-mono text-zinc-600 dark:text-zinc-400">Measured Outcome</h3>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                {project.outcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
