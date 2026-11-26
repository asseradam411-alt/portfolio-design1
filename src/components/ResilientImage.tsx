import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[180px] flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-zinc-100 via-zinc-200/80 to-zinc-100 dark:from-zinc-900 dark:via-zinc-800/80 dark:to-zinc-900 text-zinc-700 dark:text-zinc-300 p-6 text-center"
      >
        <ImageOff className="w-6 h-6 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
        <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200 max-w-[24ch] leading-snug">
          {fallbackTitle}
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
