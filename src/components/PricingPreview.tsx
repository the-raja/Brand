import Link from "next/link";
import { Check } from "lucide-react";
import { ONE_TIME_SERVICES, PRICING_PLANS } from "@/data/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const LEFT_COLUMN_SERVICES = ONE_TIME_SERVICES.slice(0, 3);
const RIGHT_COLUMN_SERVICES = ONE_TIME_SERVICES.slice(3, 6);

export function PricingPreview() {
  return (
    <Section id="pricing" theme="stone" topDivider className="scroll-mt-24">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
                PRICING PREVIEW
              </p>
              <h2
                id="pricing-heading"
                className="mt-4 font-[family-name:var(--font-manrope)] text-[34px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.6vw,4.65rem)] font-bold tracking-[-0.03em] leading-[1.05] text-theme-ink"
              >
                Honest prices. Right here.
              </h2>
            </div>

            <div className="lg:col-span-5 max-w-[480px] space-y-2 lg:pb-1">
              <p className="text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.65] text-theme-ink/80">
                Most agencies hide their prices until the third sales call. Here
                are ours.
              </p>
              <p className="text-[13px] md:text-[14px] font-medium text-theme-ink/55">
                (Custom quotes available for unique scopes.)
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3 Monthly Pricing Tiers */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            return (
              <Reveal key={plan.id} delay={idx * 0.06} className="flex">
                <article
                  className={`w-full rounded-[8px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                    isPopular
                      ? "bg-theme-dark text-theme-on-dark border border-champagne/65 ring-1 ring-champagne/25"
                      : "bg-theme-light-card text-theme-ink border border-theme-ink/12 hover:border-theme-ink/30"
                  }`}
                >
                  <div>
                    {/* Plan Header + Popular Badge */}
                    <div className="flex items-center justify-between gap-3">
                      <h3
                        id={`plan-${plan.id}`}
                        className={`font-[family-name:var(--font-manrope)] text-[20px] font-semibold tracking-[-0.02em] ${
                          isPopular ? "text-theme-on-dark" : "text-theme-ink"
                        }`}
                      >
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="rounded-full bg-champagne px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-theme-dark">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    {/* Price */}
                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span
                        className={`font-[family-name:var(--font-manrope)] text-[32px] sm:text-[36px] font-bold tracking-[-0.03em] leading-none ${
                          isPopular ? "text-theme-on-dark" : "text-theme-ink"
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-[14px] ${
                          isPopular
                            ? "text-theme-on-dark/60"
                            : "text-theme-ink/60"
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>

                    {/* Best For */}
                    <div className="mt-4">
                      <span
                        className={`text-[11px] font-medium uppercase tracking-[0.14em] ${
                          isPopular ? "text-champagne" : "text-bronze"
                        }`}
                      >
                        Best for
                      </span>
                      <p
                        className={`mt-1 text-[14px] md:text-[15px] leading-[1.5] ${
                          isPopular
                            ? "text-theme-on-dark/80"
                            : "text-theme-ink/78"
                        }`}
                      >
                        {plan.bestFor}
                      </p>
                    </div>

                    {/* What's Included */}
                    <div
                      className={`mt-6 border-t pt-5 ${
                        isPopular
                          ? "border-theme-on-dark/12"
                          : "border-theme-ink/12"
                      }`}
                    >
                      <span
                        className={`block text-[11px] font-medium uppercase tracking-[0.14em] ${
                          isPopular
                            ? "text-theme-on-dark/50"
                            : "text-theme-ink/55"
                        }`}
                      >
                        What&rsquo;s included
                      </span>
                      <ul className="mt-3.5 space-y-2.5">
                        {plan.included.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2.5 text-[14px] leading-[1.45] ${
                              isPopular
                                ? "text-theme-on-dark/85"
                                : "text-theme-ink/85"
                            }`}
                          >
                            <Check
                              className={`mt-[2px] h-4 w-4 shrink-0 ${
                                isPopular ? "text-champagne" : "text-bronze"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 pt-2">
                    <Link
                      href={`/contact?plan=${plan.id}`}
                      className={`inline-flex w-full items-center justify-center rounded-[4px] px-5 py-3.5 text-[14px] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                        isPopular
                          ? "bg-champagne text-theme-dark hover:bg-[var(--color-champagne-deep)]"
                          : "bg-transparent text-theme-ink border border-theme-ink/25 hover:bg-theme-dark hover:text-theme-on-dark hover:border-theme-dark"
                      }`}
                    >
                      {plan.ctaLabel} →
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Billing Note */}
        <p className="mt-8 text-center text-[13px] md:text-[14px] text-theme-ink/60">
          Ad spend is billed separately and prepaid. No setup fees. No lock-in.
        </p>

        {/* Quiet Plan Comparison Table (for instant scanning & featured snippets) */}
        <div className="mt-12 overflow-x-auto border-t border-theme-ink/15 pt-10">
          <table className="w-full min-w-[600px] border-collapse text-left text-[14px]">
            <caption className="mb-4 text-left text-[13px] font-medium text-theme-ink/65">
              Compare monthly Cincronates plans at a glance
            </caption>
            <thead>
              <tr className="border-b border-theme-ink/20 text-[13px] font-semibold text-theme-ink">
                <th scope="col" className="py-3 pr-4">
                  Feature
                </th>
                <th scope="col" className="py-3 px-4 tabular-nums">
                  Starter (From $149/mo)
                </th>
                <th scope="col" className="py-3 px-4 tabular-nums text-bronze">
                  Growth (From $399/mo)
                </th>
                <th scope="col" className="py-3 pl-4 tabular-nums">
                  Partner (Up to $1,500/mo)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-theme-ink/10 text-theme-ink/80">
              <tr>
                <th scope="row" className="py-3 pr-4 font-medium text-theme-ink">
                  Best for
                </th>
                <td className="py-3 px-4">Local businesses</td>
                <td className="py-3 px-4">Startups &amp; D2C brands</td>
                <td className="py-3 pl-4">Growing brands &amp; agencies</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-medium text-theme-ink">
                  SEO, AEO &amp; GEO visibility
                </th>
                <td className="py-3 px-4">Included</td>
                <td className="py-3 px-4">Included</td>
                <td className="py-3 pl-4">Included</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-medium text-theme-ink">
                  Performance marketing &amp; tracking
                </th>
                <td className="py-3 px-4 text-theme-ink/45">Add-on</td>
                <td className="py-3 px-4">Included</td>
                <td className="py-3 pl-4">Included</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-medium text-theme-ink">
                  Website &amp; n8n automation
                </th>
                <td className="py-3 px-4 text-theme-ink/45">Separate scope</td>
                <td className="py-3 px-4 text-theme-ink/45">Separate scope</td>
                <td className="py-3 pl-4">Included</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-medium text-theme-ink">
                  Reporting &amp; strategy
                </th>
                <td className="py-3 px-4">Monthly report</td>
                <td className="py-3 px-4">Monthly growth review</td>
                <td className="py-3 pl-4">Dedicated strategy support</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-medium text-theme-ink">
                  Contract lock-in
                </th>
                <td className="py-3 px-4">None (30-day notice)</td>
                <td className="py-3 px-4">None (30-day notice)</td>
                <td className="py-3 pl-4">None (30-day notice)</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 02 — ONE-TIME: Editorial Service Directory */}
        <div className="mt-14 md:mt-16 border-t border-theme-ink/15 pt-14 md:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Section Introduction */}
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
                02 — ONE-TIME
              </p>

              <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.03em] leading-[1.08] text-theme-ink">
                Need just one thing?{" "}
                <span className="block text-bronze">We&rsquo;ve got you.</span>
              </h3>

              <p className="mt-4 text-[15px] leading-[1.65] text-theme-ink/78">
                Not every business needs a monthly retainer. Hire us for a
                specific project, a single service or a one-time requirement.
              </p>

              <ul className="mt-6 space-y-2.5">
                {["No subscriptions", "No unnecessary commitments"].map(
                  (benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2.5 text-[14px] font-medium text-theme-ink/85"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-bronze"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  )
                )}
              </ul>

              <div className="mt-8">
                <Link
                  href="/#capabilities"
                  className="inline-flex items-center justify-center rounded-[4px] bg-theme-dark px-6 py-3.5 text-[14px] font-semibold tracking-[-0.01em] text-theme-on-dark hover:bg-theme-dark-accent transition-colors duration-200"
                >
                  Explore Services →
                </Link>
              </div>
            </Reveal>

            {/* Right Column: Two-Column Editorial Directory (3 services per column) */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14">
              {[LEFT_COLUMN_SERVICES, RIGHT_COLUMN_SERVICES].map(
                (columnServices, colIdx) => (
                  <div
                    key={colIdx}
                    className={
                      colIdx === 0
                        ? "border-t border-theme-ink/15"
                        : "md:border-t md:border-theme-ink/15"
                    }
                  >
                    {columnServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={service.href}
                        className="group block border-b border-theme-ink/15 py-6 sm:py-7 transition-colors duration-200"
                      >
                        <h4 className="font-[family-name:var(--font-manrope)] text-[18px] lg:text-[19px] font-semibold tracking-[-0.02em] leading-[1.25] text-theme-ink transition-colors duration-200 group-hover:text-bronze">
                          {service.title}
                        </h4>

                        <p className="mt-2 text-[14px] leading-[1.6] text-theme-ink/72 max-w-[38ch]">
                          {service.description}
                        </p>

                        <div className="mt-4 flex items-center justify-between gap-4">
                          <span className="text-[13px] font-medium text-theme-ink/85">
                            {service.pricing}
                          </span>
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-theme-ink/45 transition-all duration-200 group-hover:text-bronze group-hover:translate-x-1"
                          >
                            <span>Enquire</span>
                            <span>→</span>
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* 03 — CUSTOM: Custom Project CTA */}
        <Reveal delay={0.1}>
          <div className="mt-12 md:mt-14 rounded-[8px] bg-theme-dark text-theme-on-dark border border-theme-on-dark/12 px-6 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-[680px]">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-champagne">
                03 — CUSTOM
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.15] text-theme-on-dark">
                Have something specific in mind?
              </h3>
              <p className="mt-2 text-[14px] md:text-[15px] leading-[1.6] text-theme-on-dark/75">
                From a single logo to a complete business platform, tell us what
                you need. We&rsquo;ll scope the work and provide a clear quote.
              </p>
            </div>

            <Link
              href="/contact?plan=personal#schedule-a-call"
              className="inline-flex shrink-0 items-center justify-center rounded-[4px] bg-champagne px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-theme-dark hover:bg-[var(--color-champagne-deep)] transition-colors duration-200"
            >
              Discuss Your Project →
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
