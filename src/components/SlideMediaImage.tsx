import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SlideMediaImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
  darkSurface?: boolean;
}

export function SlideMediaImage({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
  darkSurface = false,
}: SlideMediaImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col overflow-hidden rounded-xl border ${darkSurface ? 'border-teal-400/25 bg-[#16325B]' : 'border-slate-200 bg-white'} ${className}`}>
      <div className={`relative w-full overflow-hidden ${aspectClass} ${darkSurface ? 'bg-[#0F2544]' : 'bg-slate-100'}`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F2544] via-[#16325B] to-[#0D9488] p-6 text-center text-white">
            <ImageIcon className="h-8 w-8 text-teal-300" />
            <p className="text-xs font-medium text-slate-100">{alt}</p>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption
          className={`px-3.5 py-2.5 text-xs leading-relaxed ${
            darkSurface ? 'text-slate-200 border-t border-teal-400/20' : 'text-slate-600 border-t border-slate-100'
          }`}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
