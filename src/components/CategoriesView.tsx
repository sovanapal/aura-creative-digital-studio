import { ArrowRight } from 'lucide-react';
import {
  CATEGORY_META,
  DiscoveryCategory,
  DiscoveryProject,
} from '../types/discovery';

interface CategoriesViewProps {
  projects: DiscoveryProject[];
  onSelectCategory: (category: DiscoveryCategory) => void;
  onOpenProject: (project: DiscoveryProject) => void;
}

export function CategoriesView({
  projects,
  onSelectCategory,
  onOpenProject,
}: CategoriesViewProps) {
  return (
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-8 sm:pt-10 pb-24 md:pb-16 space-y-8">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
          Explore categories
        </h1>
        <p className="mt-1.5 text-sm text-[#5C614D] dark:text-[#B6B5A3] tabular-nums">
          {CATEGORY_META.length} curated collections across {projects.length} discoveries
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CATEGORY_META.map((cat) => {
          const items = projects.filter((project) => project.category === cat.id);
          return (
            <section
              key={cat.id}
              className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
                      {cat.displayName}
                    </h2>
                    <p className="mt-1 text-sm text-[#5C614D] dark:text-[#B6B5A3]">
                      {cat.shortDescription}
                    </p>
                  </div>
                  <span className="font-display text-2xl font-medium tabular-nums text-[#858B58] dark:text-[#A9B176] shrink-0">
                    {items.length}
                  </span>
                </div>

                {items.length > 0 && (
                  <div className="divide-y divide-[#D5D7C6] dark:divide-[#383C2E] border-t border-[#D5D7C6] dark:border-[#383C2E]">
                    {items.slice(0, 3).map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="w-full py-3 flex items-center justify-between gap-3 text-left group cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] group-hover:text-[#6D7344] dark:group-hover:text-[#C5CC93] transition-colors truncate">
                            {project.title}
                          </p>
                          <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3] truncate">
                            {project.maintainer} · {project.license}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#5C614D] dark:text-[#B6B5A3] group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="text-sm font-medium text-[#6D7344] dark:text-[#A9B176] hover:underline cursor-pointer"
                >
                  Filter in Search
                </button>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
