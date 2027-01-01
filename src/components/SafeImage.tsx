import { useEffect, useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

/**
 * Reusable image component that gracefully displays an editorial warm-stone
 * fallback card if an image ever fails to load.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'AURA Studio',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#E5E7D6] text-[#373B2C] p-6 text-center ${className}`}
      >
        <span className="font-display text-lg tracking-tight opacity-75">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
