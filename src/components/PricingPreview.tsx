import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING_PLANS } from "@/data/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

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
              <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[34px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.6vw,4.65rem)] font-bold tracking-[-0.03em] leading-[1.05] text-theme-ink">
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

        {/* 3 Pricing Tiers */}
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

        {/* Personal Project Callout */}
        <Reveal delay={0.12}>
          <div className="mt-8 rounded-[8px] bg-theme-dark text-theme-on-dark border border-theme-on-dark/12 px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-[family-name:var(--font-manrope)] text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-theme-on-dark">
                Personal Project?
              </span>
              <span className="text-[14px] md:text-[15px] text-theme-on-dark/70">
                &mdash; Have a unique scope or one-off build in mind?
              </span>
            </div>

            <Link
              href="/contact?plan=personal#schedule-a-call"
              className="inline-flex shrink-0 items-center justify-center rounded-[4px] bg-champagne px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-theme-dark hover:bg-[var(--color-champagne-deep)] transition-colors duration-200"
            >
              DISCUSS NOW →
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
