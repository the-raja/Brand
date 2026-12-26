import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Clear cancellation and refund terms for Cincronates monthly retainers, one-time projects, and prepaid ad spend.",
  alternates: {
    canonical: "/refund-policy",
  },
};

export default function RefundPolicyPage() {
  return (
    <Section theme="white" spacing="hero">
      <Container>
        <div className="max-w-[760px]">
          <p className="flex items-center gap-3.5 text-[13px] font-medium text-bronze">
            <span
              aria-hidden="true"
              className="inline-block h-px w-8 shrink-0 bg-bronze/60"
            />
            <span>Legal</span>
          </p>
          <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-[34px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-0.035em] leading-[1.05] text-theme-ink">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-5 text-[16px] leading-[1.68] text-theme-ink/72">
            Straightforward terms for cancelling retainers or requesting a
            refund on project engagements with {SITE_CONFIG.brandName}. Last
            updated{" "}
            <time dateTime={SITE_CONFIG.dateModified}>December 26, 2026</time>.
          </p>
        </div>

        <div className="mt-14 max-w-[760px] space-y-10 border-t border-theme-ink/12 pt-10 text-[15.5px] leading-[1.72] text-theme-ink/80">
          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              1. Monthly retainers
            </h2>
            <p>
              Our monthly plans carry no long-term lock-in. You may cancel a
              monthly retainer at any time by sending written notice to{" "}
              <a
                href={SITE_CONFIG.contactEmailHref}
                className="text-theme-ink underline underline-offset-4 decoration-theme-ink/30 hover:text-bronze"
              >
                {SITE_CONFIG.contactEmailPlaceholder}
              </a>{" "}
              at least <strong>30 days before your next billing cycle</strong>.
              Work continues through the end of the paid period with no
              cancellation penalty.
            </p>
            <p>
              Fees for billing periods where work has already begun or been
              delivered are generally non-refundable, except where explicitly
              agreed otherwise in writing.
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              2. One-time &amp; fixed-scope projects
            </h2>
            <p>
              Project milestones, deposits, and cancellation terms are stated in
              your written scope before any payment is made. If you cancel
              before work starts, eligible refunds are processed within{" "}
              <span className="font-medium text-theme-ink">
                [confirm refund processing window, e.g. 7–10 business days]
              </span>
              . Once a milestone has commenced or been delivered, payments
              covering completed work are non-refundable.
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              3. Third-party fees &amp; ad spend
            </h2>
            <p>
              Advertising budgets (Google Ads, Meta Ads), domain registrations,
              hosting fees, and third-party software licences are billed
              separately and paid directly to or for the respective platform.
              Once spent or provisioned with those platforms, those amounts
              cannot be refunded by {SITE_CONFIG.brandName}.
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              4. How to request a cancellation or refund
            </h2>
            <p>
              Email{" "}
              <a
                href={SITE_CONFIG.contactEmailHref}
                className="text-theme-ink underline underline-offset-4 decoration-theme-ink/30 hover:text-bronze"
              >
                {SITE_CONFIG.contactEmailPlaceholder}
              </a>{" "}
              with your name, invoice or project reference, and the reason for
              your request. We acknowledge refund or billing complaints within
              48 hours and aim to resolve them within 30 days.
            </p>
            <p className="text-[14px] text-theme-ink/60">
              Also see our{" "}
              <Link
                href="/terms"
                className="text-theme-ink underline underline-offset-4"
              >
                Terms of Use
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-theme-ink underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
