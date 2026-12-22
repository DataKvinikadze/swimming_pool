import React, { useState } from 'react';
import { Waves } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const MediaImage: React.FC<MediaImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1B32] via-[#132A4A] to-[#0E8F9D]/80 text-white p-6 ${className}`}
      >
        <Waves className="w-8 h-8 text-[#D6E6F2] mb-2 opacity-80" aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-editorial text-lg tracking-wide text-center text-white/90">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
