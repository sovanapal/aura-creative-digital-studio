/**
 * Minimal abstract editorial divider featuring a fine olive arc and horizon rule.
 * Used as a quiet visual signature echoing AURA's bespoke studio artworks.
 */
interface ArtDividerProps {
  className?: string;
}

export function ArtDivider({ className = '' }: ArtDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center gap-6 ${className}`}
    >
      <div className="h-px flex-1 bg-[#D5D7C6]" />
      <svg
        viewBox="0 0 64 24"
        fill="none"
        className="h-5 w-14 shrink-0 text-[#595E36]"
      >
        <path
          d="M4 18C18 4 46 4 60 18"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="14" r="2.75" fill="#858B58" />
      </svg>
      <div className="h-px flex-1 bg-[#D5D7C6]" />
    </div>
  );
}
