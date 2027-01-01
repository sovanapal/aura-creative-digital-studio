import { Camera, Mail } from 'lucide-react';
import {
  CREATOR_CONTACT,
  CREATOR_PROFILE,
  STUDIO_MEDIA,
} from '../data/studioData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';
import { ArtDivider } from './ArtDivider';
import { GitHubIcon, ThreadsIcon } from './SocialIcons';

/**
 * About section featuring Sovana Pal's editorial creator profile card
 * (with editable portrait photo placeholder), tagline, introduction,
 * technical skills index, and areas of interest.
 */
export function AboutSection() {
  const hasAvatar = CREATOR_PROFILE.avatarUrl.trim().length > 0;

  return (
    <section
      id="about"
      className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28 scroll-mt-16"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Creator Profile Card + Bespoke Collage */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
          <Reveal>
            <div className="rounded-2xl border border-[#D5D7C6] bg-[#EFECE0]/55 p-6 md:p-7">
              {/* Editable Photo Placeholder or Real Portrait */}
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:flex-col lg:items-start">
                <div className="relative shrink-0">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 -left-2 right-2 bottom-2 rounded-2xl border border-[#858B58]/40"
                  />
                  {hasAvatar ? (
                    <div className="relative h-28 w-28 overflow-hidden rounded-2xl border border-[#D5D7C6] bg-[#E5E7D6] md:h-32 md:w-32">
                      <SafeImage
                        src={CREATOR_PROFILE.avatarUrl}
                        alt={CREATOR_PROFILE.avatarAlt}
                        fallbackLabel={CREATOR_PROFILE.initials}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      role="img"
                      aria-label="Editable portrait placeholder for Sovana Pal"
                      className="relative flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-dashed border-[#858B58]/70 bg-[#E5E7D6]/75 text-[#373B2C] md:h-32 md:w-32"
                    >
                      <span className="font-display text-3xl font-medium tracking-tight text-[#373B2C]">
                        {CREATOR_PROFILE.initials}
                      </span>
                      <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[#595E36]">
                        <Camera className="h-3 w-3" aria-hidden="true" />
                        Add photo
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-[#373B2C]">
                    {CREATOR_PROFILE.name}
                  </h3>
                  <p className="mt-1 text-xs leading-[1.6] text-[#595E36]">
                    {CREATOR_PROFILE.identityLine}
                  </p>
                  <p className="mt-2.5 font-display text-sm italic text-[#373B2C]/90">
                    “{CREATOR_PROFILE.tagline}”
                  </p>
                </div>
              </div>

              {!hasAvatar && (
                <p className="mt-5 text-[11px] text-[#5A5F4C]">
                  Replace this portrait placeholder anytime via{' '}
                  <span className="font-mono text-[#373B2C]">avatarUrl</span> in{' '}
                  <span className="font-mono text-[#373B2C]">
                    src/data/studioData.ts
                  </span>
                  .
                </p>
              )}

              {/* Quick clickable profile links */}
              <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#D5D7C6] pt-4 text-xs font-medium text-[#373B2C]">
                <a
                  href={CREATOR_CONTACT.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#595E36]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{CREATOR_CONTACT.githubLabel}</span>
                </a>

                <a
                  href={CREATOR_CONTACT.threadsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#595E36]"
                >
                  <ThreadsIcon className="h-4 w-4" />
                  <span>{CREATOR_CONTACT.threadsLabel}</span>
                </a>

                <a
                  href={CREATOR_CONTACT.emailHref}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#595E36]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Bespoke Abstract Cut-Paper Collage */}
          <Reveal delay={80}>
            <figure>
              <div className="overflow-hidden rounded-2xl border border-[#D5D7C6]/80 bg-[#EFECE0] aspect-[4/3]">
                <SafeImage
                  src={STUDIO_MEDIA.about.src}
                  alt={STUDIO_MEDIA.about.alt}
                  fallbackLabel="AURA Studio Collage"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#5A5F4C]">
                {STUDIO_MEDIA.about.caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Right Column: Biography, Technical Skills & Interests */}
        <div className="lg:col-span-7">
          <Reveal delay={60}>
            <p className="text-sm font-medium text-[#595E36]">
              About {CREATOR_PROFILE.name}
            </p>

            <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-[#373B2C] leading-[1.12] md:text-[2.75rem]">
              {CREATOR_PROFILE.tagline}
            </h2>

            <div className="mt-7 space-y-5 text-base leading-[1.72] text-[#5A5F4C] max-w-[62ch]">
              {CREATOR_PROFILE.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Technical Skills Section (Clean unboxed editorial layout) */}
          <Reveal delay={90}>
            <ArtDivider className="mt-12" />
            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-[#595E36]">
                Technical skills
              </p>
              <p className="text-xs text-[#5A5F4C]">
                {CREATOR_PROFILE.allSkills.length} core areas
              </p>
            </div>

            <div className="mt-4 border-t border-[#D5D7C6]">
              {CREATOR_PROFILE.skillGroups.map((group) => (
                <div
                  key={group.number}
                  className="grid grid-cols-1 gap-2 border-b border-[#D5D7C6] py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-display text-sm text-[#595E36] tabular-nums sm:col-span-1">
                    {group.number}
                  </span>
                  <h3 className="font-display text-xl font-medium text-[#373B2C] sm:col-span-5">
                    {group.label}
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#373B2C] sm:col-span-6">
                    {group.items.join('  ·  ')}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-[1.8] text-[#5A5F4C]">
              Full toolkit: {CREATOR_PROFILE.allSkills.join(' · ')}
            </p>
          </Reveal>

          {/* Areas of Interest */}
          <Reveal delay={110}>
            <p className="mt-12 text-sm font-medium text-[#595E36]">
              Areas of interest
            </p>
          </Reveal>

          <div className="mt-4 border-t border-[#D5D7C6]">
            {CREATOR_PROFILE.interests.map((interest, index) => (
              <Reveal key={interest.number} delay={index * 45}>
                <div className="grid grid-cols-1 gap-2 border-b border-[#D5D7C6] py-5 sm:grid-cols-12 sm:gap-6">
                  <span className="font-display text-sm text-[#595E36] tabular-nums sm:col-span-1">
                    {interest.number}
                  </span>
                  <h3 className="font-display text-xl font-medium text-[#373B2C] sm:col-span-5">
                    {interest.title}
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#5A5F4C] sm:col-span-6">
                    {interest.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
