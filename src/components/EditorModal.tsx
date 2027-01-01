import { FormEvent, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import {
  CATEGORY_META,
  DiscoveryCategory,
  DiscoveryProject,
} from '../types/discovery';

interface EditorModalProps {
  existing: DiscoveryProject | null;
  prefill?: { title: string; description: string; websiteUrl: string } | null;
  onSave: (project: DiscoveryProject) => void;
  onClose: () => void;
}

function deriveTagline(description: string): string {
  const cleaned = description.trim().replace(/\s+/g, ' ');
  const firstSentence = cleaned.split(/(?<=[.!?])\s+/)[0] ?? cleaned;
  return firstSentence.length > 110
    ? `${firstSentence.slice(0, 107).trimEnd()}...`
    : firstSentence;
}

function normalizeUrlInput(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function EditorModal({ existing, prefill, onSave, onClose }: EditorModalProps) {
  const [title, setTitle] = useState(existing?.title ?? prefill?.title ?? '');
  const [description, setDescription] = useState(
    existing?.description ?? prefill?.description ?? ''
  );
  const [category, setCategory] = useState<DiscoveryCategory>(
    existing?.category ?? DiscoveryCategory.AI_GENERATIVE
  );
  const [websiteUrl, setWebsiteUrl] = useState(
    existing?.websiteUrl ?? prefill?.websiteUrl ?? ''
  );
  const [tagsRaw, setTagsRaw] = useState(existing?.techStack.join(', ') ?? '');

  // Optional extra details
  const [showMore, setShowMore] = useState(Boolean(existing));
  const [tagline, setTagline] = useState(existing?.tagline ?? '');
  const [maintainer, setMaintainer] = useState(existing?.maintainer ?? '');
  const [license, setLicense] = useState(existing?.license ?? 'MIT');
  const [repositoryUrl, setRepositoryUrl] = useState(existing?.repositoryUrl ?? '');
  const [highlightsRaw, setHighlightsRaw] = useState(
    existing?.highlights.join('\n') ?? ''
  );
  const [isBookmarked, setIsBookmarked] = useState(existing?.isBookmarked ?? false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const titleInputRef = useRef<HTMLInputElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    titleInputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  function isValidWebUrl(value: string): boolean {
    const normalized = normalizeUrlInput(value);
    if (!normalized) return true;
    try {
      const parsed = new URL(normalized);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (title.trim().length < 2) {
      nextErrors.title = 'Enter a project name (at least 2 characters).';
    }
    if (description.trim().length < 10) {
      nextErrors.description = 'Add a short description (at least 10 characters).';
    }
    if (!category) {
      nextErrors.category = 'Select a category.';
    }
    if (!isValidWebUrl(websiteUrl)) {
      nextErrors.websiteUrl = 'Enter a valid website URL (e.g. https://example.com).';
    }
    if (!isValidWebUrl(repositoryUrl)) {
      nextErrors.repositoryUrl = 'Enter a valid repository URL (e.g. https://github.com/org/repo).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.repositoryUrl) {
        setShowMore(true);
      }
      scrollBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const now = Date.now();
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();
    const cleanTagline = tagline.trim() || deriveTagline(cleanDescription);
    const cleanWebsiteUrl = normalizeUrlInput(websiteUrl);
    const cleanRepoUrl = normalizeUrlInput(repositoryUrl);

    const slug =
      existing?.id ??
      `${cleanTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || 'discovery'}-${now.toString(36)}`;

    onSave({
      id: slug,
      title: cleanTitle,
      tagline: cleanTagline,
      category,
      description: cleanDescription,
      maintainer: maintainer.trim() || 'Independent',
      license: license.trim() || 'Apache-2.0',
      repositoryUrl: cleanRepoUrl,
      websiteUrl: cleanWebsiteUrl,
      techStack: Array.from(
        new Set(
          tagsRaw
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean)
        )
      ),
      highlights: highlightsRaw
        .split('\n')
        .map((line) => line.replace(/^[-•]\s*/, '').trim())
        .filter(Boolean),
      isBookmarked,
      isFeatured: existing?.isFeatured ?? false,
      isUserCreated: existing ? Boolean(existing.isUserCreated) : true,
      imageUrl: existing?.imageUrl,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    });
  }

  const inputClass =
    'w-full rounded-xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] px-3.5 py-2.5 text-sm text-[#373B2C] dark:text-[#ECEAD9] placeholder:text-[#5C614D]/70 dark:placeholder:text-[#B6B5A3]/60 focus:border-[#858B58] dark:focus:border-[#A9B176] focus:outline-none';

  const errorInputClass =
    'w-full rounded-xl border border-[#9F3E32] dark:border-[#EA8A7C] bg-white dark:bg-[#1F221A] px-3.5 py-2.5 text-sm text-[#373B2C] dark:text-[#ECEAD9] placeholder:text-[#5C614D]/70 dark:placeholder:text-[#B6B5A3]/60 focus:border-[#9F3E32] focus:outline-none';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={existing ? 'Edit discovery' : 'Add discovery'}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-xl max-h-[94dvh] sm:max-h-[90vh] flex-col rounded-t-3xl sm:rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-[#F7F5E8] dark:bg-[#161812] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between border-b border-[#D5D7C6] dark:border-[#383C2E] bg-[#F7F5E8] dark:bg-[#161812] px-5 sm:px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
              {existing ? 'Edit discovery' : 'Add discovery'}
            </h2>
            <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
              Fields marked with * are required
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-[#5C614D] dark:text-[#B6B5A3] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 min-h-0 flex-col" noValidate>
          <div
            ref={scrollBodyRef}
            className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5"
          >
            {Object.values(errors).some(Boolean) && (
              <p
                role="alert"
                className="rounded-xl border border-[#9F3E32]/35 bg-[#9F3E32]/10 px-3.5 py-2.5 text-xs font-medium text-[#9F3E32] dark:text-[#EA8A7C]"
              >
                Please fix the highlighted fields below before saving.
              </p>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="discovery-title"
                className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]"
              >
                Project name *
              </label>
              <input
                ref={titleInputRef}
                id="discovery-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
                }}
                placeholder="e.g. DuckDB"
                aria-invalid={Boolean(errors.title)}
                className={errors.title ? errorInputClass : inputClass}
              />
              {errors.title && (
                <p className="text-xs text-[#9F3E32] dark:text-[#EA8A7C]">{errors.title}</p>
              )}
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]">
                Category *
              </span>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_META.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setCategory(cat.id);
                        if (errors.category) setErrors((prev) => ({ ...prev, category: '' }));
                      }}
                      aria-pressed={active}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9] border border-[#858B58]/50 dark:border-[#A9B176]/60'
                          : 'border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] text-[#5C614D] dark:text-[#B6B5A3] hover:text-[#373B2C] dark:hover:text-[#ECEAD9]'
                      }`}
                    >
                      {cat.displayName}
                    </button>
                  );
                })}
              </div>
              {errors.category && (
                <p className="text-xs text-[#9F3E32] dark:text-[#EA8A7C]">{errors.category}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="discovery-description"
                className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]"
              >
                Description *
              </label>
              <textarea
                id="discovery-description"
                rows={4}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (errors.description) {
                    setErrors((prev) => ({ ...prev, description: '' }));
                  }
                }}
                placeholder="Describe what this project does and why it stands out."
                aria-invalid={Boolean(errors.description)}
                className={errors.description ? errorInputClass : inputClass}
              />
              {errors.description && (
                <p className="text-xs text-[#9F3E32] dark:text-[#EA8A7C]">
                  {errors.description}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="discovery-website"
                className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]"
              >
                Website URL
              </label>
              <input
                id="discovery-website"
                type="url"
                inputMode="url"
                value={websiteUrl}
                onChange={(e) => {
                  setWebsiteUrl(e.target.value);
                  if (errors.websiteUrl) {
                    setErrors((prev) => ({ ...prev, websiteUrl: '' }));
                  }
                }}
                placeholder="https://duckdb.org"
                aria-invalid={Boolean(errors.websiteUrl)}
                className={errors.websiteUrl ? errorInputClass : inputClass}
              />
              {errors.websiteUrl && (
                <p className="text-xs text-[#9F3E32] dark:text-[#EA8A7C]">
                  {errors.websiteUrl}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="discovery-tags"
                className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]"
              >
                Tags
              </label>
              <input
                id="discovery-tags"
                type="text"
                value={tagsRaw}
                onChange={(e) => setTagsRaw(e.target.value)}
                placeholder="Kotlin, Jetpack Compose, SQL (comma separated)"
                className={inputClass}
              />
            </div>

            <label className="flex items-center justify-between rounded-xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] px-4 py-3 cursor-pointer min-h-[52px]">
              <div>
                <p className="text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]">
                  Save to bookmarks
                </p>
                <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
                  Pin this project in your Bookmarks tab
                </p>
              </div>
              <input
                type="checkbox"
                checked={isBookmarked}
                onChange={(e) => setIsBookmarked(e.target.checked)}
                className="h-5 w-5 accent-[#858B58]"
              />
            </label>

            <div className="border-t border-[#D5D7C6] dark:border-[#383C2E] pt-3">
              <button
                type="button"
                onClick={() => setShowMore((prev) => !prev)}
                className="flex w-full items-center justify-between py-1.5 text-sm font-medium text-[#5C614D] dark:text-[#B6B5A3] hover:text-[#373B2C] dark:hover:text-[#ECEAD9] cursor-pointer"
              >
                <span>Optional details (summary, maintainer, repository)</span>
                {showMore ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              {showMore && (
                <div className="mt-4 space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="discovery-tagline"
                      className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]"
                    >
                      One-line summary
                    </label>
                    <input
                      id="discovery-tagline"
                      type="text"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      placeholder="Auto-generated from description if left blank"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="discovery-maintainer"
                        className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]"
                      >
                        Maintainer
                      </label>
                      <input
                        id="discovery-maintainer"
                        type="text"
                        value={maintainer}
                        onChange={(e) => setMaintainer(e.target.value)}
                        placeholder="Organization or author"
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="discovery-license"
                        className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]"
                      >
                        License
                      </label>
                      <input
                        id="discovery-license"
                        type="text"
                        value={license}
                        onChange={(e) => setLicense(e.target.value)}
                        placeholder="MIT, Apache-2.0"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="discovery-repo"
                      className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]"
                    >
                      Repository URL
                    </label>
                    <input
                      id="discovery-repo"
                      type="url"
                      inputMode="url"
                      value={repositoryUrl}
                      onChange={(e) => {
                        setRepositoryUrl(e.target.value);
                        if (errors.repositoryUrl) {
                          setErrors((prev) => ({ ...prev, repositoryUrl: '' }));
                        }
                      }}
                      placeholder="https://github.com/..."
                      className={errors.repositoryUrl ? errorInputClass : inputClass}
                    />
                    {errors.repositoryUrl && (
                      <p className="text-xs text-[#9F3E32] dark:text-[#EA8A7C]">
                        {errors.repositoryUrl}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="discovery-highlights"
                      className="block text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]"
                    >
                      Key highlights (one per line)
                    </label>
                    <textarea
                      id="discovery-highlights"
                      rows={3}
                      value={highlightsRaw}
                      onChange={(e) => setHighlightsRaw(e.target.value)}
                      placeholder={'Works completely offline\nMinimal dependency footprint'}
                      className={inputClass}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sticky mobile-friendly footer */}
          <div className="shrink-0 flex items-center justify-end gap-3 border-t border-[#D5D7C6] dark:border-[#383C2E] bg-[#F7F5E8] dark:bg-[#161812] px-5 sm:px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl border border-[#D5D7C6] dark:border-[#383C2E] px-4 py-2.5 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] flex-1 sm:flex-none rounded-xl bg-[#858B58] dark:bg-[#A9B176] px-6 py-2.5 text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] dark:hover:bg-[#BCC38C] transition-colors cursor-pointer"
            >
              {existing ? 'Save changes' : 'Save discovery'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
