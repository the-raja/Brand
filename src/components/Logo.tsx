import type { MouseEventHandler } from "react";
import Link from "next/link";

interface LogoProps {
  theme?: "navy" | "white";
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export function Logo({ theme = "navy", className = "", onClick }: LogoProps) {
  const isDarkBg = theme === "navy";
  const fg = isDarkBg ? "var(--color-theme-on-dark)" : "var(--color-theme-ink)";
  const accent = isDarkBg ? "var(--color-champagne)" : "var(--color-bronze)";

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Syncronates — Home"
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-current ${className}`}
    >
      {/* Bespoke architectural Syncronates monogram: two offset synchronized planes forming a sharp S */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      >
        <path
          d="M5 4.5H19V8.5H9V11.5H5V4.5Z"
          fill={fg}
        />
        <path
          d="M19 19.5H5V15.5H15V12.5H19V19.5Z"
          fill={accent}
        />
        <rect x="9" y="10.25" width="6" height="3.5" fill={fg} opacity="0.92" />
      </svg>
      <span
        className="font-[family-name:var(--font-manrope)] text-[20px] font-semibold tracking-[-0.035em] leading-none"
        style={{ color: fg }}
      >
        Syncronates
      </span>
    </Link>
  );
}
