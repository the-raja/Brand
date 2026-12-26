import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { FinalCta } from "@/components/FinalCta";
import { Reveal } from "@/components/Reveal";
import { SOLUTIONS } from "@/data/solutions";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Industry Solutions",
  description:
    "Tailored digital growth, web platforms and AI automation systems by Cincronates for Home Services, Events & Hospitality, Education, E-commerce, Real Estate and Agencies.",
  alternates: {
    canonical: "/solutions",
  },
};

const SERVICE_TITLE_BY_SLUG = new Map(
  SERVICES.map((service) => [service.slug, service.title])
);

export default function SolutionsPage() {
  return (
    <>
      {/* 1. Obsidian Architectural Hero */}
      <Section theme="navy" spacing="hero">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-champagne/65"
                />
                <p className="text-[12.5px] md:text-[13px] font-medium tracking-[-0.005em] text-champagne">
                  Industry solutions
                </p>
              </div>
              <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-[38px] sm:text-[50px] md:text-[60px] lg:text-[clamp(3.15rem,4.9vw,4.75rem)] font-semibold tracking-[-0.035em] leading-[1.04] text-theme-on-dark">
                Different businesses. Different bottlenecks. Built to fit.
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-1 lg:pl-6 max-w-[490px]">
              <p className="text-[16px] md:text-[17px] font-normal leading-[1.68] text-theme-on-dark/76">
                Every sector acquires buyers, qualifies enquiries, and delivers
                work differently. We shape web engineering, growth, and
                automation systems around the commercial realities of your
                industry.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-champagne px-7 py-3.5 text-[14px] md:text-[15px] font-semibold tracking-[-0.01em] text-theme-dark transition-colors duration-200 hover:bg-champagne-soft"
                >
                  <span>Discuss your industry setup</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
                <a
                  href="#sector-matrix"
                  className="border-b border-theme-on-dark/30 pb-0.5 text-[14px] md:text-[15px] font-medium text-theme-on-dark/88 transition-colors duration-200 hover:border-champagne hover:text-champagne"
                >
                  Compare all sectors
                </a>
              </div>
            </div>
          </div>

          <nav
            aria-label="Jump to industry sector"
            className="mt-14 md:mt-20 border-t border-theme-on-dark/12 pt-6"
          >
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3.5 lg:gap-x-12">
              {SOLUTIONS.map((solution) => (
                <li key={solution.slug}>
                  <a
                    href={`#${solution.slug}`}
                    className="group inline-flex items-baseline gap-2.5 text-[13px] md:text-[13.5px] font-medium text-theme-on-dark/72 transition-colors duration-200 hover:text-theme-on-dark"
                  >
                    <span className="tabular-nums text-[12px] text-champagne/80 transition-colors duration-200 group-hover:text-champagne">
                      {solution.number}
                    </span>
                    <span>{solution.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </Section>

      {/* 2. Sector Deep-Dive Index — Alternating Editorial Split Dossiers */}
      <Section theme="white">
        <Container>
          <div className="max-w-[760px]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-bronze/60" />
              <p className="text-[12.5px] md:text-[13px] font-medium tracking-[-0.005em] text-bronze">
                Sectors we serve
              </p>
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] lg:text-[46px] font-semibold tracking-[-0.03em] leading-[1.08] text-theme-ink">
              Explore how we structure growth by industry.
            </h2>
          </div>

          <div className="mt-12 md:mt-16 border-t border-theme-ink/12">
            {SOLUTIONS.map((solution, index) => {
              const reverseOnDesktop = index % 2 === 1;
              const primaryBottleneck = solution.bottlenecks[0];
              const firstStage = solution.systemArchitecture[0];

              return (
                <article
                  key={solution.slug}
                  id={solution.slug}
                  className="scroll-mt-28 border-b border-theme-ink/12 py-12 md:py-16 lg:py-20 first:pt-12 md:first:pt-16"
                >
                  <Reveal>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-center">
                      <div
                        className={`lg:col-span-6 ${
                          reverseOnDesktop ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-theme-stone ring-1 ring-inset ring-theme-ink/8">
                          <Image
                            src={solution.imageSrc}
                            alt={solution.imageAlt}
                            fill
                            sizes="(max-width: 1023px) 100vw, 50vw"
                            className="object-cover object-center"
                          />
                        </div>
                      </div>

                      <div
                        className={`lg:col-span-6 ${
                          reverseOnDesktop
                            ? "lg:order-1 lg:pr-6 xl:pr-10"
                            : "lg:order-2 lg:pl-6 xl:pl-10"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="tabular-nums text-[12px] font-medium text-bronze">
                            {solution.number}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px w-6 bg-bronze/45"
                          />
                          <p className="text-[13px] font-medium text-theme-ink/70">
                            {solution.title}
                          </p>
                        </div>

                        <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-[24px] sm:text-[28px] lg:text-[31px] font-semibold tracking-[-0.03em] leading-[1.16] text-theme-ink">
                          {solution.headline}
                        </h3>

                        <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-theme-ink/12 pt-6">
                          <div>
                            <dt className="text-[12px] font-medium text-bronze">
                              Typical bottleneck
                            </dt>
                            <dd className="mt-2 text-[14px] leading-[1.6] text-theme-ink/78">
                              {primaryBottleneck}
                            </dd>
                          </div>

                          <div>
                            <dt className="text-[12px] font-medium text-bronze">
                              First system stage
                            </dt>
                            <dd className="mt-2 text-[14px] leading-[1.6] text-theme-ink/78">
                              <span className="block font-medium text-theme-ink">
                                {firstStage.stage}
                              </span>
                              <span className="mt-1 block text-[13.5px] leading-[1.56] text-theme-ink/70">
                                {firstStage.detail}
                              </span>
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-8">
                          <Link
                            href={`/solutions/${solution.slug}`}
                            className="group inline-flex items-center gap-2 border-b border-theme-ink/30 pb-1 text-[14.5px] font-medium text-theme-ink transition-colors duration-200 hover:border-theme-ink hover:text-bronze"
                          >
                            <span>Explore {solution.title}</span>
                            <span
                              aria-hidden="true"
                              className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                            >
                              →
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 3. Cross-Sector Comparison Matrix */}
      <Section
        id="sector-matrix"
        theme="stone"
        topDivider
        className="scroll-mt-24"
      >
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-bronze/60" />
                  <p className="text-[12.5px] md:text-[13px] font-medium tracking-[-0.005em] text-bronze">
                    Cross-sector overview
                  </p>
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[30px] sm:text-[38px] lg:text-[44px] font-semibold tracking-[-0.03em] leading-[1.08] text-theme-ink">
                  Compare where the right system starts.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1 lg:pl-6 max-w-[460px]">
                <p className="text-[15px] md:text-[15.5px] leading-[1.65] text-theme-ink/75">
                  A concise index of each sector&apos;s primary friction point
                  and connected delivery stack so you can jump straight to your
                  setup.
                </p>
              </div>
            </div>

            <div className="mt-12 md:mt-14 border-t border-theme-ink/15">
              <div
                aria-hidden="true"
                className="hidden md:grid md:grid-cols-12 gap-6 border-b border-theme-ink/15 py-4 text-[12px] font-medium text-bronze"
              >
                <div className="md:col-span-3">Sector</div>
                <div className="md:col-span-4">Primary bottleneck</div>
                <div className="md:col-span-3">Connected system</div>
                <div className="md:col-span-2 text-right">Action</div>
              </div>

              <div>
                {SOLUTIONS.map((solution) => {
                  const connectedServices = solution.relevantServices
                    .map((slug) => SERVICE_TITLE_BY_SLUG.get(slug))
                    .filter((title): title is string => Boolean(title));

                  return (
                    <div
                      key={solution.slug}
                      className="grid grid-cols-1 md:grid-cols-12 gap-y-4 md:gap-x-6 border-b border-theme-ink/12 py-6 md:py-7 items-start"
                    >
                      <div className="md:col-span-3 flex items-baseline gap-3">
                        <span className="tabular-nums text-[12px] font-medium text-bronze">
                          {solution.number}
                        </span>
                        <Link
                          href={`/solutions/${solution.slug}`}
                          className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold tracking-[-0.02em] text-theme-ink transition-colors duration-200 hover:text-bronze"
                        >
                          {solution.title}
                        </Link>
                      </div>

                      <div className="md:col-span-4">
                        <span className="block md:hidden text-[12px] font-medium text-bronze mb-1">
                          Primary bottleneck
                        </span>
                        <p className="text-[14px] leading-[1.6] text-theme-ink/78">
                          {solution.bottlenecks[0]}
                        </p>
                      </div>

                      <div className="md:col-span-3">
                        <span className="block md:hidden text-[12px] font-medium text-bronze mb-1">
                          Connected system
                        </span>
                        <p className="text-[14px] font-medium leading-[1.45] text-theme-ink">
                          {solution.systemArchitecture[0].stage}
                        </p>
                        {connectedServices.length > 0 && (
                          <p className="mt-1.5 text-[12.5px] leading-[1.5] text-theme-ink/62">
                            {connectedServices.join(" · ")}
                          </p>
                        )}
                      </div>

                      <div className="md:col-span-2 flex md:justify-end pt-1 md:pt-0">
                        <Link
                          href={`/solutions/${solution.slug}`}
                          className="group inline-flex items-center gap-1.5 border-b border-theme-ink/28 pb-0.5 text-[13.5px] font-medium text-theme-ink transition-colors duration-200 hover:border-theme-ink hover:text-bronze"
                        >
                          <span>View dossier</span>
                          <span
                            aria-hidden="true"
                            className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 4. Outside These Sectors Band */}
      <Section theme="navy">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-champagne/65"
                  />
                  <p className="text-[12.5px] md:text-[13px] font-medium tracking-[-0.005em] text-champagne">
                    Outside these sectors?
                  </p>
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] lg:text-[48px] font-semibold tracking-[-0.03em] leading-[1.08] text-theme-on-dark">
                  Strong systems translate cleanly across specialized B2B firms.
                </h2>
              </div>

              <div className="lg:col-span-5 lg:pb-1 lg:pl-6 max-w-[470px]">
                <p className="text-[15.5px] md:text-[16.5px] font-normal leading-[1.68] text-theme-on-dark/76">
                  If your business relies on qualified inbound demand, credible
                  digital presentation, and dependable operational follow-through,
                  our model applies cleanly—even when your sector is niche.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Link
                    href="/#capabilities"
                    className="inline-flex items-center justify-center rounded-full bg-champagne px-7 py-3.5 text-[14px] md:text-[15px] font-semibold tracking-[-0.01em] text-theme-dark transition-colors duration-200 hover:bg-champagne-soft"
                  >
                    Explore capabilities
                  </Link>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1.5 border-b border-theme-on-dark/30 pb-0.5 text-[14px] md:text-[15px] font-medium text-theme-on-dark/88 transition-colors duration-200 hover:border-champagne hover:text-champagne"
                  >
                    <span>Start a conversation</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 5. Final CTA */}
      <FinalCta topDivider={true} />
    </>
  );
}
