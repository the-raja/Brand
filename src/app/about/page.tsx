import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";
import {
  PARTNER_PRINCIPLES,
  PROCESS_STEPS,
  SITE_CONFIG,
  WHY_BRAND_PILLARS,
} from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Cincronates brings digital marketing, web engineering and AI automation together as one connected partner for ambitious businesses.",
  alternates: {
    canonical: "/about",
  },
};

const PRINCIPLE_ICONS = {
  lock: Lock,
  shield: ShieldCheck,
  "file-text": FileText,
  key: KeyRound,
} as const;

function toSentenceCase(value: string) {
  const cleaned = value.trim().replace(/\.$/, "");
  if (!cleaned) return "";
  const lower = cleaned.toLowerCase().replace(/\benglish\b/g, "English");
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export default function AboutPage() {
  return (
    <>
      <Section theme="white" spacing="hero">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3.5">
                <span aria-hidden="true" className="h-px w-8 bg-bronze/60" />
                <span className="text-[12px] md:text-[13px] font-medium text-bronze">
                  About {SITE_CONFIG.brandName}
                </span>
              </div>
              <h1 className="mt-6 max-w-[18ch] font-[family-name:var(--font-manrope)] text-[38px] sm:text-[50px] md:text-[58px] lg:text-[clamp(3.35rem,5vw,4.95rem)] font-semibold tracking-[-0.035em] leading-[1.03] text-theme-ink">
                Built to close the gap between strategy, code, and daily execution
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-2 max-w-[440px]">
              <p className="text-[15px] md:text-[16px] lg:text-[17px] font-normal leading-[1.68] text-theme-ink/75">
                Most growing businesses end up managing separate marketing
                vendors, web developers and software tools that never truly work
                as one system. We started {SITE_CONFIG.brandName} to offer a
                clearer, more accountable alternative.
              </p>
              <div className="mt-7">
                <Link
                  href="#approach"
                  className="inline-flex items-center gap-2 border-b border-theme-ink/35 pb-1 text-[15px] font-medium text-theme-ink transition-colors duration-200 hover:border-theme-ink hover:text-theme-ink/75"
                >
                  See how we work
                </Link>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-14 md:mt-20 border-t border-theme-ink/12"
          />
        </Container>
      </Section>

      <Section theme="stone">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <figure>
                <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden rounded-[6px] bg-theme-ink/8">
                  <Image
                    src="/assets/editorial/architectural-geometry.webp"
                    alt="Monochrome concrete architectural geometry representing clarity and structure"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="mt-3.5 text-[12px] md:text-[13px] leading-[1.5] text-theme-ink/55">
                  Structural clarity across positioning, web systems, and daily
                  workflows.
                </figcaption>
              </figure>
            </Reveal>

            <Reveal
              delay={0.06}
              className="lg:col-span-6 lg:flex lg:flex-col lg:justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <span aria-hidden="true" className="h-px w-8 bg-bronze/60" />
                  <span className="text-[12px] md:text-[13px] font-medium text-bronze">
                    Our perspective
                  </span>
                </div>
                <h2 className="mt-5 max-w-[18ch] font-[family-name:var(--font-manrope)] text-[30px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-theme-ink">
                  Business-first, not technology for its own sake.
                </h2>

                <div className="mt-7 max-w-[54ch] space-y-5 text-[15px] md:text-[16px] lg:text-[17px] font-normal leading-[1.7] text-theme-ink/75">
                  <p>
                    New tools, channels and AI capabilities appear every month.
                    Yet most operational problems inside businesses remain
                    surprisingly practical: qualified buyers cannot clearly see
                    why you are the right choice, enquiries take too long to
                    receive a thoughtful response, and teams spend hours
                    reconciling tools by hand.
                  </p>
                  <p>
                    We focus on fixing those fundamentals cleanly. Every website
                    we build, campaign we structure and workflow we automate is
                    judged by a simple test: does it help your business attract
                    better customers and serve them more reliably?
                  </p>
                </div>
              </div>

              <dl className="mt-10 lg:mt-12 border-t border-theme-ink/15">
                <div className="grid grid-cols-1 sm:grid-cols-[104px_1fr] gap-1 sm:gap-4 border-b border-theme-ink/15 py-4">
                  <dt className="text-[12px] font-medium text-bronze">
                    Location
                  </dt>
                  <dd className="text-[14px] md:text-[15px] font-medium leading-[1.45] text-theme-ink">
                    {SITE_CONFIG.locationSummary}
                  </dd>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-theme-ink/15">
                  <div className="py-4 sm:pr-6 border-b sm:border-b-0 sm:border-r border-theme-ink/15">
                    <dt className="text-[12px] font-medium text-bronze">
                      Model
                    </dt>
                    <dd className="mt-1 text-[14px] md:text-[15px] font-medium leading-[1.45] text-theme-ink">
                      Direct senior team — no account manager layers
                    </dd>
                  </div>
                  <div className="py-4 sm:pl-6">
                    <dt className="text-[12px] font-medium text-bronze">
                      Structure
                    </dt>
                    <dd className="mt-1 text-[14px] md:text-[15px] font-medium leading-[1.45] text-theme-ink">
                      Project-based, monthly retainer, or white-label
                    </dd>
                  </div>
                </div>
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section theme="navy">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-champagne/65"
                  />
                  <span className="text-[12px] md:text-[13px] font-medium text-champagne">
                    Operating standard
                  </span>
                </div>
                <h2 className="mt-5 max-w-[18ch] font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] md:text-[48px] font-semibold tracking-[-0.03em] leading-[1.06] text-theme-on-dark">
                  Clear terms, built to earn trust over time.
                </h2>
              </div>

              <p className="lg:col-span-5 lg:pb-1 max-w-[42ch] text-[15px] md:text-[16px] leading-[1.68] text-theme-on-dark/65">
                Every engagement follows the same baseline commitments — no
                hidden retainers, vague deliverables, or platform lock-in.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 border-t border-theme-on-dark/12">
            {PARTNER_PRINCIPLES.map((principle, idx) => {
              const Icon = PRINCIPLE_ICONS[principle.icon];
              const isLeftCol = idx % 2 === 0;
              const indexLabel = String(idx + 1).padStart(2, "0");

              return (
                <Reveal
                  key={principle.label}
                  delay={idx * 0.05}
                  className={`border-b border-theme-on-dark/12 py-9 md:py-12 ${
                    isLeftCol
                      ? "md:border-r md:pr-10 lg:pr-16"
                      : "md:pl-10 lg:pl-16"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <Icon
                      aria-hidden="true"
                      className="h-[18px] w-[18px] text-champagne"
                      strokeWidth={1.5}
                    />
                    <span className="text-[12px] font-medium tabular-nums text-theme-on-dark/35">
                      {indexLabel}
                    </span>
                  </div>

                  <h3 className="mt-8 font-[family-name:var(--font-manrope)] text-[22px] md:text-[26px] font-medium tracking-[-0.025em] leading-[1.2] text-theme-on-dark">
                    {toSentenceCase(principle.label)}
                  </h3>
                  <p className="mt-3 max-w-[40ch] text-[15px] md:text-[16px] leading-[1.65] text-theme-on-dark/70">
                    {principle.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section theme="white">
        <Container>
          <Reveal>
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-bronze/60" />
              <span className="text-[12px] md:text-[13px] font-medium text-bronze">
                Principles
              </span>
            </div>
            <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] md:text-[48px] font-semibold tracking-[-0.03em] leading-[1.06] text-theme-ink">
              How we think about the work.
            </h2>
          </Reveal>

          <div className="mt-14 md:mt-16 border-t border-theme-ink/12">
            {WHY_BRAND_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.number}
                delay={idx * 0.05}
                className="border-b border-theme-ink/12 py-9 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3 flex items-baseline gap-3">
                  <span className="text-[13px] font-medium tabular-nums text-bronze">
                    {pillar.number}
                  </span>
                  <span className="text-[13px] font-normal text-theme-ink/55">
                    {toSentenceCase(pillar.label)}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <h3 className="font-[family-name:var(--font-manrope)] text-[24px] md:text-[30px] lg:text-[34px] font-medium tracking-[-0.025em] leading-[1.12] text-theme-ink">
                    {pillar.heading}
                  </h3>
                </div>

                <div className="md:col-span-4">
                  <p className="max-w-[42ch] text-[15px] md:text-[16px] font-normal leading-[1.65] text-theme-ink/70">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="approach" theme="stone" topDivider>
        <Container>
          <Reveal>
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-bronze/60" />
              <span className="text-[12px] md:text-[13px] font-medium text-bronze">
                Our approach
              </span>
            </div>
            <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] md:text-[48px] font-semibold tracking-[-0.03em] leading-[1.06] text-theme-ink">
              Clear from the first conversation.
            </h2>
          </Reveal>

          <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal
                key={step.number}
                delay={idx * 0.06}
                className="border-t border-theme-ink/20 pt-6 md:pt-8"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-[13px] font-medium tabular-nums text-bronze">
                    {step.number}
                  </span>
                  <span className="text-[13px] font-normal text-theme-ink/55">
                    {toSentenceCase(step.title)}
                  </span>
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-manrope)] text-[22px] md:text-[26px] font-semibold tracking-[-0.025em] leading-[1.18] text-theme-ink">
                  {step.subtitle}
                </h3>
                <p className="mt-3 max-w-[36ch] text-[15px] font-normal leading-[1.65] text-theme-ink/70">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 md:mt-16 border-t border-theme-ink/12 pt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link
              href="/contact#schedule-a-call"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-theme-dark px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-theme-on-dark transition-colors duration-200 hover:bg-theme-dark-accent"
            >
              Book a discovery call
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>

            <Link
              href="/partnerships"
              className="inline-flex items-center gap-2 border-b border-theme-ink/35 pb-1 text-[15px] font-medium text-theme-ink transition-colors duration-200 hover:border-theme-ink hover:text-theme-ink/75"
            >
              Explore agency partnerships →
            </Link>
          </div>
        </Container>
      </Section>

      <FinalCta />
    </>
  );
}
