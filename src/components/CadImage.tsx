import { useState } from 'react';
import { Box } from 'lucide-react';

interface CadImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function CadImage({ src, alt, className = '', fallbackLabel }: CadImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EDF1F7] drafting-grid text-[#475569] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Box className="w-8 h-8 text-[#0B5FFF]/70 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#64748B] px-4 text-center">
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
