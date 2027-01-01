import { useMemo } from 'react';
import { Search, SearchX, X } from 'lucide-react';
import {
  CATEGORY_LABEL_MAP,
  CATEGORY_META,
  DiscoveryCategory,
  DiscoveryProject,
  SortOrder,
} from '../types/discovery';
import { DiscoveryCard } from './DiscoveryCard';
import { DetailPanel } from './DetailPanel';

interface ExploreViewProps {
  projects: DiscoveryProject[];
  query: string;
  selectedCategory: DiscoveryCategory | null;
  sortOrder: SortOrder;
  selectedProjectId: string | null;
  onQueryChange: (value: string) => void;
  onSelectCategory: (category: DiscoveryCategory | null) => void;
  onSelectSort: (order: SortOrder) => void;
  onClearFilters: () => void;
  onSelectProject: (project: DiscoveryProject) => void;
  onToggleBookmark: (id: string) => void;
  onEditProject: (project: DiscoveryProject) => void;
  onDeleteProject: (project: DiscoveryProject) => void;
  onShareGmail: (project: DiscoveryProject) => void;
}

export function ExploreView({
  projects,
  query,
  selectedCategory,
  sortOrder,
  selectedProjectId,
  onQueryChange,
  onSelectCategory,
  onSelectSort,
  onClearFilters,
  onSelectProject,
  onToggleBookmark,
  onEditProject,
  onDeleteProject,
  onShareGmail,
}: ExploreViewProps) {
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = projects.filter((project) => {
      const matchesCat = !selectedCategory || project.category === selectedCategory;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.maintainer.toLowerCase().includes(q) ||
        CATEGORY_LABEL_MAP[project.category].toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });

    if (sortOrder === SortOrder.TITLE) {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortOrder === SortOrder.BOOKMARKED_FIRST) {
      return [...list].sort((a, b) => {
        if (a.isBookmarked !== b.isBookmarked) return a.isBookmarked ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      });
    }
    return [...list].sort((a, b) => b.updatedAt - a.updatedAt);
  }, [projects, query, selectedCategory, sortOrder]);

  const activeDesktopProject =
    filtered.find((p) => p.id === selectedProjectId) ?? filtered[0] ?? null;

  return (
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-8 sm:pt-10 pb-24 md:pb-16 space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
              Search discoveries
            </h1>
            <p className="mt-1 text-sm text-[#5C614D] dark:text-[#B6B5A3] tabular-nums">
              Showing {filtered.length} of {projects.length} discoveries
            </p>
          </div>

          <label className="flex items-center gap-2 text-sm text-[#5C614D] dark:text-[#B6B5A3]">
            <span>Sort</span>
            <select
              value={sortOrder}
              onChange={(e) => onSelectSort(e.target.value as SortOrder)}
              className="rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] px-3 py-2 text-sm text-[#373B2C] dark:text-[#ECEAD9] focus-visible:outline-2 focus-visible:outline-[#858B58]"
            >
              <option value={SortOrder.NEWEST}>Newest first</option>
              <option value={SortOrder.TITLE}>Alphabetical</option>
              <option value={SortOrder.BOOKMARKED_FIRST}>Bookmarked first</option>
            </select>
          </label>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#5C614D] dark:text-[#B6B5A3]" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search projects, tech stacks, or maintainers..."
            aria-label="Search discoveries"
            className="w-full rounded-xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] py-3 pl-11 pr-11 text-sm text-[#373B2C] dark:text-[#ECEAD9] placeholder:text-[#5C614D]/75 dark:placeholder:text-[#B6B5A3]/70 focus:border-[#858B58] dark:focus:border-[#A9B176] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#5C614D] dark:text-[#B6B5A3] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedCategory === null
                ? 'bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9]'
                : 'border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] text-[#5C614D] dark:text-[#B6B5A3] hover:text-[#373B2C] dark:hover:text-[#ECEAD9]'
            }`}
          >
            All
          </button>
          {CATEGORY_META.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(active ? null : cat.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9]'
                    : 'border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] text-[#5C614D] dark:text-[#B6B5A3] hover:text-[#373B2C] dark:hover:text-[#ECEAD9]'
                }`}
              >
                {cat.displayName}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] px-6 py-16 text-center">
          <SearchX className="mx-auto h-9 w-9 text-[#858B58] dark:text-[#A9B176]" strokeWidth={1.6} />
          <h2 className="mt-4 font-display text-2xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
            No matching discoveries
          </h2>
          <p className="mt-2 text-sm text-[#5C614D] dark:text-[#B6B5A3]">
            Try a different keyword or clear the active category filter.
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-6 rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-5 py-2.5 text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            {filtered.map((project) => (
              <DiscoveryCard
                key={project.id}
                project={project}
                isSelected={activeDesktopProject?.id === project.id}
                onSelect={onSelectProject}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>

          <div className="hidden lg:block lg:col-span-7 sticky top-24">
            {activeDesktopProject && (
              <div className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] overflow-hidden">
                <DetailPanel
                  project={activeDesktopProject}
                  onToggleBookmark={() => onToggleBookmark(activeDesktopProject.id)}
                  onEdit={() => onEditProject(activeDesktopProject)}
                  onDelete={() => onDeleteProject(activeDesktopProject)}
                  onShareGmail={() => onShareGmail(activeDesktopProject)}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
