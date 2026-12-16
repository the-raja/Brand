import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { FinalCta } from "@/components/FinalCta";
import { CONCEPT_PROJECTS } from "@/data/work";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Internal concept demonstrations illustrating our approach to web architecture, business automation, demand generation and corporate brand systems.",
};

export default function WorkPage() {
  return (
    <>
      <Section theme="white" spacing="hero">
        <Container>
          <SectionHeader
            theme="white"
            as="h1"
            layout="split"
            displayScale="editorial"
            label="SELECTED WORK & CONCEPT STUDIES"
            headline="Good work speaks for itself."
            description="Below are internal concept demonstrations showing how we architect websites, automation workflows, demand systems and visual identities. Each example is explicitly labelled as a concept study rather than claimed client work."
          />
        </Container>
      </Section>

      <Section theme="white" topDivider>
        <Container>
          <ProjectShowcase projects={CONCEPT_PROJECTS} showFullDetails />
        </Container>
      </Section>

      <FinalCta
        headline="Want to see how this architecture applies to your business?"
        description="Walk us through your current website, marketing channels or operational workflows and we will outline a tailored concept."
      />
    </>
  );
}
