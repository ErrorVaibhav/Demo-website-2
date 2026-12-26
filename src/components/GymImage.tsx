import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface GymImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function GymImage({ src, alt, className = '', fallbackLabel }: GymImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1D1D22] via-[#16161A] to-[#0A0A0B] text-[#C7C7CF] p-6 text-center ${className}`}
      >
        <Dumbbell className="w-8 h-8 text-[#EA1C26]" aria-hidden="true" />
        <span className="font-cond text-sm uppercase tracking-widest text-[#C7C7CF]">
          {fallbackLabel || alt}
        </span>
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
}
