import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  theme: "navy" | "white" | "stone";
  variant?: "primary" | "text";
  children: ReactNode;
  className?: string;
}

export function ButtonLink({
  href,
  theme,
  variant = "primary",
  children,
  className = "",
}: ButtonLinkProps) {
  const isNavy = theme === "navy";

  if (variant === "text") {
    const textColors = isNavy
      ? "text-theme-on-dark hover:text-theme-on-dark/80"
      : "text-theme-ink hover:text-theme-ink/70";
    const underlineColor = isNavy
      ? "after:bg-theme-on-dark/40 hover:after:bg-theme-on-dark"
      : "after:bg-theme-ink/30 hover:after:bg-theme-ink";

    return (
      <Link
        href={href}
        className={`group relative inline-flex items-center gap-2 py-1 text-[15px] md:text-[16px] font-medium transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:transition-colors after:duration-200 ${textColors} ${underlineColor} ${className}`}
      >
        {children}
      </Link>
    );
  }

  const primaryColors = isNavy
    ? "bg-theme-on-dark text-theme-dark hover:bg-theme-on-dark/90"
    : "bg-theme-dark text-theme-on-dark hover:bg-theme-dark-accent";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[15px] font-semibold tracking-[-0.01em] rounded-[2px] transition-colors duration-200 ${primaryColors} ${className}`}
    >
      {children}
    </Link>
  );
}
