import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { CookiePreferencesButton } from "./CookieConsent";
import {
  SITE_CONFIG,
  FOOTER_COMPANY_LINKS,
  FOOTER_EXPLORE_LINKS,
} from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-theme="navy"
      className="bg-theme-dark text-theme-on-dark border-t border-theme-on-dark/15"
    >
      <Container className="py-[64px] md:py-[88px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Column 1 — Brand Identity & Contact Placeholders */}
          <div className="md:col-span-6 lg:col-span-5">
            <Logo theme="navy" />
            <p className="mt-5 max-w-[360px] text-[15px] leading-[1.65] text-theme-on-dark/75">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-7 space-y-2.5 text-[14px]">
              <p className="text-theme-on-dark/60">
                <a
                  href={SITE_CONFIG.contactEmailHref}
                  className="text-theme-on-dark underline underline-offset-4 decoration-theme-on-dark/30 hover:text-champagne hover:decoration-champagne transition-colors duration-200"
                >
                  {SITE_CONFIG.contactEmailPlaceholder}
                </a>
              </p>
              {!SITE_CONFIG.linkedInPlaceholder.includes("[") && (
                <p className="text-theme-on-dark/60">
                  <a
                    href={SITE_CONFIG.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-theme-on-dark/80 underline underline-offset-4 decoration-theme-on-dark/25 hover:text-champagne hover:decoration-champagne transition-colors duration-200"
                  >
                    {SITE_CONFIG.linkedInPlaceholder}
                  </a>
                </p>
              )}
              <p className="text-theme-on-dark/60">
                <a
                  href={SITE_CONFIG.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-theme-on-dark/80 underline underline-offset-4 decoration-theme-on-dark/25 hover:text-champagne hover:decoration-champagne transition-colors duration-200"
                >
                  {SITE_CONFIG.xLabel}
                </a>
              </p>
              <p className="text-theme-on-dark/60">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-theme-on-dark/80 underline underline-offset-4 decoration-theme-on-dark/25 hover:text-champagne hover:decoration-champagne transition-colors duration-200"
                >
                  {SITE_CONFIG.instagramLabel}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2 — COMPANY */}
          <div className="md:col-span-3 lg:col-span-3 lg:col-start-7">
            <h2 id="footer-company" className="text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-on-dark/55">
              COMPANY
            </h2>
            <ul className="mt-5 space-y-3.5">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-theme-on-dark/80 hover:text-theme-on-dark transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — EXPLORE */}
          <div className="md:col-span-3 lg:col-span-3">
            <h2 id="footer-explore" className="text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-on-dark/55">
              EXPLORE
            </h2>
            <ul className="mt-5 space-y-3.5">
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-theme-on-dark/80 hover:text-theme-on-dark transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-theme-on-dark/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-theme-on-dark/55">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>
              &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
            </p>
            <span aria-hidden="true" className="hidden sm:inline text-theme-on-dark/25">
              ·
            </span>
            <p>
              By <span className="text-theme-on-dark/70">{SITE_CONFIG.authorName}</span>
            </p>
            <span aria-hidden="true" className="hidden sm:inline text-theme-on-dark/25">
              ·
            </span>
            <p>
              Updated{" "}
              <time dateTime={SITE_CONFIG.dateModified}>December 26, 2026</time>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/privacy"
              className="hover:text-theme-on-dark transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-theme-on-dark transition-colors duration-200"
            >
              Terms of Use
            </Link>
            <Link
              href="/refund-policy"
              className="hover:text-theme-on-dark transition-colors duration-200"
            >
              Refund Policy
            </Link>
            <CookiePreferencesButton />
          </div>
        </div>
      </Container>
    </footer>
  );
}
