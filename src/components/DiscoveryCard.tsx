import { useState } from 'react';
import { Bookmark, Pencil, Trash2 } from 'lucide-react';
import { CATEGORY_LABEL_MAP, DiscoveryProject } from '../types/discovery';

interface DiscoveryCardProps {
  project: DiscoveryProject;
  isSelected?: boolean;
  showThumbnail?: boolean;
  onSelect: (project: DiscoveryProject) => void;
  onToggleBookmark: (id: string) => void;
  onEdit?: (project: DiscoveryProject) => void;
  onDelete?: (project: DiscoveryProject) => void;
}

export function DiscoveryCard({
  project,
  isSelected = false,
  showThumbnail = false,
  onSelect,
  onToggleBookmark,
  onEdit,
  onDelete,
}: DiscoveryCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`group rounded-2xl border transition-colors duration-150 ${
        isSelected
          ? 'border-[#858B58] dark:border-[#A9B176] bg-[#DDE2C8]/45 dark:bg-[#313626]/70'
          : 'border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] hover:border-[#858B58]/60 dark:hover:border-[#A9B176]/60'
      }`}
    >
      {showThumbnail && project.imageUrl && !imgFailed && (
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="block w-full overflow-hidden rounded-t-2xl aspect-[16/10] bg-[#EFECE0] dark:bg-[#282B21] cursor-pointer"
        >
          <img
            src={project.imageUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </button>
      )}

      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58]"
          >
            <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3] truncate">
              {[
                CATEGORY_LABEL_MAP[project.category],
                project.license,
                project.isUserCreated ? 'Added by you' : null,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-medium leading-snug text-[#373B2C] dark:text-[#ECEAD9] group-hover:text-[#6D7344] dark:group-hover:text-[#C5CC93] transition-colors truncate">
              {project.title}
            </h3>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(project.id);
            }}
            aria-label={
              project.isBookmarked
                ? `Remove ${project.title} from bookmarks`
                : `Bookmark ${project.title}`
            }
            aria-pressed={project.isBookmarked}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58] ${
              project.isBookmarked
                ? 'bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9]'
                : 'text-[#5C614D] dark:text-[#B6B5A3] hover:bg-[#EFECE0] dark:hover:bg-[#282B21]'
            }`}
          >
            <Bookmark
              className="h-[18px] w-[18px]"
              fill={project.isBookmarked ? 'currentColor' : 'none'}
              strokeWidth={1.8}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58]"
        >
          <p className="text-sm leading-relaxed text-[#5C614D] dark:text-[#B6B5A3] line-clamp-2">
            {project.tagline}
          </p>
          <p className="mt-3 text-xs text-[#5C614D]/85 dark:text-[#B6B5A3]/80 truncate">
            {[project.maintainer, ...project.techStack.slice(0, 3)].join(' · ')}
          </p>
        </button>

        {(onEdit || onDelete) && (
          <div className="pt-2 border-t border-[#D5D7C6]/70 dark:border-[#383C2E] flex items-center gap-4">
            {onEdit && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(project);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C614D] dark:text-[#B6B5A3] hover:text-[#373B2C] dark:hover:text-[#ECEAD9] cursor-pointer py-1"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(project);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9F3E32] dark:text-[#EA8A7C] hover:underline cursor-pointer py-1"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
