interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-9 w-9' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" fill="#0E292D" />
      <path
        d="M32 14C25.5 20.5 21 27 21 34.5C21 41.4036 25.9249 47 32 47C38.0751 47 43 41.4036 43 34.5C43 27 38.5 20.5 32 14Z"
        stroke="#6CC4BA"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 22V49"
        stroke="#F7FAF9"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M26 32.5C28.5 31 30.5 29 32 26.5C33.5 29 35.5 31 38 32.5"
        stroke="#F7FAF9"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 39.5C27.8 38.2 30.2 36.2 32 33.8C33.8 36.2 36.2 38.2 39 39.5"
        stroke="#C88A2E"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
