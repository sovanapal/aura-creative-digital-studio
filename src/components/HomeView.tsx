import { useState } from 'react';
import { ArrowRight, Bookmark, Mail } from 'lucide-react';
import {
  CATEGORY_LABEL_MAP,
  CATEGORY_META,
  DiscoveryCategory,
  DiscoveryProject,
} from '../types/discovery';
import { DiscoveryCard } from './DiscoveryCard';

interface HomeViewProps {
  projects: DiscoveryProject[];
  onOpenProject: (project: DiscoveryProject) => void;
  onOpenCategory: (category: DiscoveryCategory) => void;
  onOpenExplore: () => void;
  onOpenAndroidCode: () => void;
  onOpenGmail: () => void;
  onAddDiscovery: () => void;
  onToggleBookmark: (id: string) => void;
  onEditProject: (project: DiscoveryProject) => void;
  onDeleteProject: (project: DiscoveryProject) => void;
}

export function HomeView({
  projects,
  onOpenProject,
  onOpenCategory,
  onOpenExplore,
  onOpenAndroidCode,
  onOpenGmail,
  onAddDiscovery,
  onToggleBookmark,
  onEditProject,
  onDeleteProject,
}: HomeViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const userCreated = [...projects]
    .filter((item) => item.isUserCreated)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  const featured = projects.find((item) => item.isFeatured) ?? projects[0];
  const recent = [...projects]
    .filter((item) => item.id !== featured?.id && !item.isUserCreated)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 6);
  const bookmarkedCount = projects.filter((item) => item.isBookmarked).length;

  return (
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-10 sm:pt-12 pb-24 md:pb-16 space-y-14">
      <section className="space-y-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#5C614D] dark:text-[#B6B5A3]">
            Kotlin · Jetpack Compose · Material 3
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight leading-[1.08] text-[#373B2C] dark:text-[#ECEAD9]">
            A calm index for technology worth building with.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#5C614D] dark:text-[#B6B5A3] max-w-2xl">
            Curate AI tools, open-source libraries, creative frameworks, and developer utilities in an offline-first olive and cream Android workspace.
          </p>
        </div>

        <div className="border-y border-[#D5D7C6] dark:border-[#383C2E] py-5 grid grid-cols-3 gap-6 max-w-2xl">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums text-[#373B2C] dark:text-[#ECEAD9]">
              {projects.length}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#5C614D] dark:text-[#B6B5A3]">
              Discoveries
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums text-[#373B2C] dark:text-[#ECEAD9]">
              {bookmarkedCount}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#5C614D] dark:text-[#B6B5A3]">
              Bookmarked
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums text-[#373B2C] dark:text-[#ECEAD9]">
              {CATEGORY_META.length}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#5C614D] dark:text-[#B6B5A3]">
              Categories
            </p>
          </div>
        </div>

        {featured && (
          <div className="grid lg:grid-cols-12 items-stretch rounded-2xl overflow-hidden border border-[#D5D7C6] dark:border-[#383C2E] bg-[#DDE2C8]/55 dark:bg-[#24281C]">
            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#373B2C]/80 dark:text-[#DCE0C7]">
                    Featured · {CATEGORY_LABEL_MAP[featured.category]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(featured.id)}
                    aria-label={featured.isBookmarked ? 'Remove bookmark' : 'Bookmark featured project'}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-[#373B2C] dark:text-[#ECEAD9] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Bookmark
                      className="h-[18px] w-[18px]"
                      fill={featured.isBookmarked ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight text-[#373B2C] dark:text-[#ECEAD9]">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#373B2C]/85 dark:text-[#D5D6C3]">
                  {featured.tagline}
                </p>
                <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
                  {featured.maintainer} · {featured.license} · {featured.techStack.slice(0, 3).join(', ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenProject(featured)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#373B2C] dark:bg-[#A9B176] px-5 py-2.5 text-sm font-medium text-[#F7F5E8] dark:text-[#1D2011] hover:bg-[#494E3B] dark:hover:bg-[#BCC38C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Open details
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenAndroidCode}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#373B2C]/25 dark:border-[#ECEAD9]/25 px-4 py-2.5 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Android source
                </button>
                <button
                  type="button"
                  onClick={onOpenGmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#373B2C]/25 dark:border-[#ECEAD9]/25 px-4 py-2.5 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4" />
                  Gmail
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[260px] lg:min-h-[360px] bg-[#EFECE0] dark:bg-[#282B21]">
              {featured.imageUrl && !heroImgFailed ? (
                <img
                  src={featured.imageUrl}
                  alt={`${featured.title} editorial illustration`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-10 text-center">
                  <span className="font-display text-3xl text-[#373B2C]/60 dark:text-[#ECEAD9]/60">
                    {featured.title}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {userCreated.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4 border-b border-[#D5D7C6] dark:border-[#383C2E] pb-3">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
              Your discoveries
            </h2>
            <button
              type="button"
              onClick={onAddDiscovery}
              className="text-sm font-medium text-[#6D7344] dark:text-[#A9B176] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add another
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {userCreated.map((project) => (
              <DiscoveryCard
                key={project.id}
                project={project}
                onSelect={onOpenProject}
                onToggleBookmark={onToggleBookmark}
                onEdit={onEditProject}
                onDelete={onDeleteProject}
              />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4 border-b border-[#D5D7C6] dark:border-[#383C2E] pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
            Categories
          </h2>
          <button
            type="button"
            onClick={onOpenExplore}
            className="text-sm font-medium text-[#6D7344] dark:text-[#A9B176] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore all
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORY_META.map((cat) => {
            const count = projects.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onOpenCategory(cat.id)}
                className="group rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] p-5 text-left hover:border-[#858B58] dark:hover:border-[#A9B176] transition-colors cursor-pointer flex flex-col justify-between gap-5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#373B2C] dark:text-[#ECEAD9] group-hover:text-[#6D7344] dark:group-hover:text-[#C5CC93] transition-colors">
                    {cat.displayName}
                  </h3>
                  <span className="text-sm tabular-nums text-[#5C614D] dark:text-[#B6B5A3]">
                    {count}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#5C614D] dark:text-[#B6B5A3]">
                  {cat.shortDescription}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4 border-b border-[#D5D7C6] dark:border-[#383C2E] pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
            Recently curated
          </h2>
          <button
            type="button"
            onClick={onOpenExplore}
            className="text-sm font-medium text-[#6D7344] dark:text-[#A9B176] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View directory
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {recent.map((project, index) => (
            <DiscoveryCard
              key={project.id}
              project={project}
              showThumbnail={index < 3 && Boolean(project.imageUrl)}
              onSelect={onOpenProject}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
