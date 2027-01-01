import { useMemo, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { CATEGORY_META, DiscoveryCategory, DiscoveryProject } from '../types/discovery';
import { DiscoveryCard } from './DiscoveryCard';

interface BookmarksViewProps {
  projects: DiscoveryProject[];
  onOpenProject: (project: DiscoveryProject) => void;
  onToggleBookmark: (id: string) => void;
  onBrowseExplore: () => void;
}

export function BookmarksView({
  projects,
  onOpenProject,
  onToggleBookmark,
  onBrowseExplore,
}: BookmarksViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<DiscoveryCategory | null>(null);

  const bookmarked = useMemo(
    () => projects.filter((item) => item.isBookmarked),
    [projects]
  );

  const visible = useMemo(
    () =>
      selectedCategory
        ? bookmarked.filter((item) => item.category === selectedCategory)
        : bookmarked,
    [bookmarked, selectedCategory]
  );

  return (
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-8 sm:pt-10 pb-24 md:pb-16 space-y-6">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
          Bookmarks
        </h1>
        <p className="mt-1 text-sm text-[#5C614D] dark:text-[#B6B5A3] tabular-nums">
          {bookmarked.length} saved offline for quick reference
        </p>
      </div>

      {bookmarked.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedCategory === null
                ? 'bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9]'
                : 'border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] text-[#5C614D] dark:text-[#B6B5A3]'
            }`}
          >
            All ({bookmarked.length})
          </button>
          {CATEGORY_META.map((cat) => {
            const count = bookmarked.filter((p) => p.category === cat.id).length;
            if (count === 0) return null;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(active ? null : cat.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9]'
                    : 'border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] text-[#5C614D] dark:text-[#B6B5A3]'
                }`}
              >
                {cat.displayName} ({count})
              </button>
            );
          })}
        </div>
      )}

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] px-6 py-16 text-center">
          <Bookmark className="mx-auto h-9 w-9 text-[#858B58] dark:text-[#A9B176]" strokeWidth={1.6} />
          <h2 className="mt-4 font-display text-2xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
            {bookmarked.length === 0 ? 'No bookmarks yet' : 'Nothing saved in this category'}
          </h2>
          <p className="mt-2 text-sm text-[#5C614D] dark:text-[#B6B5A3] max-w-md mx-auto">
            {bookmarked.length === 0
              ? 'Save any AI tool, open-source project, or creative framework to keep it close for offline reading.'
              : 'Pick another category filter to view your remaining bookmarked discoveries.'}
          </p>
          <button
            type="button"
            onClick={() => (bookmarked.length === 0 ? onBrowseExplore() : setSelectedCategory(null))}
            className="mt-6 rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-5 py-2.5 text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] transition-colors cursor-pointer"
          >
            {bookmarked.length === 0 ? 'Explore discoveries' : 'Show all bookmarks'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((project) => (
            <DiscoveryCard
              key={project.id}
              project={project}
              showThumbnail={Boolean(project.imageUrl)}
              onSelect={onOpenProject}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      )}
    </div>
  );
}
