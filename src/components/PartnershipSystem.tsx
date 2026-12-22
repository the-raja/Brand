import Image from "next/image";
import Link from "next/link";
import { PARTNER_PRINCIPLES, PROCESS_STEPS } from "@/data/site";
import { ButtonLink } from "./Button";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const AGENCY_PERKS = [
  "Fully white-labeled reports and dashboards",
  "NDA signed before the first brief",
  "Partner pricing that protects your margins",
  "Expand your services without adding headcount",
] as const;

export function PartnershipSystem() {
  return (
    <Section id="how-we-work" theme="white" topDivider className="scroll-mt-24">
      <Container>
        {/* PART 1 — FOR AGENCIES & PARTNERS (Editorial Split + Studio Photography) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/55">
                FOR AGENCIES &amp; PARTNERS
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] lg:text-[clamp(2.4rem,3.6vw,3.45rem)] font-bold tracking-[-0.035em] leading-[1.06] text-theme-ink">
                Run an agency? We&rsquo;ll be the team behind your team.
              </h2>
              <p className="mt-5 max-w-[520px] text-[clamp(0.95rem,1.1vw,1.08rem)] font-normal leading-[1.68] text-theme-ink/75">
                Offer SEO, ads, websites, and automation under your own brand.
                We handle the delivery quietly in the background with your logo
                on every report&mdash;your clients never hear our name.
              </p>

              {/* Editorial Spec Rows */}
              <ul className="mt-7 border-t border-theme-ink/15">
                {AGENCY_PERKS.map((perk, idx) => (
                  <li
                    key={perk}
                    className="flex items-center justify-between gap-4 border-b border-theme-ink/12 py-3.5 text-[14px] md:text-[15px] text-theme-ink/85"
                  >
                    <span>{perk}</span>
                    <span className="font-mono text-[11px] tracking-[0.1em] text-theme-ink/40 shrink-0">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <ButtonLink href="/partnerships" theme="white" variant="text">
                  Explore partnership opportunities →
                </ButtonLink>
              </div>
            </div>

            {/* Right: Architectural Studio Visual */}
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-theme-dark">
                <Image
                  src="/assets/editorial/partnerships-studio.webp"
                  alt="Quiet creative and engineering studio environment for white-label agency partners"
                  fill
                  sizes="(min-width: 1024px) 38vw, 94vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, color-mix(in srgb, var(--color-theme-dark) 82%, transparent) 0%, transparent 45%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between text-theme-on-dark">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-champagne">
                      WHITE-LABEL DELIVERY
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-manrope)] text-[15px] font-medium">
                      Your brand upfront. Our team behind the scenes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* PART 2 — HOW WE WORK (Alternating Ivory / Obsidian / Ivory Editorial Process Strip) */}
        <Reveal delay={0.05}>
          <div className="mt-16 pt-12 border-t border-theme-ink/15">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/55">
                  HOW WE WORK
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.08] text-theme-ink">
                  Clear from the first conversation.
                </h2>
              </div>
              <span className="text-[12px] uppercase tracking-[0.14em] text-theme-ink/45">
                3-Step Operating Rhythm
              </span>
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 border border-theme-ink/15 rounded-[4px] overflow-hidden">
              {PROCESS_STEPS.map((step, idx) => {
                const isCenterObsidian = idx === 1;
                return (
                  <div
                    key={step.number}
                    className={`p-7 sm:p-8 flex flex-col justify-between min-h-[250px] ${
                      isCenterObsidian
                        ? "bg-theme-dark text-theme-on-dark"
                        : "bg-theme-light text-theme-ink"
                    } ${
                      idx < PROCESS_STEPS.length - 1
                        ? "border-b md:border-b-0 md:border-r border-theme-ink/15"
                        : ""
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                          isCenterObsidian ? "text-champagne" : "text-theme-ink/55"
                        }`}
                      >
                        {step.number}. {step.title}
                      </span>
                      <span
                        className={`font-[family-name:var(--font-manrope)] text-[36px] font-bold leading-none tracking-[-0.04em] ${
                          isCenterObsidian
                            ? "text-theme-on-dark/15"
                            : "text-theme-ink/12"
                        }`}
                      >
                        {step.number}
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3
                        className={`font-[family-name:var(--font-manrope)] text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] leading-[1.18] ${
                          isCenterObsidian ? "text-theme-on-dark" : "text-theme-ink"
                        }`}
                      >
                        {step.subtitle}
                      </h3>
                      <p
                        className={`mt-2.5 text-[14px] leading-[1.6] ${
                          isCenterObsidian
                            ? "text-theme-on-dark/75"
                            : "text-theme-ink/70"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* PART 3 — WHAT "PARTNER" MEANS HERE (Asymmetric Visual + Commitment Grid) */}
        <Reveal delay={0.08}>
          <div className="mt-16 pt-12 border-t border-theme-ink/15">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-6">
                <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/55">
                  WHAT &ldquo;PARTNER&rdquo; MEANS HERE
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-[30px] sm:text-[38px] lg:text-[46px] font-bold tracking-[-0.03em] leading-[1.06] text-theme-ink">
                  We don&rsquo;t do &ldquo;agency.&rdquo; We do partnership.
                </h2>
              </div>

              <div className="lg:col-span-5 lg:col-start-8 max-w-[520px] space-y-4">
                <p className="text-[clamp(0.95rem,1.1vw,1.08rem)] leading-[1.68] text-theme-ink/75">
                  We agree on your target numbers&mdash;leads, sales, or
                  traffic&mdash;and put them in writing before day one.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-theme-ink underline underline-offset-4 decoration-theme-ink/30 hover:decoration-theme-ink transition-colors"
                >
                  <span>Discuss your requirements →</span>
                </Link>
              </div>
            </div>

            {/* Asymmetric Visual + 2x2 Manifesto Grid */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-4 relative min-h-[260px] rounded-[4px] overflow-hidden bg-theme-dark">
                <Image
                  src="/assets/editorial/architectural-geometry.webp"
                  alt="Architectural concrete geometry representing structured long-term partnership"
                  fill
                  sizes="(min-width: 1024px) 30vw, 94vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, color-mix(in srgb, var(--color-theme-dark) 80%, transparent) 0%, transparent 55%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-theme-on-dark">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-champagne">
                    SHARED ACCOUNTABILITY
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-manrope)] text-[14px] font-medium">
                    Numbers agreed in writing before day one.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-theme-ink/15">
                {PARTNER_PRINCIPLES.map((item) => (
                  <div
                    key={item.label}
                    className="border-r border-b border-theme-ink/15 p-6 sm:p-7 flex flex-col justify-between bg-theme-light"
                  >
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-theme-ink">
                      {item.label}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.62] text-theme-ink/72">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
