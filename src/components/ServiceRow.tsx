import Link from "next/link";
import type { ServiceItem } from "@/data/services";
import { ServicePreview } from "./ServicePreview";

interface ServiceRowProps {
  service: ServiceItem;
}

export function ServiceRow({ service }: ServiceRowProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group block border-b border-theme-ink/15 py-8 md:py-10 transition-colors duration-200 hover:border-theme-ink/45"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-4 md:gap-6">
        <span className="md:col-span-1 text-[13px] font-medium tracking-[0.06em] text-theme-ink/50">
          {service.number}
        </span>

        <h3 className="md:col-span-3 font-[family-name:var(--font-manrope)] text-[22px] md:text-[26px] font-semibold tracking-[-0.025em] leading-[1.15] text-theme-ink transition-transform duration-200 group-hover:translate-x-1">
          {service.title}
        </h3>

        <p className="md:col-span-4 text-[14px] md:text-[15px] font-normal leading-[1.6] text-theme-ink/68">
          {service.shortDescription}
        </p>

        <div className="md:col-span-3 w-full max-w-[260px] md:max-w-none pt-1 md:pt-0 transition-transform duration-200 group-hover:-translate-y-0.5">
          <ServicePreview slug={service.slug} size="compact" />
        </div>

        <div className="md:col-span-1 flex md:justify-end pt-1 md:pt-0">
          <span
            aria-hidden="true"
            className="inline-block text-[20px] text-theme-ink/70 transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-theme-ink"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
