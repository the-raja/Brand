import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy practices and enquiry data handling policy for Cincronates.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <Section theme="white" spacing="hero">
      <Container>
        <SectionHeader
          theme="white"
          as="h1"
          label="LEGAL"
          headline="Privacy Policy"
          description="How information submitted through this website is handled."
        />

        <div className="mt-12 max-w-[700px] space-y-6 border-t border-theme-ink/15 pt-10 text-[16px] leading-[1.7] text-theme-ink/78">
          <p>
            Information submitted via our contact form—such as your name,
            business email address, company name and project overview—is used
            solely to respond to your enquiry and evaluate potential
            collaboration.
          </p>
          <p>
            We do not sell, rent or distribute enquiry details to third-party
            brokers. If you would like any previously submitted correspondence
            updated or removed, please submit a request via the{" "}
            <Link
              href="/contact"
              className="text-theme-ink underline underline-offset-4"
            >
              contact page
            </Link>
            .
          </p>
          <p className="text-[14px] text-theme-ink/55">
            Template legal notice — customize with your registered entity details
            prior to commercial launch.
          </p>
        </div>
      </Container>
    </Section>
  );
}
