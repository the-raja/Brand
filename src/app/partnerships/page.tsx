import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink } from "@/components/Button";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "White-label web development, CRM architecture and AI automation fulfillment by Cincronates for marketing agencies and consultancies.",
  alternates: {
    canonical: "/partnerships",
  },
};

const PARTNERSHIP_MODELS = [
  {
    number: "01",
    title: "Project Fulfillment",
    detail:
      "Fixed-scope websites, landing architectures, CRM integrations or automation builds delivered under clear milestones and your agency's brand.",
  },
  {
    number: "02",
    title: "Dedicated Monthly Pod",
    detail:
      "Reserved engineering, automation and design capacity each month so your account managers can say yes to client requests confidently.",
  },
  {
    number: "03",
    title: "Pre-Sales Technical Scoping",
    detail:
      "Architecture review, effort estimation and technical proposal input before you present scopes to enterprise or mid-market clients.",
  },
];

const STANDARDS = [
  "Strict NDA and white-label confidentiality across all client deliverables.",
  "Direct Slack, Teams or shared project board communication—without client-facing friction.",
  "Clean, documented codebases and automation workflows your team or client can maintain.",
  "Transparent scoping and realistic timelines before any commitment is made.",
];

export default function PartnershipsPage() {
  return (
    <>
      <Section theme="navy" spacing="hero">
        <Container>
          <SectionHeader
            theme="navy"
            as="h1"
            layout="split"
            displayScale="editorial"
            label="FOR AGENCIES & PARTNERS"
            headline="You bring the clients. We'll help deliver the work."
            description="Expand your services without expanding your team. We provide the technical, web and automation execution behind your brand, with clear scopes and dependable delivery."
          />
          <div className="mt-10">
            <ButtonLink href="/contact" theme="navy" variant="primary">
              Start a partnership conversation
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section theme="white">
        <Container>
          <SectionHeader
            theme="white"
            displayScale="editorial"
            label="HOW WE PARTNER"
            headline="Structured to protect your client relationships."
          />

          <div className="mt-14 border-t border-theme-ink/15">
            {PARTNERSHIP_MODELS.map((item) => (
              <div
                key={item.number}
                className="border-b border-theme-ink/15 py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-1 text-[13px] font-medium text-theme-ink/50">
                  {item.number}
                </div>
                <div className="md:col-span-4">
                  <h2 className="font-[family-name:var(--font-manrope)] text-[24px] md:text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-theme-ink">
                    {item.title}
                  </h2>
                </div>
                <div className="md:col-span-7">
                  <p className="max-w-[580px] text-[clamp(0.95rem,1.1vw,1.08rem)] font-normal leading-[1.68] text-theme-ink/72">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-theme-ink/55">
                  PARTNER STANDARDS
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[30px] md:text-[38px] font-bold tracking-[-0.02em] leading-[1.1] text-theme-ink">
                  Reliable execution without hand-holding.
                </h2>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-theme-ink/5">
                <Image
                  src="/assets/editorial/partnerships-studio.webp"
                  alt="Sunlit consultancy meeting room with timber conference table and city skyline view"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="border-t border-theme-ink/15">
                {STANDARDS.map((item, idx) => (
                  <li
                    key={item}
                    className="border-b border-theme-ink/15 py-6 flex gap-5 text-[16px] leading-[1.65] text-theme-ink/80"
                  >
                    <span className="text-[12px] font-semibold tracking-[0.1em] text-theme-ink/45 pt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <FinalCta
        headline="Need a dependable delivery partner for upcoming client work?"
        description="Tell us about your agency's focus and where technical or automation capacity would help most."
      />
    </>
  );
}
