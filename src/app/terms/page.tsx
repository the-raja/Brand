import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing access and use of the Cincronates website.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <Section theme="white" spacing="hero">
      <Container>
        <SectionHeader
          theme="white"
          as="h1"
          label="LEGAL"
          headline="Terms of Use"
          description="Standard terms governing the use of this website and its materials."
        />

        <div className="mt-12 max-w-[700px] space-y-6 border-t border-theme-ink/15 pt-10 text-[16px] leading-[1.7] text-theme-ink/78">
          <p>
            The materials, concept demonstrations and service descriptions on
            this website are provided for general informational purposes and do
            not constitute a binding commercial offer.
          </p>
          <p>
            All engagements, project scopes, timelines and ownership terms are
            governed exclusively by signed written agreements between Cincronates and
            each respective client or agency partner.
          </p>
          <p className="text-[14px] text-theme-ink/55">
            Template legal notice — customize with your governing jurisdiction
            and registered company details prior to commercial launch.
          </p>
        </div>
      </Container>
    </Section>
  );
}
