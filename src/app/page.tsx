import type { Metadata } from "next";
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
import { PartnershipSystem } from "@/components/PartnershipSystem";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";
import { ArchitecturalHero3D } from "@/components/ArchitecturalHero3D";
import { JsonLd } from "@/components/JsonLd";
import { SOLUTIONS } from "@/data/solutions";
import { CONCEPT_PROJECTS } from "@/data/work";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_CONFIG, PRICING_PLANS } from "@/data/site";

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
    imageSrc: "/assets/services/seo-aeo-geo.webp",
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
    imageSrc: "/assets/services/performance-marketing.webp",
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
    imageSrc: "/assets/services/web-development.webp",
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
    imageSrc: "/assets/services/software-dev.webp",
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
    imageSrc: "/assets/services/automation.webp",
    imageAlt: "Workflow automation and systems integration visual",
  },
  {
    number: "06",
    category: "Creative & Video",
    title: "Video Editing & Graphic Design",
    description:
      "Scroll-stopping video edits, motion graphics, and brand visuals crafted to elevate every campaign.",
    deliverables: [
      "Short-form reels, product videos & ad edits",
      "Brand identity, social graphics & pitch decks",
      "Motion design & conversion-ready ad creatives",
    ],
    href: "/services/creative-branding",
    previewSlug: "creative-branding",
    imageSrc: "/assets/services/video-graphic-design.webp",
    imageAlt: "Video editing and graphic design production visual",
  },
] as const;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.siteUrl}/#webpage`,
      url: `${SITE_CONFIG.siteUrl}/`,
      name: "Cincronates | Digital Growth, Web, Software & AI Automation",
      description:
        "Cincronates is a digital growth, web engineering, and AI automation partner helping startups, local businesses, and agencies grow with clear pricing.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_CONFIG.siteUrl}/#website` },
      about: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
      author: {
        "@type": "Organization",
        name: SITE_CONFIG.authorName,
        url: `${SITE_CONFIG.siteUrl}/about`,
      },
      datePublished: SITE_CONFIG.datePublished,
      dateModified: SITE_CONFIG.dateModified,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "#hero-summary", "#faq-heading"],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_CONFIG.siteUrl}/`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      description:
        "Straight answers about our services, pricing, ownership, AEO, GEO, automation, and working process.",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "OfferCatalog",
      name: "Digital Growth, Engineering & Automation Plans",
      itemListElement: PRICING_PLANS.map((plan) => ({
        "@type": "Offer",
        name: `${plan.name} Plan`,
        description: `${plan.bestFor}. Includes: ${plan.included.join(", ")}.`,
        priceCurrency: "USD",
        price:
          plan.id === "starter"
            ? "149"
            : plan.id === "growth"
              ? "399"
              : "1500",
        url: `${SITE_CONFIG.siteUrl}/contact?plan=${plan.id}`,
      })),
    },
    {
      "@type": "ItemList",
      name: "Core Services",
      itemListElement: HOMEPAGE_SERVICES.map((service, idx) => ({
        "@type": "Service",
        position: idx + 1,
        name: service.title,
        description: service.description,
        provider: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
        url: `${SITE_CONFIG.siteUrl}${service.href}`,
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      {/* SECTION 01 — HERO */}
      <section
        data-theme="navy"
        className="hero-split flex flex-col justify-between text-theme-on-dark"
      >
        {/* Layer 0: Monolith Sculpture + Rotating Ambient Champagne Light Stage */}
        <div className="hero-split__media order-2 md:order-none">
          <ArchitecturalHero3D />
        </div>

        {/* Layer 2: Hero text content (Layer 1 gradient sits in .hero-split::after) */}
        <Container className="hero-split__content order-1 md:order-none flex-1 flex items-center pt-[108px] pb-[40px] md:pt-[120px] md:pb-[72px]">
          <div className="max-w-[600px] md:w-[50%] lg:w-[46%]">
            <p className="hero-enter flex items-center gap-4 text-[11px] md:text-[12px] font-medium uppercase tracking-[0.16em] text-champagne/90">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-9 shrink-0 bg-champagne/65"
              />
              <span>For startups, local businesses &amp; agencies</span>
            </p>

            <h1
              id="hero-heading"
              className="hero-enter hero-enter-delay-1 mt-6 font-[family-name:var(--font-manrope)] text-[38px] sm:text-[48px] md:text-[54px] lg:text-[clamp(3rem,4.9vw,5rem)] font-semibold tracking-[-0.035em] leading-[1.02] text-theme-on-dark"
            >
              Your Growth{" "}
              <br />
              <span className="sm:whitespace-nowrap">
                Our{" "}
                <span className="text-champagne">Responsibility</span>
              </span>
            </h1>

            <p
              id="hero-summary"
              className="hero-enter hero-enter-delay-2 mt-6 max-w-[44ch] text-[clamp(0.95rem,1.12vw,1.08rem)] font-normal leading-[1.68] text-[var(--color-hero-body)]"
            >
              From SEO and media buying to websites and automation, we treat
              every dollar of your budget and every decision as if our own
              reputation depends on it.
            </p>

            <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
              <Link
                href="/contact#schedule-a-call"
                className="group inline-flex items-center justify-center gap-2.5 bg-champagne text-theme-dark px-7 py-3.5 text-[14.5px] font-semibold tracking-[-0.01em] rounded-full hover:bg-champagne-soft transition-colors duration-200"
              >
                <span>Let&apos;s talk about growth</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
              <Link
                href="#capabilities"
                className="group relative inline-flex items-center gap-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] text-theme-on-dark/90 hover:text-champagne transition-colors duration-200 after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-full after:bg-theme-on-dark/35 hover:after:bg-champagne after:transition-colors after:duration-200"
              >
                <span>Explore what we do</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>

            <p className="hero-enter hero-enter-delay-4 mt-10 flex items-center gap-3.5 text-[13px] tracking-[0.01em] text-[var(--color-hero-body)]/75">
              <span
                aria-hidden="true"
                className="inline-block h-6 w-[1.5px] shrink-0 bg-champagne/65"
              />
              <span>Cincronates retainers start at $149/month with no lock-in.</span>
            </p>
          </div>
        </Container>
      </section>

      {/* SECTION 02 — CLIENT SHOWCASE */}
      <Section theme="navy" spacing="compact" topDivider>
        <Container className="overflow-hidden">
          <div className="flex flex-col md:flex-col md:items-center justify-between gap-6 md:gap-9">
            <p className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.14em] text-theme-on-dark/55 shrink-0">
              One integrated team across every growth discipline
            </p>

            <div className="marquee-viewport w-full max-w-full flex-1 min-w-0">
              <div className="marquee-track">
                {[0, 1].map((groupIdx) => (
                  <div
                    key={groupIdx}
                    aria-hidden={groupIdx === 1}
                    className="flex items-center gap-6 lg:gap-8 pr-6 lg:pr-8 shrink-0"
                  >
                    {[
                      "SEO, AEO & GEO",
                      "Performance Marketing",
                      "Website Development",
                      "Custom Software",
                      "n8n Automation",
                      "Video & Brand Design",
                    ].map((discipline) => (
                      <div
                        key={`${groupIdx}-${discipline}`}
                        className="shrink-0 whitespace-nowrap border border-theme-on-dark/15 px-4 py-2 text-[12px] tracking-[0.08em] uppercase text-theme-on-dark/65"
                      >
                        {discipline}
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
            The Challenge
          </p>
          <h2 id="challenge-heading" className="mt-5 font-[family-name:var(--font-manrope)] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.8vw,5.25rem)] font-bold tracking-[-0.035em] leading-[1.04] text-theme-ink">
            Chances are, you&rsquo;ve been down this road before.
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pt-10 max-w-[520px] space-y-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] text-theme-ink/75">
          <p>
            You pay an agency $3,000 a month and get a junior manager, a monthly
            PDF, and vague talk of &ldquo;optimizing&rdquo;&mdash;while your
            phone barely rings.
          </p>
          <p>
            So you hire a freelancer. Cheaper, until they vanish halfway through.
          </p>
          <p>
            Now it&rsquo;s 11 pm, and you&rsquo;re running your own marketing
            between invoices and calls, wondering if any of it works.
          </p>
          <p className="pt-1 font-medium text-theme-ink">
            It does. You just need a partner who treats your business like their
            own.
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
          <h2 id="solution-heading" className="mt-5 font-[family-name:var(--font-manrope)] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.8vw,5.25rem)] font-bold tracking-[-0.035em] leading-[1.04] text-theme-ink">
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
              Big agencies need $10,000-a-month retainers to survive. We built
              our model for owners who watch every dollar&mdash;because
              we&rsquo;re business owners too.
            </p>
            <p>
              Instead of leaving you to juggle scattered vendors and
              disconnected tools, we act as one integrated partner&mdash;bringing
              automation, tech, and growth marketing under one roof.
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

      {/* SECTION 05 — WHY CINCRONATES */}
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
              headingId="industries-heading"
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
                <h2 id="work-heading" className="mt-4 font-[family-name:var(--font-manrope)] text-[34px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.6vw,4.75rem)] font-bold tracking-[-0.03em] leading-[1.05] text-theme-ink">
                  Work that speaks for itself.
                </h2>
              </div>

              <div className="lg:col-span-4 lg:col-start-9 max-w-[480px] space-y-5 lg:pb-1">
                <p className="text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.68] text-theme-ink/72">
                  Live web applications, desktop software, workflow automations,
                  and published graphic design built and shipped by our team.
                </p>
                <ButtonLink href="/work" theme="white" variant="text">
                  View all work →
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 md:mt-16" />
        </Container>

        <div className="w-full px-3">
          <ProjectShowcase projects={CONCEPT_PROJECTS.slice(0, 4)} />
        </div>

        <Container>
          <div className="mt-10 md:mt-12 flex justify-center">
            <Link
              href="/work"
              className="inline-flex items-center justify-center rounded-full bg-theme-dark px-7 py-3.5 text-[14px] font-semibold tracking-[-0.01em] text-theme-on-dark hover:bg-theme-dark-accent transition-colors duration-200"
            >
              View all work →
            </Link>
          </div>
        </Container>
      </Section>

      {/* PRICING PREVIEW */}
      <PricingPreview />

      {/* SECTIONS 09–11 — UNIFIED PARTNERSHIP, PROCESS & COMMITMENT SYSTEM */}
      <PartnershipSystem />

      {/* SECTION 12 — FAQ */}
      <Section id="faq" theme="navy">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-10">
              <SectionHeader
                theme="navy"
                headingId="faq-heading"
                label="COMMON QUESTIONS"
                headline="Straight answers before we start."
              />

              {/* Structured Definition List for AEO / GEO & LLM extraction */}
              <dl className="border-t border-theme-on-dark/15 pt-6 space-y-4 text-[13.5px] leading-[1.55]">
                <div>
                  <dt className="font-semibold text-champagne">SEO</dt>
                  <dd className="mt-0.5 text-theme-on-dark/70">
                    SEO is the practice of improving site structure and content so your business ranks in{" "}
                    <a
                      href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 decoration-theme-on-dark/30 hover:text-champagne hover:decoration-champagne transition-colors"
                    >
                      Google Search
                    </a>{" "}
                    results.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-champagne">AEO</dt>
                  <dd className="mt-0.5 text-theme-on-dark/70">
                    AEO is answer engine optimization that uses structured Q&amp;A and{" "}
                    <a
                      href="https://schema.org/FAQPage"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 decoration-theme-on-dark/30 hover:text-champagne hover:decoration-champagne transition-colors"
                    >
                      Schema.org
                    </a>{" "}
                    markup for featured snippets and voice search.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-champagne">GEO</dt>
                  <dd className="mt-0.5 text-theme-on-dark/70">
                    GEO is generative engine optimization that helps ChatGPT, Gemini, and Perplexity recommend your brand.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-champagne">Workflow Automation</dt>
                  <dd className="mt-0.5 text-theme-on-dark/70">
                    Workflow automation connects your CRM, email, WhatsApp, and sheets with{" "}
                    <a
                      href="https://n8n.io/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 decoration-theme-on-dark/30 hover:text-champagne hover:decoration-champagne transition-colors"
                    >
                      n8n
                    </a>{" "}
                    so routine tasks run automatically.
                  </dd>
                </div>
              </dl>

              {/* Ordered step list for featured-snippet "How to" targeting */}
              <div className="border-t border-theme-on-dark/15 pt-6">
                <h3
                  id="how-to-start-heading"
                  className="text-[12px] font-semibold uppercase tracking-[0.14em] text-champagne"
                >
                  How to get started
                </h3>
                <ol className="mt-3 list-decimal list-inside space-y-2 text-[13.5px] leading-[1.5] text-theme-on-dark/72">
                  <li>Book a free 30-minute discovery call.</li>
                  <li>Receive a fixed written scope within 3 working days.</li>
                  <li>Launch with weekly plain-English progress updates.</li>
                </ol>
              </div>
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
