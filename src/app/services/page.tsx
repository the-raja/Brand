import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink } from "@/components/Button";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SEO, AEO & GEO, Performance Marketing, Website Development, Software Development, Workflow Automation, and Video Editing & Graphic Design under one roof.",
};

const CORE_SERVICES = [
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
    imageSrc: "/assets/services/seo-aeo-geo.webp",
    imageAlt: "SEO, AEO and GEO search visibility visual",
    serviceHref: "/services/growth-marketing",
    workHref: "/work#seo-aeo-geo",
    workLabel: "View SEO & AI work",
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
    imageSrc: "/assets/services/performance-marketing.webp",
    imageAlt: "Performance marketing campaign and analytics visual",
    serviceHref: "/services/data-intelligence",
    workHref: "/work#seo-aeo-geo",
    workLabel: "View campaign work",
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
    imageSrc: "/assets/services/web-development.webp",
    imageAlt: "Website development interface and engineering visual",
    serviceHref: "/services/web-development",
    workHref: "/work#web-software-dev",
    workLabel: "View web work",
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
      "Scalable web & desktop applications",
    ],
    imageSrc: "/assets/services/software-dev.webp",
    imageAlt: "Custom software development workspace visual",
    serviceHref: "/services/technology-partnerships",
    workHref: "/work#web-software-dev",
    workLabel: "View software work",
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
    imageSrc: "/assets/services/automation.webp",
    imageAlt: "Workflow automation and systems integration visual",
    serviceHref: "/services/ai-automation",
    workHref: "/work#automation",
    workLabel: "View automation work",
  },
  {
    number: "06",
    category: "Creative & Video",
    title: "Video Editing & Graphic Design",
    description:
      "Scroll-stopping video edits, motion graphics, and brand visuals crafted to elevate every campaign.",
    deliverables: [
      "Short-form reels, product videos & ad edits",
      "Brand identity, book covers & social graphics",
      "Motion design & conversion-ready ad creatives",
    ],
    imageSrc: "/assets/services/video-graphic-design.webp",
    imageAlt: "Video editing and graphic design production visual",
    serviceHref: "/services/creative-branding",
    workHref: "/work#graphics-design",
    workLabel: "View design & video work",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      {/* SECTION 01 — SERVICES HERO (Obsidian) */}
      <Section theme="navy" spacing="hero">
        <Container>
          <SectionHeader
            theme="navy"
            as="h1"
            layout="split"
            displayScale="editorial"
            label="OUR SERVICES"
            headline="Everything you need to grow, from one team."
            description="Six connected disciplines spanning search, paid media, web engineering, custom software, n8n automation, and creative production."
          />

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <ButtonLink
              href="/contact#schedule-a-call"
              theme="navy"
              variant="primary"
            >
              Book a discovery call →
            </ButtonLink>
            <ButtonLink href="/work" theme="navy" variant="text">
              Explore all shipped work →
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* SECTION 02 — SIX CORE SERVICE CARDS (Stone Surface + Light Cards) */}
      <Section theme="stone" topDivider>
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-theme-ink/12 pb-8">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
                CAPABILITIES DIRECTORY
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.08] text-theme-ink">
                Six core disciplines. Zero handoff gaps.
              </h2>
            </div>

            <p className="max-w-[420px] text-[14px] sm:text-[15px] leading-[1.6] text-theme-ink/75">
              Inspect each capability or jump straight into the live work we
              have shipped in that discipline.
            </p>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.number}
                className="group w-full rounded-[12px] border border-theme-ink/12 bg-theme-light-card p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 hover:border-theme-ink/35"
              >
                  <div>
                    {/* Top 16:9 Image Frame */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[8px] border border-theme-ink/10 bg-theme-dark">
                      <Image
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw"
                        className="object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                    </div>

                    {/* Meta + Title + Description */}
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                        {service.number} · {service.category}
                      </span>
                    </div>

                    <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-[21px] sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.18] text-theme-ink">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.6] text-theme-ink/75">
                      {service.description}
                    </p>

                    {/* Key Deliverables */}
                    <ul className="mt-4 space-y-2 border-t border-theme-ink/10 pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] leading-[1.45] text-theme-ink/80"
                        >
                          <Check
                            className="mt-[2px] h-3.5 w-3.5 shrink-0 text-bronze"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Actions: View Work (filtered) + Service Details */}
                  <div className="mt-6 pt-4 border-t border-theme-ink/10 flex flex-wrap items-center justify-between gap-2.5">
                    <Link
                      href={service.workHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-theme-dark px-4 py-2 text-[12.5px] font-medium text-theme-on-dark hover:bg-theme-dark-accent transition-colors duration-200"
                    >
                      <span>{service.workLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      href={service.serviceHref}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-theme-ink/80 hover:text-theme-ink transition-colors duration-200"
                    >
                      <span>Scope</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* SECTION 03 — FINAL CTA (Obsidian) */}
      <FinalCta
        headline="Not sure where to start?"
        description="Book a free 30-minute call and we will map the right mix of search, web, software, automation, and creative for your goals."
      />
    </>
  );
}
