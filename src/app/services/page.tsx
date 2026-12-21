import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceRow } from "@/components/ServiceRow";
import { ButtonLink } from "@/components/Button";
import { FinalCta } from "@/components/FinalCta";
import { SERVICES } from "@/data/services";
import { ENGAGEMENT_MODELS } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Growth marketing, web development, AI automation, creative branding, data intelligence and technology partnerships.",
};

export default function ServicesPage() {
  return (
    <>
      <Section theme="navy" spacing="hero">
        <Container>
          <SectionHeader
            theme="navy"
            as="h1"
            layout="split"
            displayScale="editorial"
            label="OUR CAPABILITIES"
            headline="Connected capabilities built around commercial outcomes."
            description="Every discipline works best when it informs the next. Whether you engage us for a single build or an integrated growth system, our work is structured around clarity and measurable progress."
          />
          <div className="mt-10">
            <ButtonLink href="/contact" theme="navy" variant="primary">
              Discuss a requirement
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section theme="white">
        <Container>
          <SectionHeader
            theme="white"
            displayScale="editorial"
            label="CORE DISCIPLINES"
            headline="Eight ways we help businesses grow and operate."
          />

          <div className="mt-14 border-t border-theme-ink/15">
            {SERVICES.map((service) => (
              <ServiceRow key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </Section>

      <Section theme="white" topDivider>
        <Container>
          <SectionHeader
            theme="white"
            layout="split"
            displayScale="editorial"
            label="ENGAGEMENT STRUCTURE"
            headline="Structured around what your business actually needs."
            description="No bloated packages or rigid tiers. We agree on scope, priorities and cadence before starting."
          />

          <div className="mt-14 border-t border-theme-ink/15">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.label}
                className="border-b border-theme-ink/15 py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
              >
                <div className="md:col-span-4">
                  <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-theme-ink">
                    {model.label}
                  </h2>
                </div>
                <div className="md:col-span-8">
                  <p className="max-w-[580px] text-[clamp(0.95rem,1.1vw,1.08rem)] font-normal leading-[1.68] text-theme-ink/72">
                    {model.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <FinalCta />
    </>
  );
}
