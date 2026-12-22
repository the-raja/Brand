import Image from "next/image";
import Link from "next/link";
import { FileText, Key, Lock, Shield } from "lucide-react";
import { PARTNER_PRINCIPLES, PROCESS_STEPS } from "@/data/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const AGENCY_PERKS = [
  { number: "01", text: "Fully white-labeled reports and dashboards" },
  { number: "02", text: "NDA signed before the first brief" },
  { number: "03", text: "Partner pricing that protects your margins" },
  { number: "04", text: "Expand your services without adding headcount" },
] as const;

function PrincipleIcon({ icon }: { icon: string }) {
  const cls = "h-4 w-4 text-theme-ink";
  if (icon === "lock") return <Lock className={cls} aria-hidden="true" />;
  if (icon === "shield") return <Shield className={cls} aria-hidden="true" />;
  if (icon === "file-text") return <FileText className={cls} aria-hidden="true" />;
  return <Key className={cls} aria-hidden="true" />;
}

export function PartnershipSystem() {
  return (
    <>
      {/* SECTION 1 — FOR AGENCIES & PARTNERS (50/50 Asymmetric Split) */}
      <Section theme="white" topDivider>
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              {/* Left Column */}
              <div>
                <span className="inline-flex items-center rounded-full border border-theme-ink/15 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-theme-ink/70">
                  FOR AGENCIES &amp; PARTNERS
                </span>

                <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] lg:text-[clamp(2.35rem,3.4vw,3.35rem)] font-bold tracking-[-0.035em] leading-[1.06] text-theme-ink">
                  Run an agency? We&rsquo;ll be the team behind your team.
                </h2>

                <p className="mt-5 max-w-[540px] text-[clamp(0.95rem,1.1vw,1.08rem)] font-normal leading-[1.68] text-theme-ink/75">
                  Offer SEO, ads, websites, and automation under your own brand.
                  We handle delivery quietly in the background with your logo on
                  every report&mdash;your clients never hear our name.
                </p>

                <ul className="mt-8 border-t border-theme-ink/15">
                  {AGENCY_PERKS.map((perk) => (
                    <li
                      key={perk.number}
                      className="flex items-baseline gap-4 border-b border-theme-ink/15 py-3.5 text-[14px] md:text-[15px] text-theme-ink/85"
                    >
                      <span className="font-mono text-[12px] tracking-[0.08em] text-theme-ink/40 shrink-0">
                        {perk.number}
                      </span>
                      <span>{perk.text}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/partnerships"
                    className="group inline-flex items-center gap-2 rounded-full border border-theme-ink/25 px-6 py-3 text-[14px] font-medium text-theme-ink hover:bg-theme-dark hover:text-theme-on-dark hover:border-theme-dark transition-colors duration-200"
                  >
                    <span>Explore partnership opportunities</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Tall Rounded Studio Image + Frosted Glass Overlay */}
              <div>
                <div className="relative aspect-[4/5] w-full max-w-[500px] lg:ml-auto overflow-hidden rounded-2xl bg-theme-dark">
                  <Image
                    src="/assets/editorial/partnerships-studio.webp"
                    alt="Creative and engineering studio workspace for white-label agency partners"
                    fill
                    sizes="(min-width: 1024px) 45vw, 94vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-[340px] rounded-xl border border-theme-on-dark/20 bg-theme-dark/70 backdrop-blur-md p-4 sm:p-5 text-theme-on-dark">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne">
                      WHITE-LABEL DELIVERY
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-manrope)] text-[14px] sm:text-[15px] font-medium leading-snug">
                      Your brand upfront. Our team behind the scenes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* SECTION 2 — HOW WE WORK (3-Column Horizontal Timeline on White Theme) */}
      <Section id="how-we-work" theme="white" topDivider className="scroll-mt-24">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-[740px] text-center">
              <span className="inline-flex items-center rounded-full border border-theme-ink/15 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-theme-ink/70">
                HOW WE WORK
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[32px] sm:text-[42px] lg:text-[clamp(2.4rem,3.6vw,3.45rem)] font-bold tracking-[-0.03em] leading-[1.08] text-theme-ink">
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

                    <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-[22px] md:text-[24px] font-semibold tracking-[-0.025em] leading-[1.2] text-theme-ink">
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

      {/* SECTION 3 — WHAT "PARTNER" MEANS HERE (40/60 Asymmetric Split + 2x2 Bento Grid) */}
      <Section theme="white" topDivider>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column (40%, sticky on lg) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 self-start">
              <Reveal>
                <span className="inline-flex items-center rounded-full border border-theme-ink/15 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-theme-ink/70">
                  WHAT &ldquo;PARTNER&rdquo; MEANS HERE
                </span>

                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[30px] sm:text-[38px] lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-theme-ink">
                  We don&rsquo;t do &ldquo;agency.&rdquo; We do partnership.
                </h2>

                <p className="mt-4 text-[clamp(0.95rem,1.1vw,1.08rem)] leading-[1.65] text-theme-ink/75">
                  We agree on your target numbers&mdash;leads, sales, or
                  traffic&mdash;and put them in writing before day one.
                </p>

                <div className="mt-6">
                  <Link
                    href="/contact#schedule-a-call"
                    className="group inline-flex items-center gap-2 rounded-full border border-theme-ink/25 px-6 py-3 text-[14px] font-medium text-theme-ink hover:bg-theme-dark hover:text-theme-on-dark hover:border-theme-dark transition-colors duration-200"
                  >
                    <span>Discuss your requirements</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Column (60%, 2x2 Bento Grid) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              {PARTNER_PRINCIPLES.map((item, idx) => (
                <Reveal key={item.label} delay={idx * 0.05} className="flex">
                  <article className="w-full rounded-2xl border border-theme-ink/12 bg-theme-light-card p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 hover:border-theme-ink/30">
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-theme-ink/15 bg-theme-light">
                        <PrincipleIcon icon={item.icon} />
                      </div>
                      <h3 className="mt-5 font-[family-name:var(--font-manrope)] text-[13px] font-bold uppercase tracking-[0.12em] text-theme-ink">
                        {item.label}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.62] text-theme-ink/75">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
