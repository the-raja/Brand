import { Section } from "./Section";
import { Container } from "./Container";
import { ButtonLink } from "./Button";
import { Reveal } from "./Reveal";

interface FinalCtaProps {
  label?: string;
  headline?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  topDivider?: boolean;
}

export function FinalCta({
  label = "LET'S GET TO WORK",
  headline = "Have something in mind? Let's make it work.",
  description = "Tell us where your business is today and what you'd like to improve. We'll help you figure out the next step.",
  ctaText = "Start a conversation →",
  ctaHref = "/contact#schedule-a-call",
  topDivider = true,
}: FinalCtaProps) {
  return (
    <Section theme="navy" topDivider={topDivider}>
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-8">
              <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-champagne">
                {label}
              </p>
              <h2 id="final-cta-heading" className="mt-5 font-[family-name:var(--font-manrope)] text-[38px] sm:text-[50px] md:text-[58px] lg:text-[clamp(3.25rem,5.2vw,5.5rem)] font-bold tracking-[-0.035em] leading-[1.03] text-theme-on-dark">
                {headline}
              </h2>
            </div>

            <div className="lg:col-span-4 max-w-[420px] lg:pb-1">
              <p className="text-[clamp(0.95rem,1.15vw,1.12rem)] font-normal leading-[1.68] text-theme-on-dark/75">
                {description}
              </p>
              <div className="mt-8">
                <ButtonLink href={ctaHref} theme="navy" variant="primary">
                  {ctaText}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
