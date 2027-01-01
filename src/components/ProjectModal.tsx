import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  projectNumber?: number;
  totalProjects?: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: (projectTitle: string) => void;
}

/**
 * Full-focus editorial viewer opened when clicking any project card.
 * Displays real details, optional GitHub/demo links, and keyboard navigation.
 */
export function ProjectModal({
  project,
  projectNumber,
  totalProjects,
  onClose,
  onPrev,
  onNext,
  onInquire,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#373B2C]/70 backdrop-blur-sm p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#F7F5E8] text-[#373B2C] shadow-2xl animate-aura-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D5D7C6] bg-[#F7F5E8]/95 px-6 py-4 backdrop-blur-sm md:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5F4C]">
            {projectNumber !== undefined && totalProjects !== undefined && (
              <>
                <span className="font-medium text-[#373B2C] tabular-nums">
                  {String(projectNumber).padStart(2, '0')} /{' '}
                  {String(totalProjects).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D5D7C6] text-[#373B2C] hover:bg-[#EFECE0] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-10">
          <h3 className="font-display text-3xl font-medium tracking-tight text-[#373B2C] md:text-5xl">
            {project.title}
          </h3>
          {project.sourceLabel && (
            <p className="mt-2 text-sm text-[#595E36]">{project.sourceLabel}</p>
          )}

          <figure className="mt-7">
            <div className="overflow-hidden rounded-2xl border border-[#D5D7C6]/80 bg-[#EFECE0] aspect-[4/3]">
              <SafeImage
                src={project.image}
                alt={project.imageAlt}
                fallbackLabel={project.title}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs italic text-[#5A5F4C]">
              {project.medium} — Editorial plate artwork
            </figcaption>
          </figure>

          <p className="mt-8 text-lg leading-[1.65] text-[#373B2C] max-w-[65ch]">
            {project.summary}
          </p>

          <div className="mt-8 border-t border-[#D5D7C6] pt-6">
            <h4 className="text-sm font-semibold text-[#373B2C]">
              Focus &amp; stack
            </h4>
            <p className="mt-2 text-sm text-[#5A5F4C]">
              {project.details.join(' · ')}
            </p>
          </div>

          {(project.repoUrl || project.liveUrl) && (
            <div className="mt-6 flex flex-wrap items-center gap-5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="studio-link-underline inline-flex items-center gap-1.5 text-sm font-medium text-[#373B2C] hover:text-[#595E36] transition-colors"
                >
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="studio-link-underline inline-flex items-center gap-1.5 text-sm font-medium text-[#373B2C] hover:text-[#595E36] transition-colors"
                >
                  Visit live site
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {/* Modal Navigation Footer */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#D5D7C6] pt-6">
            {totalProjects && totalProjects > 1 ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D5D7C6] px-4 py-2 text-sm font-medium text-[#373B2C] hover:bg-[#EFECE0] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D5D7C6] px-4 py-2 text-sm font-medium text-[#373B2C] hover:bg-[#EFECE0] transition-colors cursor-pointer"
                >
                  Next
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={() => onInquire(project.title)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#373B2C] px-6 py-2.5 text-sm font-medium text-[#F7F5E8] hover:bg-[#595E36] transition-colors cursor-pointer"
            >
              Ask about this project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
