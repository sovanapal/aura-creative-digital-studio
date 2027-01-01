import { useState } from 'react';
import { Bookmark, ExternalLink, Mail, Pencil, Trash2, X } from 'lucide-react';
import { CATEGORY_LABEL_MAP, DiscoveryProject } from '../types/discovery';

interface DetailPanelProps {
  project: DiscoveryProject;
  onToggleBookmark: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onShareGmail?: () => void;
  onClose?: () => void;
}

export function DetailPanel({
  project,
  onToggleBookmark,
  onEdit,
  onDelete,
  onShareGmail,
  onClose,
}: DetailPanelProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="flex flex-col">
      {project.imageUrl && !imgFailed && (
        <div className="relative aspect-[16/8] w-full bg-[#EFECE0] dark:bg-[#282B21]">
          <img
            src={project.imageUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail view"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#161812]/65 text-[#F7F5E8] hover:bg-[#161812]/85 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
              {[
                CATEGORY_LABEL_MAP[project.category],
                project.maintainer,
                project.license,
                project.isUserCreated ? 'Added by you' : null,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-[#373B2C] dark:text-[#ECEAD9]">
              {project.title}
            </h2>
            <p className="text-base leading-relaxed text-[#5C614D] dark:text-[#B6B5A3]">
              {project.tagline}
            </p>
          </div>

          {onClose && (!project.imageUrl || imgFailed) && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail view"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#5C614D] dark:text-[#B6B5A3] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              project.isBookmarked
                ? 'bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9]'
                : 'border border-[#D5D7C6] dark:border-[#383C2E] bg-transparent text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21]'
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={project.isBookmarked ? 'currentColor' : 'none'}
            />
            {project.isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>

          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-4 py-2 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>

          {onShareGmail && (
            <button
              type="button"
              onClick={onShareGmail}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-4 py-2 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4" />
              Share via Gmail
            </button>
          )}

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-4 py-2 text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] dark:hover:bg-[#BCC38C] transition-colors whitespace-nowrap shrink-0"
            >
              Repository
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {project.websiteUrl && project.websiteUrl !== project.repositoryUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-medium text-[#6D7344] dark:text-[#A9B176] hover:underline whitespace-nowrap shrink-0"
            >
              Website
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="border-t border-[#D5D7C6] dark:border-[#383C2E] pt-6 space-y-2">
          <h3 className="text-sm font-semibold text-[#373B2C] dark:text-[#ECEAD9]">
            Overview
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#5C614D] dark:text-[#B6B5A3]">
            {project.description}
          </p>
        </div>

        {project.highlights.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold text-[#373B2C] dark:text-[#ECEAD9]">
              Key highlights
            </h3>
            <ul className="space-y-2">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#373B2C] dark:text-[#ECEAD9]"
                >
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#858B58] dark:bg-[#A9B176]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.techStack.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#373B2C] dark:text-[#ECEAD9]">
              Technology stack
            </h3>
            <p className="text-sm text-[#5C614D] dark:text-[#B6B5A3]">
              {project.techStack.join(' · ')}
            </p>
          </div>
        )}

        <div className="border-t border-[#D5D7C6] dark:border-[#383C2E] pt-4">
          {confirmDelete ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#373B2C] dark:text-[#ECEAD9]">
                Remove <strong>{project.title}</strong> from your local library?
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-3 py-1.5 text-xs font-medium text-[#373B2C] dark:text-[#ECEAD9] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmDelete(false);
                    onDelete();
                  }}
                  className="rounded-lg bg-[#9F3E32] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#843228] cursor-pointer"
                >
                  Confirm delete
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9F3E32] dark:text-[#EA8A7C] hover:underline cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete discovery
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
