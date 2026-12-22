import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  theme: "navy" | "white" | "stone";
  spacing?: "default" | "compact" | "hero";
  topDivider?: boolean;
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  theme,
  spacing = "default",
  topDivider = false,
  className = "",
  children,
}: SectionProps) {
  const themeClasses =
    theme === "navy"
      ? "bg-theme-dark text-theme-on-dark"
      : theme === "stone"
        ? "bg-theme-stone text-theme-ink"
        : "bg-theme-light text-theme-ink";

  const spacingClasses =
    spacing === "hero"
      ? "pt-[124px] pb-[72px] md:pt-[152px] md:pb-[96px] lg:pt-[176px] lg:pb-[120px]"
      : spacing === "compact"
        ? "py-[44px] md:py-[56px]"
        : "py-[72px] md:py-[104px] lg:py-[128px]";

  const dividerClasses = topDivider
    ? theme === "navy"
      ? "border-t border-theme-on-dark/15"
      : "border-t border-theme-ink/12"
    : "";

  return (
    <section
      id={id}
      data-theme={theme}
      className={`${themeClasses} ${spacingClasses} ${dividerClasses} ${className}`}
    >
      {children}
    </section>
  );
}
