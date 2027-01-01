import { ArrowRight } from 'lucide-react';
import { CREATOR_PROFILE, FOCUS_PILLARS, STUDIO_MEDIA } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { StudioSeal } from './StudioSeal';
import { Reveal } from './Reveal';

/**
 * Split-screen editorial hero introducing Sovana Pal,
 * framed alongside bespoke abstract olive-cream artwork and rotating seal.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="mx-auto max-w-[1280px] px-6 pt-8 pb-16 md:px-10 md:pt-12 md:pb-24 overflow-x-clip"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Creator Identity & Tagline */}
        <div className="flex flex-col justify-between lg:col-span-7 animate-aura-fade-up">
          <div className="pt-2 lg:pt-6">
            <p className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#595E36]">
              <span className="font-medium text-[#373B2C]">
                {CREATOR_PROFILE.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{CREATOR_PROFILE.shortRole}</span>
            </p>

            <h1
              className="font-display font-medium tracking-[-0.03em] text-[#373B2C] leading-[1.03]"
              style={{ fontSize: 'clamp(2.55rem, 5.2vw, 4.7rem)' }}
            >
              Code is my canvas.{' '}
              <span className="italic font-normal text-[#595E36]">
                Creativity is my signature.
              </span>
            </h1>

            <p className="mt-7 max-w-[54ch] text-base leading-[1.7] text-[#5A5F4C] md:text-lg">
              {CREATOR_PROFILE.intro}
            </p>

            <p className="mt-4 text-xs text-[#595E36]">
              {CREATOR_PROFILE.identityLine}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 lg:mt-12">
            <a
              href="#work"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#373B2C] px-7 py-3 text-sm font-medium text-[#F7F5E8] transition-all duration-200 hover:bg-[#595E36] hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58]"
            >
              Explore projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#about"
              className="studio-link-underline inline-flex min-h-[44px] items-center text-sm font-medium text-[#373B2C] hover:text-[#595E36] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#858B58]"
            >
              About {CREATOR_PROFILE.name}
            </a>
          </div>

          {/* Mobile/Small Tablet inline seal note */}
          <div className="mt-10 flex items-center gap-4 border-t border-[#D5D7C6]/80 pt-6 sm:hidden">
            <StudioSeal className="h-20 w-20 shrink-0" />
            <p className="text-xs leading-[1.6] text-[#5A5F4C]">
              {CREATOR_PROFILE.name} — {CREATOR_PROFILE.shortRole}.
            </p>
          </div>
        </div>

        {/* Right Column: Gallery-Framed Bespoke Abstract Artwork + Seal */}
        <figure className="relative flex flex-col lg:col-span-5 animate-aura-fade-up [animation-delay:120ms]">
          <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none lg:pl-5">
            {/* Delicate offset hairline silhouette behind the artwork */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 sm:left-8 rounded-2xl border border-[#858B58]/45"
            />

            {/* Primary gallery plate frame honoring the artwork's full 3:4 proportions */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D5D7C6]/80 bg-[#EFECE0] aspect-[3/4] w-full shadow-sm">
              <SafeImage
                src={STUDIO_MEDIA.hero.src}
                alt={STUDIO_MEDIA.hero.alt}
                fallbackLabel="AURA Artwork"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>

            {/* Original Rotating Studio Seal anchored along the lower edge */}
            <StudioSeal className="hidden sm:flex absolute -bottom-7 -left-4 md:-left-7 z-10" />
          </div>

          <figcaption className="mt-4 text-right text-xs text-[#5A5F4C] sm:mt-10">
            {STUDIO_MEDIA.hero.caption}
          </figcaption>
        </figure>
      </div>

      {/* Full-width Focus Pillars Row (no invented metrics) */}
      <Reveal delay={80}>
        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#D5D7C6] pt-8 md:mt-20 md:grid-cols-4 md:gap-10">
          {FOCUS_PILLARS.map((item) => (
            <div key={item.value} className="flex flex-col">
              <dt className="order-2 mt-1.5 text-sm text-[#5A5F4C]">
                {item.label}
              </dt>
              <dd className="order-1 font-display text-2xl font-medium tracking-tight text-[#373B2C] md:text-3xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
