import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing use of the Cincronates website, service engagements, pricing, ownership, and disputes.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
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
            Terms of Use
          </h1>
          <p className="mt-5 text-[16px] leading-[1.68] text-theme-ink/72">
            Simple terms governing access to this website and engagements with{" "}
            {SITE_CONFIG.brandName}. Last updated{" "}
            <time dateTime={SITE_CONFIG.dateModified}>December 26, 2026</time>.
          </p>
        </div>

        <div className="mt-14 max-w-[760px] space-y-10 border-t border-theme-ink/12 pt-10 text-[15.5px] leading-[1.72] text-theme-ink/80">
          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              1. Website content
            </h2>
            <p>
              The information, pricing guides, and work demonstrations on this
              website are provided for general reference and do not form a
              binding contract until confirmed in a signed written proposal or
              statement of work between {SITE_CONFIG.brandName} and the client.
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              2. Pricing, taxes &amp; ad spend
            </h2>
            <p>
              Indicative prices shown on this website exclude applicable taxes
              (including GST, where applicable) and third-party costs such as
              advertising spend, domains, hosting, or paid software licences
              unless explicitly included in your written quote. Final totals and
              payment schedules are always shared before invoicing or checkout.
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              3. Ownership &amp; intellectual property
            </h2>
            <p>
              Upon receipt of full payment for the agreed scope, ownership of
              custom deliverables created specifically for your project transfers
              to you as outlined in your written agreement. Pre-existing tools,
              frameworks, and open-source libraries remain governed by their
              respective licences.
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              4. Cancellations, refunds &amp; privacy
            </h2>
            <p>
              Cancellation and refund requests follow our{" "}
              <Link
                href="/refund-policy"
                className="text-theme-ink underline underline-offset-4"
              >
                Refund &amp; Cancellation Policy
              </Link>
              . Personal data handling follows our{" "}
              <Link
                href="/privacy"
                className="text-theme-ink underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              5. Limitation of liability &amp; governing law
            </h2>
            <p>
              Marketing performance, search rankings, and platform algorithms
              involve external factors outside our control; no specific ranking,
              traffic, or revenue result is guaranteed unless stated in writing.
              To the extent permitted by law, liability under any engagement is
              governed by the signed agreement.
            </p>
            <p>
              These terms are governed by the laws of India, subject to the
              jurisdiction of the courts at{" "}
              <span className="font-medium text-theme-ink">
                [City, State, India]
              </span>
              .
            </p>
            <p className="pt-2 text-[13px] text-theme-ink/55">
              Please have a qualified lawyer review these terms alongside your
              registered entity details before accepting live online payments.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
