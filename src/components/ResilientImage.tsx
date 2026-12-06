import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackLabel }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-surface-paper border border-outline rounded-2xl p-6 text-center gap-2 ${className}`}
      >
        <span className="material-symbols-outlined text-[28px] text-primary-ink" aria-hidden="true">
          corporate_fare
        </span>
        <span className="font-headline text-label-sm text-ink-muted">
          {fallbackLabel || 'Dokumentasi Kibarnesia'}
        </span>
        <span className="font-body text-label-sm text-ink-secondary max-w-xs">{alt}</span>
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
