import type { Metadata } from "next";
import { ArrowRight, Calendar, Clock, FileText } from "lucide-react";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Cincronates about growth marketing, web engineering, AI automation or agency partnerships.",
  alternates: {
    canonical: "/contact",
  },
};

const NEXT_STEPS = [
  {
    number: "01",
    title: "Review",
    description: "We read your note and goals before scheduling any call.",
  },
  {
    number: "02",
    title: "Conversation",
    description: "A focused 30-minute discussion on priorities and fit.",
  },
  {
    number: "03",
    title: "Clear scope",
    description: "A practical written plan with deliverables and timeline.",
  },
] as const;

export default function ContactPage() {
  const hasLiveEmail = !SITE_CONFIG.contactEmailPlaceholder.includes("[");
  const hasLiveLinkedIn = !SITE_CONFIG.linkedInPlaceholder.includes("[");

  return (
    <Section theme="white" spacing="hero">
      <Container>
        {/* Editorial header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-bronze/60" aria-hidden="true" />
              <p className="text-[13px] font-medium tracking-[0.01em] text-bronze">
                Start a conversation
              </p>
            </div>
            <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-[clamp(2.35rem,4.6vw,3.75rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-theme-ink">
              Have something in mind?{" "}
              <span className="text-bronze">Let&rsquo;s make it clear.</span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1.5">
            <p className="text-[16px] leading-[1.65] text-theme-ink/72 max-w-[44ch]">
              Tell us where your business is today. We read every note ourselves
              and reply within one business day.
            </p>
          </div>
        </div>

        {/* Asymmetric workspace */}
        <div className="mt-12 pt-12 lg:mt-14 lg:pt-14 border-t border-theme-ink/12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-start">
          {/* Left 7 cols — Enquiry form */}
          <div id="enquiry-form" className="lg:col-span-7 scroll-mt-28">
            <div className="mb-8">
              <h2 className="font-[family-name:var(--font-manrope)] text-[22px] sm:text-[24px] font-semibold tracking-[-0.03em] leading-[1.2] text-theme-ink">
                Send an enquiry
              </h2>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-theme-ink/62">
                Share a quick overview — no formal brief needed.
              </p>
            </div>

            <ContactForm />
          </div>

          {/* Right 5 cols — Discovery call + What happens next */}
          <aside
            id="schedule-a-call"
            className="lg:col-span-5 scroll-mt-28 lg:sticky lg:top-28 space-y-10"
          >
            {/* Obsidian booking card */}
            <div className="rounded-[8px] border border-theme-on-dark/12 bg-theme-dark p-7 sm:p-9 text-theme-on-dark">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-champagne/75" aria-hidden="true" />
                <p className="text-[13px] font-medium text-champagne-soft">
                  Prefer to talk it through?
                </p>
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[26px] sm:text-[28px] font-semibold tracking-[-0.03em] leading-[1.15] text-theme-on-dark">
                Book a free 30-minute discovery call.
              </h2>

              <p className="mt-3 text-[15px] leading-[1.65] text-theme-on-dark/72">
                Pick a time that works for you. You&rsquo;ll leave with a clear
                plan, whether we work together or not.
              </p>

              <ul className="mt-6 pt-5 border-t border-theme-on-dark/12 space-y-3 text-[14px] text-theme-on-dark/82">
                <li className="flex items-center gap-3">
                  <Clock
                    className="h-4 w-4 shrink-0 text-champagne"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <span>30 minutes</span>
                </li>
                <li className="flex items-center gap-3">
                  <Calendar
                    className="h-4 w-4 shrink-0 text-champagne"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <span>No sales deck</span>
                </li>
                <li className="flex items-center gap-3">
                  <FileText
                    className="h-4 w-4 shrink-0 text-champagne"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <span>Written scope in 3 days</span>
                </li>
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  data-cal-link={SITE_CONFIG.calLink}
                  data-cal-namespace={SITE_CONFIG.calNamespace}
                  data-cal-config={SITE_CONFIG.calConfig}
                  className="group inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-full bg-champagne px-7 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-theme-dark transition-colors duration-200 hover:bg-champagne-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                >
                  <span>Schedule a meeting</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Process rhythm — outside dark card */}
            <div className="px-1">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-bronze/55" aria-hidden="true" />
                <p className="text-[13px] font-medium text-bronze">
                  What happens next
                </p>
              </div>

              <ol className="mt-5 space-y-4">
                {NEXT_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="grid grid-cols-[1.75rem_1fr] gap-3 text-[14.5px] leading-[1.6]"
                  >
                    <span className="font-[family-name:var(--font-manrope)] text-[13px] font-semibold tabular-nums text-bronze pt-[3px]">
                      {step.number}
                    </span>
                    <div>
                      <span className="font-semibold text-theme-ink">
                        {step.title}
                      </span>
                      <span className="text-theme-ink/70">
                        {" "}
                        — {step.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 pt-6 border-t border-theme-ink/12 space-y-1.5">
                <p className="text-[14px] leading-[1.6] text-theme-ink/80">
                  {SITE_CONFIG.locationSummary}
                </p>
                {hasLiveEmail || hasLiveLinkedIn ? (
                  <div className="space-y-1 text-[13.5px] text-theme-ink/60">
                    {hasLiveEmail ? (
                      <p>
                        <a
                          href={SITE_CONFIG.contactEmailHref}
                          className="text-theme-ink/80 underline underline-offset-4 decoration-theme-ink/25 hover:text-bronze hover:decoration-bronze transition-colors duration-200"
                        >
                          {SITE_CONFIG.contactEmailPlaceholder}
                        </a>
                      </p>
                    ) : null}
                    {hasLiveLinkedIn ? (
                      <p>
                        <a
                          href={SITE_CONFIG.linkedInUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-theme-ink/80 underline underline-offset-4 decoration-theme-ink/25 hover:text-bronze hover:decoration-bronze transition-colors duration-200"
                        >
                          {SITE_CONFIG.linkedInPlaceholder}
                        </a>
                      </p>
                    ) : null}
                    <p>
                      <a
                        href={SITE_CONFIG.xUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-theme-ink/80 underline underline-offset-4 decoration-theme-ink/25 hover:text-bronze hover:decoration-bronze transition-colors duration-200"
                      >
                        {SITE_CONFIG.xLabel}
                      </a>
                    </p>
                    <p>
                      <a
                        href={SITE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-theme-ink/80 underline underline-offset-4 decoration-theme-ink/25 hover:text-bronze hover:decoration-bronze transition-colors duration-200"
                      >
                        {SITE_CONFIG.instagramLabel}
                      </a>
                    </p>
                  </div>
                ) : (
                  <p className="text-[13px] leading-[1.6] text-theme-ink/55">
                    Email &amp; social handles shared directly after enquiry.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
