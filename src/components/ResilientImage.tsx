import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  title?: string;
  accentColor?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  title,
  accentColor = '#5B21B6',
  className = 'w-full h-full object-cover',
}: ResilientImageProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${className}`}
        style={{
          background: `linear-gradient(135deg, ${accentColor}14 0%, #FBF8F3 55%, ${accentColor}24 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center mb-3"
          style={{ backgroundColor: `${accentColor}1F`, color: accentColor }}
        >
          <Sparkles className="w-5 h-5" />
        </div>
        <p className="font-serif text-base font-semibold text-stone-800 max-w-[24ch] leading-snug">
          {title || alt}
        </p>
        <span className="mt-1.5 text-xs tracking-wide text-stone-500">ReSlay Life Editorial</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
