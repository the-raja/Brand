"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./Container";
import { NAV_LINKS } from "@/data/site";

type NavTheme = "navy" | "white" | "stone";

function getInitialThemeForPath(pathname: string): NavTheme {
  // Pages whose first section is Light (Ivory) instead of Obsidian
  if (
    pathname.startsWith("/work") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/privacy") ||
    pathname.startsWith("/terms")
  ) {
    return "white";
  }
  return "navy";
}

export function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<NavTheme>(() =>
    getInitialThemeForPath(pathname)
  );
  const [inLandingHero, setInLandingHero] = useState(() => pathname === "/");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const detectSectionTheme = useCallback(() => {
    setScrolled(window.scrollY > 12);
    const themedRegions = document.querySelectorAll<HTMLElement>("[data-theme]");
    const probeY = 44;

    for (let i = 0; i < themedRegions.length; i++) {
      const region = themedRegions[i];
      const rect = region.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        const raw = region.dataset.theme;
        const nextTheme: NavTheme =
          raw === "stone" ? "stone" : raw === "white" ? "white" : "navy";
        setTheme(nextTheme);
        setInLandingHero(pathname === "/" && i === 0);
        return;
      }
    }
    setTheme(getInitialThemeForPath(pathname));
    setInLandingHero(pathname === "/");
  }, [pathname]);

  useEffect(() => {
    setTheme(getInitialThemeForPath(pathname));
    setMobileOpen(false);
    // Run after route DOM updates settle
    const raf = requestAnimationFrame(() => detectSectionTheme());
    const timer = window.setTimeout(() => detectSectionTheme(), 80);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [pathname, detectSectionTheme]);

  useEffect(() => {
    window.addEventListener("scroll", detectSectionTheme, { passive: true });
    window.addEventListener("resize", detectSectionTheme, { passive: true });
    return () => {
      window.removeEventListener("scroll", detectSectionTheme);
      window.removeEventListener("resize", detectSectionTheme);
    };
  }, [detectSectionTheme]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const effectiveTheme: NavTheme = mobileOpen
    ? "navy"
    : inLandingHero
      ? "navy"
      : theme === "navy"
        ? "white"
        : "navy";

  const isNavy = effectiveTheme === "navy";

  const headerBg =
    inLandingHero && !mobileOpen && !scrolled
      ? "bg-transparent text-theme-on-dark"
      : isNavy
        ? "bg-theme-dark/95 backdrop-blur-md text-theme-on-dark"
        : "bg-theme-light/95 backdrop-blur-md text-theme-ink";

  const borderClass =
    scrolled || !inLandingHero
      ? isNavy
        ? "border-b border-theme-on-dark/15"
        : "border-b border-theme-ink/12"
      : "border-b border-transparent";

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    setMobileOpen(false);

    if (pathname === "/") {
      e.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-250 ${headerBg} ${borderClass}`}
      >
      <Container>
        <nav
          aria-label="Primary navigation"
          className="flex h-[65px] md:h-[75px] items-center justify-between"
        >
          <Logo theme={isNavy ? "navy" : "white"} onClick={handleLogoClick} />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`relative py-1.5 text-[14px] font-medium tracking-[-0.01em] transition-opacity duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-left after:transition-transform after:duration-200 ${isNavy
                        ? "text-theme-on-dark/85 hover:text-theme-on-dark after:bg-champagne"
                        : "text-theme-ink/80 hover:text-theme-ink after:bg-theme-ink"
                        } ${isActive
                          ? "opacity-100 after:scale-x-100"
                          : "after:scale-x-0 hover:after:scale-x-100"
                        }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/contact#schedule-a-call"
              className={`inline-flex items-center justify-center px-5 py-2 text-[13.5px] font-medium tracking-[-0.01em] rounded-full transition-colors duration-200 ${isNavy
                ? "border border-theme-on-dark/28 text-theme-on-dark hover:border-champagne hover:text-champagne"
                : "bg-theme-dark text-theme-on-dark hover:bg-theme-dark-accent"
                }`}
            >
              Let&apos;s Talk
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[2px] transition-colors duration-200 ${isNavy
              ? "text-theme-on-dark hover:bg-theme-on-dark/10"
              : "text-theme-ink hover:bg-theme-ink/5"
              }`}
          >
            {mobileOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </nav>
      </Container>
      </header>

      {/* Mobile Menu Drawer — rendered outside <header> so backdrop-blur cannot clip position: fixed */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden fixed inset-x-0 top-[65px] md:top-[75px] h-[calc(100dvh-65px)] md:h-[calc(100dvh-75px)] z-50 bg-[#0d0d0c] text-theme-on-dark border-t border-theme-on-dark/15 overflow-y-auto"
        >
          <Container className="py-8 flex flex-col justify-between min-h-full">
            <ul className="divide-y divide-theme-on-dark/12 border-b border-theme-on-dark/12">
              {NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-4.5 font-[family-name:var(--font-manrope)] text-[22px] font-semibold tracking-[-0.02em] transition-colors duration-200 ${
                        isActive
                          ? "text-champagne"
                          : "text-theme-on-dark/88 hover:text-champagne"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true" className="text-[18px] text-theme-on-dark/45">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="pt-8 pb-6">
              <Link
                href="/contact#schedule-a-call"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-champagne text-theme-dark px-6 py-4 text-[15px] font-semibold hover:bg-champagne-soft transition-colors duration-200"
              >
                Let&apos;s Talk
              </Link>
              <p className="mt-5 text-[13px] text-theme-on-dark/60 leading-relaxed">
                Digital growth, technology and automation for businesses building what&apos;s next.
              </p>
            </div>
          </Container>
        </div>
      ) : null}
    </>
  );
}
