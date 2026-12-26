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
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-12 md:gap-8">
          {/* Column 1 — Brand Identity & Contact Placeholders */}
          <div className="col-span-2 md:col-span-6 lg:col-span-5">
            <Logo theme="navy" />
            <p className="mt-5 max-w-[360px] text-[15px] leading-[1.65] text-theme-on-dark/75">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-7 flex items-center gap-3" aria-label="Contact and social links">
              <a
                href={SITE_CONFIG.contactEmailHref}
                aria-label={`Email ${SITE_CONFIG.contactEmailPlaceholder}`}
                title={SITE_CONFIG.contactEmailPlaceholder}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-theme-on-dark/18 text-theme-on-dark/75 hover:border-champagne hover:text-champagne transition-colors duration-200"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>

              <a
                href={SITE_CONFIG.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cincronates on LinkedIn"
                title="LinkedIn — Cincronates"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-theme-on-dark/18 text-theme-on-dark/75 hover:border-champagne hover:text-champagne transition-colors duration-200"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>

              <a
                href={SITE_CONFIG.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cincronates on X"
                title="X — @cincronates"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-theme-on-dark/18 text-theme-on-dark/75 hover:border-champagne hover:text-champagne transition-colors duration-200"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cincronates on Instagram"
                title="Instagram — @cincronates"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-theme-on-dark/18 text-theme-on-dark/75 hover:border-champagne hover:text-champagne transition-colors duration-200"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 — COMPANY */}
          <div className="col-span-1 md:col-span-3 lg:col-span-3 lg:col-start-7">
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
          <div className="col-span-1 md:col-span-3 lg:col-span-3">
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
