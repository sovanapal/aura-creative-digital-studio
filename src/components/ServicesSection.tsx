import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onInquireService: (serviceTitle: string) => void;
}

/**
 * Expandable editorial services list. Clicking any row reveals its deliverables,
 * typical timeline, and a direct button to inquire about that discipline.
 */
export function ServicesSection({ onInquireService }: ServicesSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  return (
    <section
      id="services"
      className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28 scroll-mt-16"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Title Block */}
        <Reveal className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <p className="text-sm font-medium text-[#595E36]">
            What I explore
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-[#373B2C] leading-[1.12] md:text-[2.6rem]">
            Design and code working in harmony.
          </h2>
          <p className="mt-5 max-w-[38ch] text-base leading-[1.68] text-[#5A5F4C]">
            I enjoy blending visual thinking, modern frontend development, and
            curious experimentation with AI and open-source tools.
          </p>
        </Reveal>

        {/* Right Interactive Accordion List */}
        <Reveal delay={90} className="lg:col-span-8 border-t border-[#D5D7C6]">
          {SERVICES.map((service, index) => {
            const isOpen = expandedIndex === index;
            const panelId = `service-panel-${service.number}`;

            return (
              <div
                key={service.number}
                className="border-b border-[#D5D7C6] transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedIndex(isOpen ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-6 py-7 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58]"
                >
                  <div className="flex items-baseline gap-5 md:gap-8">
                    <span className="font-display text-sm text-[#595E36] tabular-nums shrink-0">
                      {service.number}
                    </span>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-[#373B2C] transition-colors group-hover:text-[#595E36] md:text-[1.85rem]">
                      {service.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#373B2C] bg-[#373B2C] text-[#F7F5E8]'
                        : 'border-[#D5D7C6] text-[#373B2C] group-hover:border-[#373B2C]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-8 pl-0 sm:pl-12 md:pl-14 pr-2 animate-aura-fade-up"
                  >
                    <p className="max-w-[58ch] text-base leading-[1.7] text-[#5A5F4C]">
                      {service.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-baseline gap-2.5 text-sm text-[#373B2C]"
                        >
                          <span
                            aria-hidden="true"
                            className="text-[#595E36] shrink-0"
                          >
                            –
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-end gap-4 border-t border-[#D5D7C6]/70 pt-5">
                      <button
                        type="button"
                        onClick={() => onInquireService(service.title)}
                        className="studio-link-underline inline-flex items-center gap-2 text-sm font-medium text-[#373B2C] hover:text-[#595E36] transition-colors cursor-pointer"
                      >
                        Start a conversation about this
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
