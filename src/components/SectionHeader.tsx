interface SectionHeaderProps {
  label: string;
  headline: string;
  description?: string;
  theme: "navy" | "white" | "stone";
  as?: "h1" | "h2";
  layout?: "stacked" | "split";
  displayScale?: "default" | "editorial";
  headingId?: string;
  className?: string;
}

export function SectionHeader({
  label,
  headline,
  description,
  theme,
  as = "h2",
  layout = "stacked",
  displayScale = "default",
  headingId,
  className = "",
}: SectionHeaderProps) {
  const isNavy = theme === "navy";
  const labelColor = isNavy ? "text-champagne" : "text-theme-ink/60";
  const headingColor = isNavy ? "text-theme-on-dark" : "text-theme-ink";
  const bodyColor = isNavy ? "text-theme-on-dark/75" : "text-theme-ink/72";

  const HeadingTag = as;

  const headingSizeClasses =
  displayScale === "editorial"
    ? as === "h1"
      ? "text-[30px] sm:text-[38px] md:text-[46px] lg:text-[clamp(2.5rem,4vw,4.25rem)] tracking-[-0.035em] leading-[1.03]"
      : "text-[26px] sm:text-[34px] md:text-[38px] lg:text-[clamp(2.1rem,3.5vw,3.5rem)] tracking-[-0.03em] leading-[1.05]"
    : as === "h1"
      ? "text-[30px] sm:text-[36px] md:text-[44px] lg:text-[52px] tracking-[-0.025em] leading-[1.08]"
      : "text-[24px] sm:text-[30px] md:text-[36px] lg:text-[42px] tracking-[-0.025em] leading-[1.08]";
  if (layout === "split") {
    return (
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end ${className}`}
      >
        <div className="lg:col-span-7">
          <p
            className={`text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] ${labelColor}`}
          >
            {label}
          </p>
          <HeadingTag
            id={headingId}
            className={`mt-4 font-[family-name:var(--font-manrope)] font-bold ${headingSizeClasses} ${headingColor}`}
          >
            {headline}
          </HeadingTag>
        </div>

        {description ? (
          <div className="lg:col-span-4 lg:col-start-9 max-w-[480px] lg:pb-1">
            <p
              className={`text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] ${bodyColor}`}
            >
              {description}
            </p>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`max-w-[780px] ${className}`}>
      <p
        className={`text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] ${labelColor}`}
      >
        {label}
      </p>
      <HeadingTag
        id={headingId}
        className={`mt-4 font-[family-name:var(--font-manrope)] font-bold ${headingSizeClasses} ${headingColor}`}
      >
        {headline}
      </HeadingTag>
      {description ? (
        <p
          className={`mt-6 max-w-[600px] text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] ${bodyColor}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
