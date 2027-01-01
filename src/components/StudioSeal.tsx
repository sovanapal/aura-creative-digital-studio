import { useId } from 'react';

/**
 * Original custom SVG studio seal for AURA.
 * Rotates slowly around an olive sprig mark to lend a tactile print-stamp feel.
 * Animation pauses automatically when reduced motion is preferred.
 */
interface StudioSealProps {
  className?: string;
}

export function StudioSeal({ className = '' }: StudioSealProps) {
  const pathId = useId();

  return (
    <div
      aria-hidden="true"
      className={`relative flex h-24 w-24 items-center justify-center rounded-full border border-[#D5D7C6] bg-[#F7F5E8] shadow-sm md:h-28 md:w-28 ${className}`}
    >
      {/* Slowly rotating circular wordmark ring */}
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full animate-aura-spin-slow text-[#373B2C]"
      >
        <defs>
          <path
            id={pathId}
            d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.8"
          fontWeight="500"
          letterSpacing="2.4"
          className="font-sans uppercase"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            AURA · SOVANA PAL · CREATIVE DEV ·
          </textPath>
        </text>
      </svg>

      {/* Stationary minimalist botanical olive sprig in the center */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="absolute h-8 w-8 text-[#595E36]"
      >
        <path
          d="M18 29V9"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M18 22C13.8 21.6 11.4 18.8 11 15.2C14.7 15.4 17.5 17.8 18 22Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M18 17.5C22.2 17.1 24.6 14.3 25 10.7C21.3 10.9 18.5 13.3 18 17.5Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M18 11.5C15.9 9.2 15.9 6.6 18 4.8C20.1 6.6 20.1 9.2 18 11.5Z"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
