import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Cincronates collects, uses, stores, and protects personal data in line with Indian data protection standards.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-5 text-[16px] leading-[1.68] text-theme-ink/72">
            How {SITE_CONFIG.brandName} handles personal information submitted
            through this website, written in plain English. Last updated{" "}
            <time dateTime={SITE_CONFIG.dateModified}>December 26, 2026</time>.
          </p>
        </div>

        <div className="mt-14 max-w-[760px] space-y-10 border-t border-theme-ink/12 pt-10 text-[15.5px] leading-[1.72] text-theme-ink/80">
          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              1. Information we collect
            </h2>
            <p>
              We collect only the information needed to respond to your enquiry
              or schedule a call:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-theme-ink/75">
              <li>Full name and business email address (required on the enquiry form).</li>
              <li>Company or organization name (optional).</li>
              <li>Selected service focus and project overview you choose to share.</li>
              <li>Scheduling details you enter directly inside Cal.com when booking a discovery call.</li>
            </ul>
            <p>
              We do not collect sensitive personal financial passwords, government
              IDs, or unnecessary personal details through this website.
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              2. How we use your information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-theme-ink/75">
              <li>To read your enquiry, reply to you, and prepare a relevant scope or proposal.</li>
              <li>To schedule and manage discovery calls you request.</li>
              <li>To maintain website security and prevent abuse.</li>
            </ul>
            <p>
              We do <strong>not</strong> sell, rent, or trade your personal data
              with third-party data brokers.
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              3. Third-party services &amp; embeds
            </h2>
            <p>
              This website relies on a small set of service providers that may
              process technical request data (such as IP address or browser type)
              under their own privacy policies:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-theme-ink/75">
              <li>
                <strong>Cloudflare Pages</strong> — hosts this website and handles edge delivery and form endpoint routing.
              </li>
              <li>
                <strong>Cal.com</strong> — embedded booking tool on the{" "}
                <Link
                  href="/contact"
                  className="text-theme-ink underline underline-offset-4"
                >
                  contact page
                </Link>{" "}
                for scheduling discovery calls.
              </li>
              <li>
                <strong>Payment gateways (when applicable)</strong> — if you pay
                for services via a payment processor, payment details are
                processed directly by that provider under its security controls.
              </li>
            </ul>
            <p>
              Currently, this website does <strong>not</strong> run advertising
              pixels, session-recording tools, or third-party analytics trackers.
            </p>
          </section>

          <section
            id="cookies"
            className="scroll-mt-28 space-y-3 border-t border-theme-ink/12 pt-8"
          >
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              4. Cookies &amp; local storage
            </h2>
            <p>
              We store one essential browser preference in{" "}
              <code>localStorage</code> (<code>cincronates_cookie_consent</code>)
              to remember whether you accepted or rejected optional cookies. Any
              future optional analytics or marketing scripts will remain disabled
              unless you click Accept in the cookie notice.
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              5. Retention &amp; your rights
            </h2>
            <p>
              Enquiry correspondence is retained only for as long as needed to
              respond, deliver agreed services, or satisfy legal and accounting
              requirements. Under the Digital Personal Data Protection Act, 2023
              and IT (SPDI) Rules, 2011, you may withdraw consent or request
              access, correction, or deletion of your personal data by emailing{" "}
              <a
                href={SITE_CONFIG.contactEmailHref}
                className="text-theme-ink underline underline-offset-4 decoration-theme-ink/30 hover:text-bronze"
              >
                {SITE_CONFIG.contactEmailPlaceholder}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 border-t border-theme-ink/12 pt-8">
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] text-theme-ink">
              6. Grievance officer &amp; contact
            </h2>
            <p>
              For privacy requests, data concerns, or complaints, please reach
              our grievance contact. We acknowledge complaints within 48 hours
              and aim to resolve them within 30 days.
            </p>
            <dl className="mt-4 divide-y divide-theme-ink/12 border-y border-theme-ink/12 text-[14.5px]">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-theme-ink/60">Business name</dt>
                <dd className="sm:col-span-2 text-theme-ink">
                  {SITE_CONFIG.brandName}{" "}
                  <span className="text-theme-ink/55">
                    [add registered legal entity name]
                  </span>
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-theme-ink/60">Grievance officer</dt>
                <dd className="sm:col-span-2 text-theme-ink/75">
                  [Name &amp; designation]
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-theme-ink/60">Email</dt>
                <dd className="sm:col-span-2">
                  <a
                    href={SITE_CONFIG.contactEmailHref}
                    className="text-theme-ink underline underline-offset-4 decoration-theme-ink/30 hover:text-bronze"
                  >
                    {SITE_CONFIG.contactEmailPlaceholder}
                  </a>
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-theme-ink/60">Phone &amp; address</dt>
                <dd className="sm:col-span-2 text-theme-ink/75">
                  [Support phone number] · [Full registered business address, India]
                </dd>
              </div>
            </dl>
            <p className="pt-2 text-[13px] text-theme-ink/55">
              Please have a qualified lawyer review this policy alongside your
              registered entity details before taking live online payments.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
