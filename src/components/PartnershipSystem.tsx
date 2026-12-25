import { PROCESS_STEPS } from "@/data/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function PartnershipSystem() {
  return (
    <Section id="how-we-work" theme="white" topDivider className="scroll-mt-24">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-[740px] text-center">
            <span className="inline-flex items-center rounded-full border border-theme-ink/15 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-theme-ink/70">
              HOW WE WORK
            </span>
            <h2 id="how-we-work-heading" className="mt-4 font-[family-name:var(--font-manrope)] text-[32px] sm:text-[42px] lg:text-[clamp(2.4rem,3.6vw,3.45rem)] font-bold tracking-[-0.03em] leading-[1.08] text-theme-ink">
              Clear from the first conversation.
            </h2>
            <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.16em] text-theme-ink/55">
              3-Step Operating Rhythm
            </p>
          </div>
        </Reveal>

        {/* Desktop Horizontal Timeline / Mobile Left-Bordered Stack */}
        <div className="relative mt-12 md:mt-16">
          {/* Horizontal connecting hairline between step numerals on md+ */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[26px] left-[16.66%] right-[16.66%] h-px bg-theme-ink/15"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 border-l border-theme-ink/15 pl-6 ml-2 md:border-l-0 md:pl-0 md:ml-0">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.06}>
                <div className="relative flex flex-col md:items-center md:text-center">
                  <span className="relative z-10 inline-block md:bg-theme-light md:px-4 font-[family-name:var(--font-manrope)] text-[40px] md:text-[48px] font-bold tracking-[-0.04em] leading-none text-theme-ink/20">
                    {step.number}
                  </span>

                  <span className="mt-4 w-fit rounded-full border border-theme-ink/15 bg-theme-ink/[0.04] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-theme-ink/75">
                    {step.title}
                  </span>

                  <h3 id={`process-step-${step.number}`} className="mt-4 font-[family-name:var(--font-manrope)] text-[22px] md:text-[24px] font-semibold tracking-[-0.025em] leading-[1.2] text-theme-ink">
                    {step.subtitle}
                  </h3>

                  <p className="mt-2.5 max-w-[300px] text-[14px] leading-[1.6] text-theme-ink/70">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
