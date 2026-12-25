import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { IndustryRow } from "@/components/IndustryRow";
import { ButtonLink } from "@/components/Button";
import { FinalCta } from "@/components/FinalCta";
import { SOLUTIONS } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Industry Solutions",
  description:
    "Tailored digital growth, web platforms and AI automation systems for Home Services, Events & Hospitality, Education, E-commerce, Real Estate and Agencies.",
};

export default function SolutionsPage() {
  return (
    <>
      <Section theme="navy" spacing="hero">
        <Container>
          <SectionHeader
            theme="navy"
            as="h1"
            layout="split"
            displayScale="editorial"
            label="INDUSTRY SOLUTIONS"
            headline="Different businesses. Different challenges. A better way forward."
            description="Every industry acquires customers, qualifies enquiries and delivers work differently. We adapt our capabilities around the commercial realities of your sector."
          />
          <div className="mt-10">
            <ButtonLink href="/contact" theme="navy" variant="primary">
              Discuss your industry setup
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section theme="white">
        <Container>
          <SectionHeader
            theme="white"
            displayScale="editorial"
            label="SECTORS WE SERVE"
            headline="Explore how we structure growth by industry."
          />

          <div className="mt-14 pt-12 border-t border-theme-ink/15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 md:gap-6">
            {SOLUTIONS.map((solution, idx) => (
              <IndustryRow
                key={solution.slug}
                solution={solution}
                index={idx}
                theme="white"
              />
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
            label="OUTSIDE THESE SECTORS?"
            headline="Strong systems translate across B2B and service businesses."
            description="If your business relies on qualified inbound demand, credible digital presentation and reliable operational follow-through, our model applies cleanly—even if your sector is specialized."
          />
          <div className="mt-8">
            <ButtonLink href="/#capabilities" theme="white" variant="text">
              Explore our core capabilities →
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <FinalCta topDivider={false} />
    </>
  );
}
