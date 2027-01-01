import { MARQUEE_ITEMS } from '../data/studioData';

/**
 * Quiet editorial ribbon divider highlighting core studio disciplines.
 * Pauses gracefully when the user prefers reduced motion.
 */
export function MarqueeStrip() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Studio disciplines"
      className="group w-full overflow-hidden border-y border-[#D5D7C6] bg-[#EFECE0]/60 py-4"
    >
      <div className="flex w-max animate-aura-marquee group-hover:[animation-play-state:paused] items-center gap-10 whitespace-nowrap">
        {repeatedItems.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-10">
            <span className="font-display text-base italic text-[#373B2C] md:text-lg">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="text-sm text-[#595E36]"
            >
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
