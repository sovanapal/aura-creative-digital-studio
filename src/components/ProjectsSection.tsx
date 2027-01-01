import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CREATOR_CONTACT,
  EDITABLE_PROJECTS,
  PROJECT_ARTWORKS,
  ProjectItem,
} from '../data/studioData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  updated_at: string;
  fork: boolean;
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem, list: ProjectItem[]) => void;
}

function formatRepoTitle(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Featured projects showcase that automatically loads public repositories from
 * github.com/sovanapal when available, falling back cleanly to EDITABLE_PROJECTS.
 */
export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [projects, setProjects] = useState<ProjectItem[]>(EDITABLE_PROJECTS);
  const [loading, setLoading] = useState<boolean>(true);
  const [sourceNote, setSourceNote] = useState<'github' | 'editable'>('editable');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubProjects() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${CREATOR_CONTACT.githubUsername}/repos?sort=updated&per_page=8`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('GitHub API unavailable');
        }

        const repos: GitHubRepo[] = await response.json();
        const originalRepos = repos.filter((repo) => !repo.fork);
        const chosenRepos = (originalRepos.length > 0 ? originalRepos : repos).slice(
          0,
          6
        );

        if (chosenRepos.length > 0) {
          const mapped: ProjectItem[] = chosenRepos.map((repo, index) => {
            const artwork = PROJECT_ARTWORKS[index % PROJECT_ARTWORKS.length];
            const year = repo.updated_at
              ? String(new Date(repo.updated_at).getFullYear())
              : '2027';
            const category = repo.language || 'Open Source';
            const topics =
              repo.topics && repo.topics.length > 0
                ? repo.topics.slice(0, 4)
                : [category, 'GitHub Repository'];

            return {
              id: `gh-${repo.id}`,
              title: formatRepoTitle(repo.name),
              category,
              year,
              image: artwork.src,
              imageAlt: artwork.alt,
              medium: artwork.medium,
              summary:
                repo.description?.trim() ||
                'Public repository on GitHub. Open to view source code and updates.',
              details: topics,
              repoUrl: repo.html_url,
              liveUrl:
                repo.homepage && repo.homepage.trim().startsWith('http')
                  ? repo.homepage.trim()
                  : undefined,
              sourceLabel: 'GitHub Repository',
            };
          });

          setProjects(mapped);
          setSourceNote('github');
        }
      } catch {
        // Silently keep the editable local project list when offline or rate-limited.
      } finally {
        setLoading(false);
      }
    }

    loadGitHubProjects();
    return () => controller.abort();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return unique.length > 1 ? ['All', ...unique] : ['All'];
  }, [projects]);

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="work"
      className="bg-[#EFECE0]/65 border-y border-[#D5D7C6] scroll-mt-16"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28">
        {/* Section Header + Filter Controls */}
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-[#595E36]">
                {sourceNote === 'github' ? 'Public repositories' : 'Selected work'}
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-[#373B2C] leading-[1.1] md:text-[2.75rem]">
                Featured projects
              </h2>
            </div>

            {categories.length > 1 ? (
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1 rounded-full border border-[#D5D7C6] bg-[#F7F5E8] p-1 self-start md:self-auto"
              >
                {categories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58] ${
                        isActive
                          ? 'bg-[#373B2C] text-[#F7F5E8]'
                          : 'text-[#5A5F4C] hover:text-[#373B2C]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            ) : (
              <a
                href={CREATOR_CONTACT.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="studio-link-underline inline-flex items-center gap-1.5 text-sm font-medium text-[#373B2C] hover:text-[#595E36] transition-colors self-start md:self-auto"
              >
                github.com/{CREATOR_CONTACT.githubUsername}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </Reveal>

        {/* Loading Notice */}
        {loading && (
          <p className="mt-8 text-xs text-[#5A5F4C]">
            Checking GitHub for public repositories...
          </p>
        )}

        {/* Editorial Project Grid */}
        <div
          key={`${activeCategory}-${projects.length}`}
          className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-12 animate-aura-fade-up"
        >
          {visibleProjects.map((project, index) => {
            const isSingleResult = visibleProjects.length === 1;
            const projectNumber = String(
              projects.findIndex((p) => p.id === project.id) + 1
            ).padStart(2, '0');

            if (isSingleResult) {
              return (
                <article key={project.id} className="group md:col-span-12">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, visibleProjects)}
                    className="grid w-full grid-cols-1 items-center gap-8 text-left md:grid-cols-12 md:gap-12 rounded-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#858B58]"
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-[#D5D7C6]/80 bg-[#EFECE0] aspect-[4/3] md:col-span-7 md:h-[420px] md:aspect-auto w-full">
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackLabel={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#373B2C]/65 via-[#373B2C]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-7"
                      >
                        <span className="font-display italic text-lg text-[#F7F5E8] translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                          View project details
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#595E36]">
                        <span className="font-display font-medium text-[#373B2C] tabular-nums">
                          Plate {projectNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#373B2C] transition-colors group-hover:text-[#595E36] md:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-1.5 text-xs italic text-[#5A5F4C]">
                        {project.medium}
                      </p>

                      <p className="mt-4 max-w-[46ch] text-base leading-[1.7] text-[#5A5F4C]">
                        {project.summary}
                      </p>

                      <p className="mt-4 text-xs text-[#5A5F4C]">
                        {project.details.join(' · ')}
                      </p>

                      <span className="mt-7 inline-flex items-center gap-2.5 text-sm font-medium text-[#373B2C] transition-colors group-hover:text-[#595E36]">
                        Open details
                        <span
                          aria-hidden="true"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5D7C6] transition-all duration-200 group-hover:border-[#373B2C] group-hover:bg-[#373B2C] group-hover:text-[#F7F5E8]"
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </span>
                    </div>
                  </button>
                </article>
              );
            }

            const isWideCard =
              activeCategory === 'All' &&
              visibleProjects.length >= 3 &&
              index % 3 === 0;
            const desktopSpan =
              activeCategory === 'All' && visibleProjects.length >= 3
                ? isWideCard
                  ? 'md:col-span-7'
                  : 'md:col-span-5'
                : 'md:col-span-6';

            const frameShapeClass =
              index % 4 === 1 && activeCategory === 'All'
                ? 'rounded-t-[3.5rem] rounded-b-2xl'
                : 'rounded-2xl border border-[#D5D7C6]/80';

            return (
              <Reveal
                key={project.id}
                delay={index % 2 === 1 ? 90 : 0}
                className={desktopSpan}
              >
                <article className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, visibleProjects)}
                    className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#858B58] rounded-2xl cursor-pointer"
                  >
                    <div
                      className={`relative overflow-hidden bg-[#EFECE0] aspect-[4/3] md:aspect-auto md:h-[340px] lg:h-[420px] w-full ${frameShapeClass}`}
                    >
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackLabel={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#373B2C]/70 via-[#373B2C]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end justify-between p-6"
                      >
                        <span className="font-display italic text-lg text-[#F7F5E8] translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                          View details
                        </span>
                        <span className="text-xs text-[#DDE2C8] translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                          {project.medium}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#595E36]">
                          <span className="font-display font-medium text-[#373B2C] tabular-nums">
                            Plate {projectNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-[#373B2C] transition-colors group-hover:text-[#595E36] md:text-[1.75rem]">
                          {project.title}
                        </h3>

                        <p className="mt-2 max-w-[52ch] text-sm leading-[1.65] text-[#5A5F4C]">
                          {project.summary}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="mt-5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D5D7C6] text-[#373B2C] transition-all duration-200 group-hover:border-[#373B2C] group-hover:bg-[#373B2C] group-hover:text-[#F7F5E8]"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Quiet note linking directly to GitHub */}
        <Reveal delay={80}>
          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#D5D7C6] pt-6 text-xs text-[#5A5F4C] sm:flex-row sm:items-center">
            <p>
              {sourceNote === 'github'
                ? 'Synced live from public GitHub repositories.'
                : 'Add more projects anytime in src/data/studioData.ts, or push public repositories to GitHub to display them here automatically.'}
            </p>
            <a
              href={CREATOR_CONTACT.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="studio-link-underline inline-flex items-center gap-1.5 font-medium text-[#373B2C] hover:text-[#595E36] transition-colors shrink-0"
            >
              Browse all on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
