import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/studioData';
import { Reveal } from './Reveal';

/**
 * Editorial four-step design process section with interactive phase selection
 * so visitors can explore how AURA guides a project from listening to launch.
 */
export function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState<number>(0);
  const currentStep = PROCESS_STEPS[selectedStep];

  const handleStepChange = (delta: -1 | 1) => {
    setSelectedStep(
      (prev) => (prev + delta + PROCESS_STEPS.length) % PROCESS_STEPS.length
    );
  };

  return (
    <section
      id="process"
      className="bg-[#EFECE0]/65 border-t border-[#D5D7C6] scroll-mt-16"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#595E36]">How I create</p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-[#373B2C] leading-[1.12] md:text-[2.75rem]">
                A thoughtful rhythm from initial idea to working code.
              </h2>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto">
              <button
                type="button"
                onClick={() => handleStepChange(-1)}
                aria-label="Previous process stage"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D5D7C6] bg-[#F7F5E8] text-[#373B2C] transition-colors hover:border-[#373B2C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStepChange(1)}
                aria-label="Next process stage"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D5D7C6] bg-[#F7F5E8] text-[#373B2C] transition-colors hover:border-[#373B2C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Interactive 4-Column Step Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {PROCESS_STEPS.map((step, index) => {
            const isSelected = selectedStep === index;

            return (
              <Reveal key={step.number} delay={index * 65} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelectedStep(index)}
                  aria-pressed={isSelected}
                  className={`flex h-full w-full flex-col justify-between rounded-2xl border p-7 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58] ${
                    isSelected
                      ? 'border-[#373B2C] bg-[#F7F5E8] shadow-sm -translate-y-1'
                      : 'border-[#D5D7C6] bg-transparent hover:border-[#858B58] hover:bg-[#F7F5E8]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#595E36]">
                      <span className="font-display text-lg font-medium text-[#373B2C] tabular-nums">
                        {step.number}
                      </span>
                      <span>{step.subtitle}</span>
                    </div>

                    <h3 className="mt-8 font-display text-2xl font-medium tracking-tight text-[#373B2C]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.68] text-[#5A5F4C]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#D5D7C6] pt-4">
                    <span className="block text-xs text-[#5A5F4C]">
                      Key outcome
                    </span>
                    <span className="mt-1 block text-sm font-medium text-[#373B2C]">
                      {step.output}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Quiet Progress Line & Active Stage Summary */}
        <div
          key={currentStep.number}
          className="mt-10 border-t border-[#D5D7C6] pt-6 animate-aura-fade-up"
        >
          <div className="mb-5 h-0.5 w-full overflow-hidden rounded-full bg-[#D5D7C6]">
            <div
              className="h-full bg-[#858B58] transition-all duration-300 ease-out"
              style={{
                width: `${((selectedStep + 1) / PROCESS_STEPS.length) * 100}%`,
              }}
            />
          </div>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
            <p className="text-sm text-[#373B2C]">
              <span className="font-display font-medium tabular-nums mr-2 text-[#595E36]">
                Stage {currentStep.number} of 0{PROCESS_STEPS.length}
              </span>
              {currentStep.title} — {currentStep.output}
            </p>
            <span className="text-xs text-[#5A5F4C] shrink-0">
              {currentStep.subtitle}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
