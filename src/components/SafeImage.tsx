import React, { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  style?: React.CSSProperties;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  style,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#18181E] via-[#101014] to-[#09090B] text-[#A1A1AA] p-6 select-none"
      >
        <div className="w-12 h-12 rounded-xl border border-white/10 bg-[#FF5500]/10 flex items-center justify-center mb-3 text-[#FF5500]">
          <Dumbbell className="w-6 h-6" />
        </div>
        <span className="font-display text-lg tracking-wide text-white/90 text-center">
          {fallbackTitle || alt}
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
      style={style}
      loading="lazy"
    />
  );
};
