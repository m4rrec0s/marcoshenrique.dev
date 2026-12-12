type LogoMarkProps = {
  className?: string;
  /** "solid": paper tile with ink letter. "line": letter only, inherits currentColor. */
  variant?: "solid" | "line";
};

/**
 * Monogram: a single-stroke geometric "M" whose middle vertex lands on the
 * baseline grid, with a small square accent — reads as "M." at favicon size.
 */
export default function LogoMark({ className, variant = "solid" }: LogoMarkProps) {
  if (variant === "line") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden className={className} fill="none">
        <path
          d="M6.2 23V9l7 8.5L20.2 9v14"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <rect x="23.2" y="20.4" width="2.6" height="2.6" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className} fill="none">
      <rect width="32" height="32" rx="9" fill="#f2ece4" />
      <path
        d="M6.2 23V9l7 8.5L20.2 9v14"
        stroke="#0a0a0a"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="23.2" y="20.4" width="2.6" height="2.6" fill="#0a0a0a" />
    </svg>
  );
}
