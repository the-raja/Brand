import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink } from "@/components/Button";
import { FinalCta } from "@/components/FinalCta";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServicePreview } from "@/components/ServicePreview";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getServiceFaqs } from "@/data/faq";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.overview,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = service.connectedWith
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const faqs = getServiceFaqs(service.slug);

  return (
    <>
      <Section theme="navy" spacing="hero">
        <Container>
          <div className="mb-8">
            <Link
              href="/services"
              className="text-[13px] font-medium uppercase tracking-[0.12em] text-theme-on-dark/60 hover:text-theme-on-dark transition-colors duration-200"
            >
              ← All Services
            </Link>
          </div>

          <SectionHeader
            theme="navy"
            as="h1"
            layout="split"
            displayScale="editorial"
            label={`${service.number} · SERVICE CAPABILITY`}
            headline={service.title}
            description={service.headline}
          />

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <ButtonLink href="/contact" theme="navy" variant="primary">
              Discuss {service.title}
            </ButtonLink>
            <ButtonLink href="/work" theme="navy" variant="text">
              View concept demonstrations →
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section theme="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-theme-ink/55">
                  OVERVIEW &amp; CONTEXT
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[30px] md:text-[36px] font-bold tracking-[-0.02em] leading-[1.12] text-theme-ink">
                  Why this discipline matters when connected properly.
                </h2>
              </div>

              <div>
                <ServicePreview slug={service.slug} size="featured" />
                <p className="mt-3 text-[12px] text-theme-ink/55">
                  Illustrative concept interface showing typical {service.title.toLowerCase()} architecture.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 space-y-8">
              <div className="pb-8 border-b border-theme-ink/15">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-theme-ink/55 mb-4">
                  COMMON FRICTION WE SOLVE
                </p>
                <p className="font-[family-name:var(--font-manrope)] text-[22px] sm:text-[26px] md:text-[30px] font-semibold tracking-[-0.02em] leading-[1.24] text-theme-ink">
                  {service.challenge}
                </p>
              </div>

              <p className="text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.7] text-theme-ink/75 max-w-[580px]">
                {service.overview}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section theme="white" topDivider>
        <Container>
          <SectionHeader
            theme="white"
            label="WHAT WE DELIVER"
            headline="Practical deliverables built for longevity."
          />

          <div className="mt-14 border-t border-theme-ink/15">
            {service.deliverables.map((item, idx) => (
              <div
                key={item.title}
                className="border-b border-theme-ink/15 py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-1 text-[13px] text-theme-ink/50">
                  0{idx + 1}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.015em] text-theme-ink">
                    {item.title}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-[16px] leading-[1.65] text-theme-ink/75 max-w-[600px]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section theme="white" topDivider>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-theme-ink/55">
                HOW WE EXECUTE
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[28px] md:text-[34px] font-bold tracking-[-0.02em] text-theme-ink">
                Our working approach
              </h2>
              <ol className="mt-8 border-t border-theme-ink/15">
                {service.approach.map((step, index) => (
                  <li
                    key={step}
                    className="border-b border-theme-ink/15 py-5 flex gap-5 text-[16px] leading-[1.6] text-theme-ink/80"
                  >
                    <span className="text-[12px] font-semibold tracking-[0.1em] text-theme-ink/45 pt-1">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-theme-ink/55">
                BEST FIT
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[28px] md:text-[34px] font-bold tracking-[-0.02em] text-theme-ink">
                Who this helps most
              </h2>
              <ul className="mt-8 border-t border-theme-ink/15">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="border-b border-theme-ink/15 py-5 text-[16px] leading-[1.6] text-theme-ink/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {relatedServices.length > 0 ? (
                <div className="mt-10 pt-2">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-ink/55">
                    OFTEN PAIRED WITH
                  </p>
                  <div className="mt-4 flex flex-wrap gap-5">
                    {relatedServices.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/services/${rel.slug}`}
                        className="text-[15px] font-medium text-theme-ink underline underline-offset-4 decoration-theme-ink/30 hover:decoration-theme-ink transition-colors duration-200"
                      >
                        {rel.title} →
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      <Section theme="navy">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <SectionHeader
                theme="navy"
                label="COMMON QUESTIONS"
                headline={`${service.title} FAQs.`}
              />
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </Container>
      </Section>

      <FinalCta
        headline={`Ready to plan your ${service.title.toLowerCase()} scope?`}
        description="Share your current setup and priorities. We will respond with a practical next step."
      />
    </>
  );
}
