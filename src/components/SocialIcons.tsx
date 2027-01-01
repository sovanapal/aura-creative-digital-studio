/**
 * Minimal, crisp inline SVG icons for GitHub and Threads.
 * Keeps social icons consistent with AURA's editorial stroke weight.
 */
interface IconProps {
  className?: string;
}

export function GitHubIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ThreadsIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 12a7 7 0 1 0-2.1 5" />
      <path d="M15.5 11.5c0-2.2-1.4-3.5-3.4-3.5-1.9 0-3.2 1-3.5 2.5" />
      <path d="M15.5 11.5v1.6c0 1.4.8 2.4 2 2.4 1.3 0 2.1-1.3 2.1-3.5" />
      <path d="M15.5 13c-.6 1.5-2 2.5-3.8 2.5-2 0-3.2-1.1-3.2-2.6 0-1.6 1.4-2.7 3.6-2.7 1.2 0 2.4.3 3.4.9" />
    </svg>
  );
}
