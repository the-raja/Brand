import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <Section theme="navy" spacing="hero">
      <Container>
        <SectionHeader
          theme="navy"
          as="h1"
          label="404 · PAGE NOT FOUND"
          headline="The page you requested isn't here."
          description="It may have moved or the address may be incorrect. Return to the homepage or explore our capabilities below."
        />
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <ButtonLink href="/" theme="navy" variant="primary">
            Return home
          </ButtonLink>
          <ButtonLink href="/#capabilities" theme="navy" variant="text">
            Explore services →
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
