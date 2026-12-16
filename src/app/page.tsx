import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { WhyWorkWithUs } from "@/components/WhyWorkWithUs";
import { ServicePreview } from "@/components/ServicePreview";
import { IndustryRow } from "@/components/IndustryRow";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";
import { SOLUTIONS } from "@/data/solutions";
import { CONCEPT_PROJECTS } from "@/data/work";
import { FAQ_ITEMS } from "@/data/faq";
import {
  PROCESS_STEPS,
  ENGAGEMENT_MODELS,
} from "@/data/site";

const HOMEPAGE_SERVICES = [
  {
    number: "01",
    title: "SEO, AEO & GEO",
    description:
      "Rank on Google, and show up when your customers ask ChatGPT, Gemini or Perplexity who to hire.",
    href: "/services/growth-marketing",
    previewSlug: "growth-marketing",
  },
  {
    number: "02",
    title: "Performance Marketing",
    description:
      "Meta and Google ads that bring buyers, not just clicks. We track every dollar to a lead or a sale.",
    href: "/services/data-intelligence",
    previewSlug: "data-intelligence",
  },
  {
    number: "03",
    title: "Website Development",
    description:
      "Fast, mobile-first websites built to turn visitors into calls and orders.",
    href: "/services/web-development",
    previewSlug: "web-development",
  },
  {
    number: "04",
    title: "Software Development",
    description:
      "Custom tools, dashboards and apps, built by our in-house developers.",
    href: "/services/technology-partnerships",
    previewSlug: "technology-partnerships",
  },
  {
    number: "05",
    title: "Workflow Automation",
    description:
      "We connect your CRM, email, WhatsApp and spreadsheets with n8n so the busywork runs on its own.",
    href: "/services/ai-automation",
    previewSlug: "ai-automation",
  },
  {
    number: "06",
    title: "Media Planning & Films",
    description:
      "TV spots, brand films and media buys planned around your budget, not ours.",
    href: "/services/creative-branding",
    previewSlug: "creative-branding",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* SECTION 01 — HERO */}
      <section
        data-theme="navy"
        className="hero-split flex flex-col justify-between text-theme-on-dark md:flex-row md:items-center"
      >
        {/* Layer 0: Full-width background image */}
        <div className="hero-split__media order-2 md:order-none">
          <Image
            src="/assets/hero/hero-studio.webp"
            alt="Architectural glass-partitioned creative and technology consultancy studio"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Layer 2: Hero text content (Layer 1 gradient sits in .hero-split::after) */}
        <Container className="hero-split__content order-1 md:order-none pt-[104px] pb-[32px] md:pt-[124px] md:pb-[96px]">
          <div className="max-w-[520px] md:w-[44%] lg:w-[39%]">
            <p className="text-[12px] md:text-[13px] font-medium tracking-[0.14em] text-champagne">
              For small businesses, startups and agencies who are done overpaying.  
            </p>

             <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-[31px] sm:text-[37px] md:text-[44px] lg:text-[clamp(2.45rem,4vw,4.25rem)] font-bold tracking-[-0.035em] leading-[1.06] text-theme-on-dark">
            Your Growth <br />
            <span className="sm:whitespace-nowrap">Our Responsibility.</span>
            </h1>
            <p className="mt-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] text-[var(--color-hero-body)]">
              From SEO & MEDIA BUYING to WEBSITES & AUTOMATION , we treat every dollar of your budget & every decision as if our own reputation depend on it.
              
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-champagne text-theme-dark px-7 py-4 text-[15px] font-semibold tracking-[-0.01em] rounded-[2px] hover:bg-[var(--color-champagne-deep)] transition-colors duration-200"
              >
                Let&apos;s talk about growth
              </Link>
              <Link
                href="#capabilities"
                className="inline-flex items-center justify-center bg-transparent text-theme-on-dark border border-theme-on-dark/25 px-6 py-4 text-[15px] font-medium tracking-[-0.01em] rounded-[2px] hover:border-champagne hover:text-champagne transition-colors duration-200"
              >
                Explore what we do →
              </Link>
            </div>

            <p className="mt-10 text-[13px] tracking-[0.02em] text-[var(--color-hero-body)]/75">
              Retainer starts at $149 a month with No Lock-in.
            </p>
          </div>
        </Container>
      </section>

      {/* SECTION 02 — CLIENT SHOWCASE (Honest Placeholders) */}
      <Section theme="navy" spacing="compact" topDivider>
        <Container>
          <div className="flex flex-col md:flex-col md:items-center justify-between gap-6 md:gap-9">
            <p className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.14em] text-theme-on-dark/55 shrink-0">
              Businesses that grow with us
            </p>

            <div className="marquee-viewport flex-1 min-w-0">
              <div className="marquee-track">
                {[0, 1].map((groupIdx) => (
                  <div
                    key={groupIdx}
                    aria-hidden={groupIdx === 1}
                    className="flex items-center gap-6 lg:gap-8 pr-6 lg:pr-8 shrink-0"
                  >
                    {[0, 1, 2].map((repeatIdx) =>
                      [
                        "Partner Slot 01",
                        "Partner Slot 02",
                        "Partner Slot 03",
                        "Partner Slot 04",
                      ].map((slot) => (
                        <div
                          key={`${groupIdx}-${repeatIdx}-${slot}`}
                          className="shrink-0 whitespace-nowrap border border-theme-on-dark/15 px-4 py-2 text-[12px] tracking-[0.08em] uppercase text-theme-on-dark/45"
                        >
                          {slot}
                        </div>
                      ))
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* SECTION 03 — THE CHALLENGE */}
<Section theme="white">
  <Container>
    <Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7">
          <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/55">
            THE CHALLENGE
          </p>
          <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.8vw,5.25rem)] font-bold tracking-[-0.035em] leading-[1.04] text-theme-ink">
            You&rsquo;ve probably been facing this Before.
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pt-10 max-w-[520px] space-y-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] text-theme-ink/75">
          <p>
            You&apos;ve got one team handling your website, another running ads,
            someone else managing SEO and a collection of tools that barely talk
            to each other.
          </p>
          <p>
            Leads get missed. Reports don&apos;t tell the whole story. Routine
            work takes up hours that could be spent growing the business.
          </p>
          <p className="pt-1 font-medium text-theme-ink">
            It isn&apos;t a lack of tools. It&apos;s a lack of connection
            between them.
          </p>
        </div>
      </div>
    </Reveal>
  </Container>
</Section>

{/* SECTION 04 — OUR SOLUTION */}
<Section theme="white" topDivider>
  <Container>
    <Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Moved to Right on Desktop (cols 8–12) */}
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.8vw,5.25rem)] font-bold tracking-[-0.035em] leading-[1.04] text-theme-ink">
            Everyone working towards the same goal.
          </h2>
        </div>

        {/* Moved to Left on Desktop (cols 1–6) */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pt-8 max-w-[560px]">
          <div className="space-y-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.7] text-theme-ink/75">
            <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
              A BETTER WAY TO WORK
            </p>
            <p>
              We connect the pieces that move your business forward. From
              attracting the right customers to building the websites,
              technology and automated systems that help you serve them.
            </p>
            <p>
              No disconnected efforts. No unnecessary complexity.{" "}
              <span className="font-medium text-theme-ink">
                Just a clearer way to get things done.
              </span>
            </p>
          </div>

          <div className="mt-9">
            <ButtonLink href="/about" theme="white" variant="text">
              That&apos;s what working with us looks like →
            </ButtonLink>
          </div>
        </div>
      </div>
    </Reveal>
      </Container>
    </Section>

      {/* SECTION 05 — WHY BRAND */}
      <Section id="why-work-with-us" theme="white" topDivider>
        <Container>
          <WhyWorkWithUs />
        </Container>
      </Section>

      {/* SECTION 06 — SERVICES */}
      <Section id="capabilities" theme="white" topDivider>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
                OUR CAPABILITIES
              </p>
             <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.8vw,5.25rem)] font-bold tracking-[-0.035em] leading-[1.04] text-theme-ink">
                Everything you need to grow, from one team
              </h2>
            </Reveal>

            <div className="lg:col-span-8 border-t border-theme-ink/15">
              {HOMEPAGE_SERVICES.map((service) => (
                <Link
                  key={service.number}
                  href={service.href}
                  className="group block border-b border-theme-ink/15 py-7 md:py-9 transition-colors duration-200 hover:border-theme-ink/45"
                >
                  <div className="flex items-start sm:items-center gap-4 md:gap-6">
                    <span className="w-7 shrink-0 pt-1.5 sm:pt-0 text-[12px] font-medium tracking-[0.1em] text-theme-ink/45">
                      {service.number}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-[family-name:var(--font-manrope)] text-[22px] sm:text-[24px] md:text-[27px] font-semibold tracking-[-0.025em] leading-[1.15] text-theme-ink transition-transform duration-200 group-hover:translate-x-1">
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-[440px] text-[14px] md:text-[15px] font-normal leading-[1.6] text-theme-ink/68">
                        {service.description}
                      </p>
                    </div>

                    <div className="hidden sm:block w-[144px] md:w-[168px] shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5">
                      <ServicePreview slug={service.previewSlug} size="compact" />
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-6 shrink-0 pt-1 sm:pt-0 text-right text-[20px] text-theme-ink/65 transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-theme-ink"
                    >
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* SECTION 07 — INDUSTRY SOLUTIONS */}
      <Section theme="navy">
        <Container>
          <Reveal>
            <SectionHeader
              theme="navy"
              layout="split"
              displayScale="editorial"
              label="WHO WE WORK WITH"
              headline="Your business has its own challenges. We understand that."
              description="Whether you want more customers, a better online presence or smoother operations, we bring the right people and solutions together to make it happen."
            />
          </Reveal>

          <div className="mt-14 pt-12 border-t border-theme-on-dark/15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 md:gap-6">
            {SOLUTIONS.map((solution, idx) => (
              <IndustryRow
                key={solution.slug}
                solution={solution}
                index={idx}
                theme="navy"
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* SECTION 08 — SELECTED WORK */}
      <Section theme="white">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
                  What we build
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[34px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.6vw,4.75rem)] font-bold tracking-[-0.03em] leading-[1.05] text-theme-ink">
                  Work that speaks for itself. 
                </h2>
              </div>

              <div className="lg:col-span-4 lg:col-start-9 max-w-[480px] space-y-5 lg:pb-1">
                <p className="text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] text-theme-ink/72">
                  A look at the digital experiences, systems and campaigns
                  we&apos;ve built. Presented below as internal concept
                  demonstrations.
                </p>
                <ButtonLink href="/work" theme="white" variant="text">
                  View all work →
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 md:mt-16">
            <ProjectShowcase projects={CONCEPT_PROJECTS} />
          </div>
        </Container>
      </Section>

      {/* SECTION 09 — PARTNERSHIPS */}
      <Section theme="white" topDivider>
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-6">
                <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
                  FOR AGENCIES &amp; PARTNERS
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[28px] sm:text-[34px] md:text-[40px] font-semibold tracking-[-0.025em] leading-[1.15] text-theme-ink">
                  You bring the clients. We&apos;ll help deliver the work.
                </h2>
              </div>

              <div className="lg:col-span-5 lg:col-start-8 lg:pt-8 max-w-[520px]">
                <p className="text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.7] text-theme-ink/75">
                  Expand your services without expanding your team. We provide
                  the technical and creative execution behind your brand, with
                  clear scopes and dependable delivery.
                </p>
                <div className="mt-8">
                  <ButtonLink href="/partnerships" theme="white" variant="text">
                    Explore partnership opportunities →
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* SECTION 10 — HOW WE WORK */}
      <Section id="how-we-work" theme="white" topDivider>
        <Container>
          <Reveal>
            <SectionHeader
              theme="white"
              displayScale="editorial"
              label="HOW WE WORK"
              headline="Clear from the first conversation."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border-t border-theme-ink/15">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.05}>
                <div
                  className={`py-8 md:py-12 ${
                    idx < PROCESS_STEPS.length - 1
                      ? "border-b md:border-b-0 md:border-r border-theme-ink/15 md:pr-8"
                      : ""
                  } ${idx > 0 ? "md:pl-8" : ""}`}
                >
                  <span className="block font-[family-name:var(--font-manrope)] text-[36px] md:text-[44px] font-bold tracking-[-0.03em] leading-none text-theme-ink/20">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-[family-name:var(--font-manrope)] text-[26px] md:text-[32px] font-semibold tracking-[-0.025em] leading-[1.15] text-theme-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3.5 max-w-[340px] text-[14px] md:text-[15px] font-normal leading-[1.65] text-theme-ink/70">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* SECTION 11 — ENGAGEMENT & PRICING */}
      <Section theme="white" topDivider>
        <Container>
          <Reveal>
            <SectionHeader
              theme="white"
              layout="split"
              displayScale="editorial"
              label="WORKING TOGETHER"
              headline="A setup that makes sense for your business."
              description="Start with a focused requirement or bring us in as your ongoing growth partner."
            />
          </Reveal>

          <div className="mt-14 border-t border-theme-ink/15">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.label}
                className="border-b border-theme-ink/15 py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-4">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-theme-ink">
                    {model.label}
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <p className="max-w-[580px] text-[clamp(0.95rem,1.1vw,1.08rem)] font-normal leading-[1.68] text-theme-ink/72">
                    {model.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <ButtonLink href="/contact" theme="white" variant="text">
              Discuss your requirements →
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* SECTION 12 — FAQ */}
      <Section theme="navy">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
              <SectionHeader
                theme="navy"
                label="COMMON QUESTIONS"
                headline="Have Questions ? Get it solved here !!"
              />
            </Reveal>

            <div className="lg:col-span-7 lg:col-start-6">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </Container>
      </Section>

      {/* SECTION 13 — FINAL CTA */}
      <FinalCta />
    </>
  );
}
