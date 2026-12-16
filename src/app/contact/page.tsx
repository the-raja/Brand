import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Brand about growth marketing, web engineering, AI automation or agency partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <Section theme="white" spacing="hero">
        <Container>
          <SectionHeader
            theme="white"
            as="h1"
            layout="split"
            displayScale="editorial"
            label="CONTACT"
            headline="Have something in mind? Let's make it work."
            description="Tell us where your business is today and what you'd like to improve. We'll review your note carefully and respond within one business day."
          />
        </Container>
      </Section>

      <Section theme="white" topDivider>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="lg:col-span-4 lg:col-start-9 space-y-10 border-t lg:border-t-0 lg:border-l border-theme-ink/15 pt-10 lg:pt-0 lg:pl-10">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-ink/55">
                  WHAT HAPPENS NEXT
                </p>
                <ol className="mt-4 space-y-4 text-[15px] leading-[1.65] text-theme-ink/78">
                  <li>
                    <strong className="font-semibold text-theme-ink">
                      01. Review —
                    </strong>{" "}
                    We read your requirements before scheduling any call.
                  </li>
                  <li>
                    <strong className="font-semibold text-theme-ink">
                      02. Conversation —
                    </strong>{" "}
                    A focused 30-minute discussion on goals, bottlenecks and fit.
                  </li>
                  <li>
                    <strong className="font-semibold text-theme-ink">
                      03. Clear Scope —
                    </strong>{" "}
                    A practical recommendation with agreed priorities and timeline.
                  </li>
                </ol>
              </div>

              <div className="pt-8 border-t border-theme-ink/15 space-y-3">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-ink/55">
                  DIRECT DETAILS (PLACEHOLDERS)
                </p>
                <p className="text-[15px] text-theme-ink/80">
                  Email: {SITE_CONFIG.contactEmailPlaceholder}
                </p>
                <p className="text-[15px] text-theme-ink/80">
                  {SITE_CONFIG.linkedInPlaceholder}
                </p>
                <p className="text-[14px] text-theme-ink/60 pt-2">
                  {SITE_CONFIG.locationSummary}
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
