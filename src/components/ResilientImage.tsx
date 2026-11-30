import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export function ResilientImage({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]'
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100 hc-surface ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-white via-emerald-50/40 to-emerald-50 p-6 text-center"
          >
            <ShieldCheck className="mb-3 h-8 w-8 text-emerald-700" aria-hidden="true" />
            <p className="font-display text-base font-semibold text-slate-900">
              {alt}
            </p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-500 hc-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
