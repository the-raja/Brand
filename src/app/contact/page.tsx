import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Syncronates about growth marketing, web engineering, AI automation or agency partnerships.",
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
            label="SCHEDULE A CALL or SEND ENQUIRY."
            headline="Have something in mind?"
            description="Tell us where your business is today and what you'd like to improve. We'll review your note carefully and respond within one business day."
          />
        </Container>
      </Section>

      <Section id="schedule-a-call" theme="white" topDivider className="scroll-mt-24">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.14em] text-theme-ink/55">
                SCHEDULE A CALL
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.12] text-theme-ink">
                Book a free 30-minute discovery call.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-theme-ink/75">
                Pick a date and time that works for you. You&rsquo;ll leave with
                a clear plan, whether you hire us or not.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                data-cal-link={SITE_CONFIG.calLink}
                data-cal-namespace={SITE_CONFIG.calNamespace}
                data-cal-config={SITE_CONFIG.calConfig}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-theme-dark px-7 py-4 text-[15px] font-semibold tracking-[-0.01em] text-theme-on-dark hover:bg-champagne hover:text-theme-dark transition-colors duration-200"
              >
                <span>Schedule Meeting</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="enquiry-form" theme="white" topDivider className="scroll-mt-24">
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
