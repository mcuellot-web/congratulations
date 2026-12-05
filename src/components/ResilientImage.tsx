import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ResilientImage({ src, alt, title, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE9] via-[#EBE3D6] to-[#E2D6C3] text-[#4A4137] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="w-8 h-8 text-[#B87A14] mb-3" strokeWidth={1.5} />
        {title && (
          <p className="font-serif text-lg text-[#181512] max-w-xs">{title}</p>
        )}
        <p className="text-xs text-[#6B6257] mt-1">Recuerdo de Graduación · 2026</p>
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
