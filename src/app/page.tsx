import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { WhyWorkWithUs } from "@/components/WhyWorkWithUs";
import { CapabilitiesShowcase } from "@/components/CapabilitiesShowcase";
import { IndustryRow } from "@/components/IndustryRow";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { PricingPreview } from "@/components/PricingPreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";
import { SOLUTIONS } from "@/data/solutions";
import { CONCEPT_PROJECTS } from "@/data/work";
import { FAQ_ITEMS } from "@/data/faq";
import {
  PROCESS_STEPS,
  PARTNER_PRINCIPLES,
} from "@/data/site";

const HOMEPAGE_SERVICES = [
  {
    number: "01",
    category: "Search & AI",
    title: "SEO, AEO & GEO",
    description:
      "Rank on Google—and show up when customers ask ChatGPT, Gemini, or Perplexity who to hire.",
    deliverables: [
      "Technical SEO audits & schema architecture",
      "Answer-engine & AI citation optimization",
      "High-intent commercial landing pages",
    ],
    href: "/services/growth-marketing",
    previewSlug: "growth-marketing",
    imageSrc: "/assets/services/seo aeo geo.png",
    imageAlt: "SEO, AEO and GEO search visibility visual",
  },
  {
    number: "02",
    category: "Paid Acquisition",
    title: "Performance Marketing",
    description:
      "Meta and Google ads built for buyers, not just clicks. Every dollar is tracked to a real lead or sale.",
    deliverables: [
      "Google Search, Shopping & Meta ad campaigns",
      "Conversion tracking & CRM pipeline attribution",
      "Weekly creative testing & ROAS optimization",
    ],
    href: "/services/data-intelligence",
    previewSlug: "data-intelligence",
    imageSrc: "/assets/services/performance-marketing.jpg",
    imageAlt: "Performance marketing campaign and analytics visual",
  },
  {
    number: "03",
    category: "Web Engineering",
    title: "Website Development",
    description:
      "Fast, mobile-first websites engineered to turn visitors into calls and orders.",
    deliverables: [
      "Custom Next.js & headless CMS builds",
      "Core Web Vitals & mobile speed optimization",
      "Conversion-focused UX & lead capture flows",
    ],
    href: "/services/web-development",
    previewSlug: "web-development",
    imageSrc: "/assets/services/web-development.jpg",
    imageAlt: "Website development interface and engineering visual",
  },
  {
    number: "04",
    category: "Custom Software",
    title: "Software Development",
    description:
      "Custom tools, dashboards, and apps built directly by our in-house developers.",
    deliverables: [
      "Client portals & internal operations dashboards",
      "API integrations & custom backend services",
      "Scalable web applications & MVPs",
    ],
    href: "/services/technology-partnerships",
    previewSlug: "technology-partnerships",
    imageSrc: "/assets/services/software dev.jpg",
    imageAlt: "Custom software development workspace visual",
  },
  {
    number: "05",
    category: "Automation",
    title: "Workflow Automation",
    description:
      "We connect your CRM, email, WhatsApp, and spreadsheets with n8n so the busywork runs itself.",
    deliverables: [
      "n8n workflow orchestration & webhook routing",
      "WhatsApp, email & CRM lead follow-up automation",
      "Automated reporting & billing sync",
    ],
    href: "/services/ai-automation",
    previewSlug: "ai-automation",
    imageSrc: "/assets/services/automation.jpg",
    imageAlt: "Workflow automation and systems integration visual",
  },
  {
    number: "06",
    category: "Media & Film",
    title: "Media Planning & Films",
    description:
      "TV spots, brand films, and media buys built around your budget, not ours.",
    deliverables: [
      "Brand films, commercial shoots & ad creative",
      "Cross-channel TV, digital & OOH media buying",
      "Budget-first reach & frequency planning",
    ],
    href: "/services/creative-branding",
    previewSlug: "creative-branding",
    imageSrc: "/assets/services/media planner.webp",
    imageAlt: "Media planning and brand film production visual",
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
            sizes="10vw"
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
            The Challenge
          </p>
          <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.8vw,5.25rem)] font-bold tracking-[-0.035em] leading-[1.04] text-theme-ink">
            Chances are, you&rsquo;ve been down this road before.
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pt-10 max-w-[520px] space-y-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] text-theme-ink/75">
          <p>
            You bring on an agency at $3,000 a month. What you get is a junior
            account manager, a monthly PDF report, and a lot of talk about
            &ldquo;optimizing&rdquo;&mdash;while your phone isn&rsquo;t ringing
            any more than it did before.
          </p>
          <p>
            So you pivot to a freelancer. It saves money upfront, until they go
            quiet halfway through the project.
          </p>
          <p>
            Now it&rsquo;s 11 pm, and you&rsquo;re trying to figure out your own
            marketing between invoices and customer calls&mdash;wondering if any
            of it is actually moving the needle.
          </p>
          <p className="pt-1 font-medium text-theme-ink">
            It does work. You just haven&rsquo;t worked with a partner who
            treats your business like their own.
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
            Built for businesses your size.
          </h2>
        </div>

        {/* Moved to Left on Desktop (cols 1–6) */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pt-8 max-w-[560px]">
          <div className="space-y-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.7] text-theme-ink/75">
            <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
              The Solution
            </p>
            <p>
              Big agencies need $10,000-a-month retainers just to keep their
              doors open. We built our model for owners who care about every
              hard-earned dollar&mdash;because we&rsquo;re business owners
              ourselves.
            </p>
            <p>
              Instead of leaving you to juggle disconnected tools and scattered
              vendors, we step in as your single, integrated
              partner&mdash;bringing automation, technology, and growth
              marketing together under one roof.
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
      <CapabilitiesShowcase services={HOMEPAGE_SERVICES} />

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

      {/* PRICING PREVIEW */}
      <PricingPreview />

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
                  Run an agency? We&rsquo;ll be the team behind your team.
                </h2>
              </div>

              <div className="lg:col-span-5 lg:col-start-8 lg:pt-8 max-w-[520px]">
                <p className="text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.7] text-theme-ink/75">
                  Offer SEO, ads, websites, and automation under your own brand.
                  We handle the delivery quietly in the background with your
                  logo on every report&mdash;your clients never hear our name.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-theme-ink/12 pt-5 text-[14px] md:text-[15px] text-theme-ink/80">
                  {[
                    "Fully white-labeled reports and dashboards",
                    "NDA signed before the first brief",
                    "Partner pricing that protects your margins",
                    "Expand your services without adding headcount",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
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

          <div className="mt-14 grid grid-cols-1 items-center md:grid-cols-3 border-t border-theme-ink/15">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.05}>
                <div
                  className={`py-8 md:py-12 ${
                    idx < PROCESS_STEPS.length - 1
                      ? "border-b md:border-b-0 md:border-r border-theme-ink/15 md:pr-8"
                      : ""
                  } ${idx > 0 ? "md:pl-8" : ""}`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-[family-name:var(--font-manrope)] text-[36px] md:text-[44px] font-bold tracking-[-0.03em] leading-none text-theme-ink/20">
                      {step.number}{". "}{step.title}
                    </span>
                    <span className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.14em] text-theme-ink/55">
                      
                    </span>
                  </div>
                  <h3 className="mt-6 font-[family-name:var(--font-manrope)] text-[26px] md:text-[32px] font-semibold tracking-[-0.025em] leading-[1.15] text-theme-ink">
                    {step.subtitle}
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
              label="What “Partner” Means Here"
              headline="We don’t do “agency.” We do partnership."
              description="Your goals go in the contract. Before we start, we agree on the numbers that matter to you: leads, sales, traffic or cost per lead. We write them into the agreement we both sign."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 border-t border-theme-ink/15">
            {PARTNER_PRINCIPLES.map((item, idx) => (
              <div
                key={item.label}
                className={`border-b border-theme-ink/15 py-6 md:py-7 ${
                  idx % 2 === 0 ? "md:border-r md:pr-8" : "md:pl-8"
                }`}
              >
                <h3 className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.14em] text-theme-ink">
                  {item.label}
                </h3>
                <p className="mt-2 max-w-[460px] text-[14px] md:text-[15px] font-normal leading-[1.6] text-theme-ink/72">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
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
