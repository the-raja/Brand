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
      aria-label="Cincronates — Home"
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-current ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cincronates-logo.svg"
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.04]"
      />
      <span
        className="font-[family-name:var(--font-manrope)] text-[20px] font-semibold tracking-[-0.035em] leading-none"
        style={{ color: fg }}
      >
        Cincronates
      </span>
    </Link>
  );
}
