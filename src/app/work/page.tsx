import type { Metadata } from "next";
import Link from "next/link";
import { WorkDisciplineExplorer } from "@/components/WorkDisciplineExplorer";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Internal concept demonstrations illustrating our approach to web architecture, business automation, demand generation and corporate brand systems.",
};

export default function WorkPage() {
  return (
    <div className="bg-theme-light text-theme-ink">
      {/* Full-bleed Apple-style centered hero band */}
      <section
        data-theme="white"
        className="w-full bg-[#F6F4ED] text-theme-ink pt-[128px] pb-[64px] md:pt-[156px] md:pb-[76px] px-6 text-center"
      >
        <div className="mx-auto max-w-[780px]">
          <h1 className="font-[family-name:var(--font-manrope)] text-[38px] sm:text-[50px] md:text-[60px] font-bold tracking-[-0.038em] leading-[1.04] text-theme-ink text-balance">
            Good work speaks for itself.
          </h1>
          <p className="mt-4 mx-auto max-w-[540px] text-[17px] sm:text-[19px] font-normal leading-[1.48] text-theme-ink/72 text-balance">
            Live web applications, desktop software, workflow automations, and
            published graphic design shipped for real-world use.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-theme-dark text-theme-on-dark px-5.5 py-2.5 text-[14px] font-medium tracking-[-0.01em] hover:bg-theme-dark-accent transition-colors duration-200"
            >
              Start a project
            </Link>
            <Link
              href="#showcase"
              className="inline-flex items-center justify-center rounded-full border border-theme-ink/30 text-theme-ink px-5.5 py-2.5 text-[14px] font-medium tracking-[-0.01em] hover:bg-theme-dark hover:text-theme-on-dark hover:border-theme-dark transition-colors duration-200"
            >
              Explore concepts
            </Link>
          </div>
        </div>
      </section>

      {/* Clickable Discipline Explorer: Web Designing, Graphics Design, Video Editing, SEO/AEO/GEO & Automation */}
      <WorkDisciplineExplorer />

      {/* Full-bleed dark Apple-style closing banner */}
      <section
        data-theme="navy"
        className="w-full bg-[#0A0C0E] text-theme-on-dark py-[88px] md:py-[112px] px-6 text-center"
      >
        <div className="mx-auto max-w-[680px]">
          <h2 className="font-[family-name:var(--font-manrope)] text-[32px] sm:text-[42px] md:text-[48px] font-bold tracking-[-0.032em] leading-[1.08] text-white text-balance">
            Built around your business.
          </h2>
          <p className="mt-4 mx-auto max-w-[500px] text-[16px] sm:text-[18px] font-normal leading-[1.5] text-white/75 text-balance">
            Walk us through your website, marketing or workflows and we will
            outline a tailored concept.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-champagne text-theme-dark px-5.5 py-2.5 text-[14px] font-medium tracking-[-0.01em] hover:bg-champagne-soft transition-colors duration-200"
            >
              Talk to our team
            </Link>
            <Link
              href="/#capabilities"
              className="inline-flex items-center justify-center rounded-full border border-champagne/60 text-champagne px-5.5 py-2.5 text-[14px] font-medium tracking-[-0.01em] hover:bg-champagne hover:text-theme-dark transition-colors duration-200"
            >
              View services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
