import { useState } from 'react';

interface BrandMarkProps {
  className?: string;
  variant?: 'transparent' | 'badge';
}

function withBasePath(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}

export function BrandMark({ className = 'h-9 w-9', variant = 'transparent' }: BrandMarkProps) {
  const [webpFailed, setWebpFailed] = useState(false);

  if (variant === 'badge') {
    return (
      <img
        src={withBasePath('/images/shanti-logo-badge.png')}
        alt=""
        aria-hidden="true"
        width={256}
        height={256}
        decoding="async"
        className={`${className} object-contain`}
      />
    );
  }

  return (
    <picture className="inline-flex shrink-0 items-center justify-center">
      {!webpFailed && (
        <source srcSet={withBasePath('/images/shanti-logo-mark.webp')} type="image/webp" />
      )}
      <img
        src={withBasePath('/images/shanti-logo-mark.png')}
        alt=""
        aria-hidden="true"
        width={256}
        height={256}
        decoding="async"
        onError={() => {
          if (!webpFailed) setWebpFailed(true);
        }}
        className={`${className} object-contain`}
      />
    </picture>
  );
}
