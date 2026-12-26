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
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1F1F24] via-[#1A1B20] to-[#0D0E12] text-[#C7C6CB] p-6 text-center ${className}`}
      >
        <Dumbbell className="w-8 h-8 text-[#FF5A1F]" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-wider text-[#C7C6CB]">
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
