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
    category: "Search & AI",
    shortTag: "SEO",
    title: "SEO, AEO & GEO",
    description:
      "Rank on Google, and show up when your customers ask ChatGPT, Gemini or Perplexity who to hire.",
    deliverables: [
      "Technical SEO audits & schema architecture",
      "Answer-engine & AI citation optimization",
      "High-intent commercial landing pages",
    ],
    href: "/services/growth-marketing",
    previewSlug: "growth-marketing",
    imageSrc: "/assets/services/capability-seo.jpg",
    imageAlt: "Dark architectural glass prisms refracting champagne light symbolizing search and AI visibility",
  },
  {
    number: "02",
    category: "Paid Acquisition",
    shortTag: "PAID",
    title: "Performance Marketing",
    description:
      "Meta and Google ads built for qualified buyers, not vanity clicks. Every dollar tracked to pipeline.",
    deliverables: [
      "Google Search, Shopping & Meta ad campaigns",
      "Conversion tracking & CRM pipeline attribution",
      "Weekly creative testing & ROAS optimization",
    ],
    href: "/services/data-intelligence",
    previewSlug: "data-intelligence",
    imageSrc: "/assets/services/capability-performance.jpg",
    imageAlt: "Ascending obsidian stone monoliths with brass accents symbolizing precision growth",
  },
  {
    number: "03",
    category: "Web Engineering",
    shortTag: "WEB",
    title: "Website Development",
    description:
      "Fast, mobile-first websites engineered to convert visitors into qualified calls and orders.",
    deliverables: [
      "Custom Next.js & headless CMS builds",
      "Core Web Vitals & mobile speed optimization",
      "Conversion-focused UX & lead capture flows",
    ],
    href: "/services/web-development",
    previewSlug: "web-development",
    imageSrc: "/assets/work/automation-workspace.webp",
    imageAlt: "Minimalist walnut desk and laptop workstation representing modern web engineering",
  },
  {
    number: "04",
    category: "Custom Software",
    shortTag: "DEV",
    title: "Software Development",
    description:
      "Custom tools, dashboards and web apps engineered cleanly by our in-house developers.",
    deliverables: [
      "Client portals & internal operations dashboards",
      "API integrations & custom backend services",
      "Scalable web applications & MVPs",
    ],
    href: "/services/technology-partnerships",
    previewSlug: "technology-partnerships",
    imageSrc: "/assets/services/capability-software.jpg",
    imageAlt: "Precision interlocking obsidian aluminum and smoked glass modular blocks",
  },
  {
    number: "05",
    category: "Automation",
    shortTag: "AUTO",
    title: "Workflow Automation",
    description:
      "We connect your CRM, email, WhatsApp and spreadsheets with n8n so busywork runs on its own.",
    deliverables: [
      "n8n workflow orchestration & webhook routing",
      "WhatsApp, email & CRM lead follow-up automation",
      "Automated reporting & billing sync",
    ],
    href: "/services/ai-automation",
    previewSlug: "ai-automation",
    imageSrc: "/assets/editorial/architectural-geometry.webp",
    imageAlt: "Architectural concrete geometry and light aperture symbolizing structured workflow automation",
  },
  {
    number: "06",
    category: "Media & Film",
    shortTag: "FILM",
    title: "Media Planning & Films",
    description:
      "TV spots, brand films and media buys planned strictly around your budget and objectives.",
    deliverables: [
      "Brand films, commercial shoots & ad creative",
      "Cross-channel TV, digital & OOH media buying",
      "Budget-first reach & frequency planning",
    ],
    href: "/services/creative-branding",
    previewSlug: "creative-branding",
    imageSrc: "/assets/industries/agencies.webp",
    imageAlt: "Moody architectural studio space with warm pendant lighting representing media and brand films",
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
          <div className="max-w-[540px] md:w-[46%] lg:w-[41%]">
            <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-champagne">
              Growth, engineering &amp; automation
            </p>

            <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-[32px] sm:text-[38px] md:text-[46px] lg:text-[clamp(2.55rem,4.1vw,4.35rem)] font-bold tracking-[-0.035em] leading-[1.06] text-theme-on-dark">
              Your Growth. <br />
              <span className="sm:whitespace-nowrap">Our Responsibility.</span>
            </h1>
            <p className="mt-6 text-[clamp(0.95rem,1.15vw,1.12rem)] font-normal leading-[1.68] text-[var(--color-hero-body)] text-balance">
              From search and media buying to websites and automation, we treat
              every dollar of your budget and every decision as if our own
              reputation depends on it.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center bg-champagne text-theme-dark px-7 py-4 text-[15px] font-semibold tracking-[-0.01em] rounded-[4px] hover:bg-[var(--color-champagne-deep)] transition-colors duration-200"
              >
                Let&apos;s talk about growth
              </Link>
              <Link
                href="#capabilities"
                className="inline-flex w-full sm:w-auto items-center justify-center bg-transparent text-theme-on-dark border border-theme-on-dark/28 px-6 py-4 text-[15px] font-medium tracking-[-0.01em] rounded-[4px] hover:border-champagne hover:text-champagne transition-colors duration-200"
              >
                Explore what we do →
              </Link>
            </div>

            <p className="mt-8 text-[13px] tracking-[0.02em] text-[var(--color-hero-body)]/78">
              Flexible project scopes or monthly retainers. Zero lock-in.
            </p>
          </div>
        </Container>
      </section>

      {/* SECTION 02 — CAPABILITY DISCIPLINE MARQUEE */}
      <Section theme="navy" spacing="compact" topDivider>
        <Container className="overflow-hidden">
          <div className="flex flex-col items-center gap-6 w-full min-w-0">
            <p className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.16em] text-theme-on-dark/55 shrink-0">
              One integrated team across every growth discipline
            </p>

            <div className="marquee-viewport w-full min-w-0">
              <div className="marquee-track">
                {[0, 1].map((groupIdx) => (
                  <div
                    key={groupIdx}
                    aria-hidden={groupIdx === 1}
                    className="flex items-center gap-8 lg:gap-12 pr-8 lg:pr-12 shrink-0"
                  >
                    {[
                      "Search & AI Visibility",
                      "Paid Acquisition",
                      "Web Engineering",
                      "Custom Software",
                      "n8n Automation",
                      "Media & Brand Films",
                    ].map((discipline) => (
                      <div
                        key={`${groupIdx}-${discipline}`}
                        className="flex items-center gap-8 lg:gap-12 shrink-0 whitespace-nowrap"
                      >
                        <span className="text-[12px] md:text-[13px] font-medium tracking-[0.12em] uppercase text-theme-on-dark/70">
                          {discipline}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-champagne/60"
                        />
                      </div>
                    ))}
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
          <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.6vw,4.85rem)] font-bold tracking-[-0.035em] leading-[1.04] text-theme-ink text-balance">
            You&rsquo;ve probably been facing this before.
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pt-10 max-w-[520px] space-y-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] text-theme-ink/75">
          <p>
            You&rsquo;ve got one team handling your website, another running ads,
            someone else managing SEO and a collection of tools that barely talk
            to each other.
          </p>
          <p>
            Leads get missed. Reports don&rsquo;t tell the whole story. Routine
            work takes up hours that could be spent growing the business.
          </p>
          <p className="pt-1 font-medium text-theme-ink">
            It isn&rsquo;t a lack of tools. It&rsquo;s a lack of connection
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
        {/* Right Column on Desktop (cols 8–12): Eyebrow + Headline */}
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/55">
            A BETTER WAY TO WORK
          </p>
          <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.4vw,4.5rem)] font-bold tracking-[-0.035em] leading-[1.04] text-theme-ink text-balance">
            Everyone working towards the same goal.
          </h2>
        </div>

        {/* Left Column on Desktop (cols 1–6): Body Copy */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pt-10 max-w-[560px]">
          <div className="space-y-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.7] text-theme-ink/75">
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
              That&rsquo;s what working with us looks like →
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
                  WHAT WE BUILD
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[34px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.6vw,4.75rem)] font-bold tracking-[-0.03em] leading-[1.05] text-theme-ink text-balance">
                  Systems crafted to perform.
                </h2>
              </div>

              <div className="lg:col-span-4 lg:col-start-9 max-w-[480px] space-y-5 lg:pb-1">
                <p className="text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] text-theme-ink/72">
                  Explore our architecture standards across web platforms,
                  automation engines, campaigns and brand systems.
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
                  <span className="block font-[family-name:var(--font-manrope)] text-[36px] md:text-[44px] font-bold tracking-[-0.03em] leading-none text-theme-ink/40 tabular-nums">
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
                  <p className="max-w-[740px] text-[clamp(0.95rem,1.1vw,1.08rem)] font-normal leading-[1.68] text-theme-ink/75">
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
                headline="Straight answers before we start."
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
