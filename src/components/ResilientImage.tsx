import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Wyatt Bespoke Joinery',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#35052D]/10 border border-[#660854]/15 p-6 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#660854]/60"
        >
          <rect x="4" y="4" width="28" height="28" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 24L13 15L20 22L25 17L32 24" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="11" r="2" fill="currentColor" />
        </svg>
        <span className="font-serif text-lg font-medium text-[#292529]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#292529]/65">Worcestershire Bespoke Joinery</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
