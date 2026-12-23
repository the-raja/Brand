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

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Brand — Home"
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-current ${className}`}
    >
      {/* Simple geometric architectural mark: two interlocking rectilinear planes */}
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:translate-x-[1px]"
      >
        <rect
          x="1.5"
          y="1.5"
          width="11"
          height="11"
          stroke={fg}
          strokeWidth="1.75"
        />
        <rect
          x="9.5"
          y="9.5"
          width="11"
          height="11"
          fill={fg}
        />
      </svg>
      <span
        className="font-[family-name:var(--font-manrope)] text-[21px] font-bold tracking-[-0.03em] leading-none"
        style={{ color: fg }}
      >
        Brand
      </span>
    </Link>
  );
}
