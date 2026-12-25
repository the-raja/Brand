import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink } from "@/components/Button";
import { FinalCta } from "@/components/FinalCta";
import { WHY_BRAND_PILLARS, PROCESS_STEPS, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Syncronates brings digital marketing, web engineering and AI automation together as one connected partner for ambitious businesses.",
};

export default function AboutPage() {
  return (
    <>
      <Section theme="white" spacing="hero">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/55">
                ABOUT SYNCRONATES
              </p>
              <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-[38px] sm:text-[48px] md:text-[56px] lg:text-[clamp(3.25rem,4.8vw,4.75rem)] font-bold tracking-[-0.03em] leading-[1.04] text-theme-ink">
                Built to close the gap between strategy, technology and daily execution.
              </h1>
            </div>

            <div className="lg:col-span-5 max-w-[500px] lg:pb-2">
              <p className="text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] text-theme-ink/75">
                Most growing businesses end up managing separate marketing
                vendors, web developers and software tools that never truly work
                as one system. We started Syncronates to offer a clearer, more
                accountable alternative.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section theme="white" topDivider>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
                  OUR PERSPECTIVE
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[28px] md:text-[36px] font-semibold tracking-[-0.02em] leading-[1.15] text-theme-ink">
                  Business-first, not technology for its own sake.
                </h2>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-theme-ink/5">
                <Image
                  src="/assets/editorial/architectural-geometry.webp"
                  alt="Abstract monochrome concrete architectural geometry representing structural clarity"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 lg:pt-8 max-w-[580px] space-y-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.7] text-theme-ink/75">
              <p>
                New tools, channels and AI capabilities appear every month. Yet
                most operational problems inside businesses remain surprisingly
                practical: qualified buyers cannot clearly see why you are the
                right choice, enquiries take too long to receive a thoughtful
                response, and teams spend hours reconciling tools by hand.
              </p>
              <p>
                We focus on fixing those fundamentals cleanly. Every website we
                build, campaign we structure and workflow we automate is judged
                by a simple test: does it help your business attract better
                customers and serve them more reliably?
              </p>
              <p className="text-theme-ink font-medium">
                {SITE_CONFIG.locationSummary}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section theme="white" topDivider>
        <Container>
          <SectionHeader
            theme="white"
            displayScale="editorial"
            label="PRINCIPLES"
            headline="How we think about the work."
          />

          <div className="mt-14 border-t border-theme-ink/15">
            {WHY_BRAND_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="border-b border-theme-ink/15 py-9 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8"
              >
                <div className="md:col-span-3">
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-theme-ink/55">
                    {pillar.number} — {pillar.label}
                  </span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-[family-name:var(--font-manrope)] text-[24px] md:text-[32px] font-semibold tracking-[-0.025em] leading-[1.12] text-theme-ink">
                    {pillar.heading}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-[clamp(0.95rem,1.1vw,1.08rem)] font-normal leading-[1.65] text-theme-ink/70">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="approach" theme="white" topDivider>
        <Container>
          <SectionHeader
            theme="white"
            displayScale="editorial"
            label="OUR APPROACH"
            headline="Clear from the first conversation."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border-t border-theme-ink/15">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className={`py-8 md:py-12 ${
                  idx < PROCESS_STEPS.length - 1
                    ? "border-b md:border-b-0 md:border-r border-theme-ink/15 md:pr-8"
                    : ""
                } ${idx > 0 ? "md:pl-8" : ""}`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-[family-name:var(--font-manrope)] text-[36px] md:text-[44px] font-bold tracking-[-0.03em] leading-none text-theme-ink/20">
                    {step.number}
                  </span>
                  <span className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.14em] text-theme-ink/55">
                    {step.title}
                  </span>
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-manrope)] text-[26px] md:text-[32px] font-semibold tracking-[-0.025em] leading-[1.15] text-theme-ink">
                  {step.subtitle}
                </h3>
                <p className="mt-3.5 max-w-[340px] text-[14px] md:text-[15px] font-normal leading-[1.65] text-theme-ink/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            <ButtonLink href="/#capabilities" theme="white" variant="text">
              Explore our capabilities →
            </ButtonLink>
            <ButtonLink href="/partnerships" theme="white" variant="text">
              Agency partnerships →
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <FinalCta />
    </>
  );
}
