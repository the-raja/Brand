import type { ServiceItem } from "@/data/services";

interface ServicePreviewProps {
  slug: ServiceItem["slug"] | string;
  size?: "compact" | "featured";
}

function PreviewFrame({
  label,
  theme = "light",
  size = "compact",
  children,
}: {
  label: string;
  theme?: "light" | "navy";
  size?: "compact" | "featured";
  children: React.ReactNode;
}) {
  const isNavy = theme === "navy";
  const isFeatured = size === "featured";

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border flex flex-col justify-between ${
        isNavy
          ? "bg-theme-dark border-theme-dark text-theme-on-dark"
          : "bg-theme-light border-theme-ink/15 text-theme-ink"
      } ${isFeatured ? "p-6 sm:p-8" : "p-3.5"}`}
    >
      <div
        className={`flex items-center justify-between border-b ${
          isNavy ? "border-theme-on-dark/15" : "border-theme-ink/12"
        } ${isFeatured ? "pb-3" : "pb-1.5"}`}
      >
        <span
          className={`uppercase tracking-[0.12em] font-medium ${
            isFeatured ? "text-[10px]" : "text-[8px]"
          } ${isNavy ? "text-theme-on-dark/60" : "text-theme-ink/55"}`}
        >
          {label}
        </span>
        <span
          className={`uppercase tracking-[0.1em] ${
            isFeatured ? "text-[9px] px-2 py-0.5" : "text-[7px] px-1.5 py-0.5"
          } border ${
            isNavy
              ? "border-theme-on-dark/20 text-theme-on-dark/60"
              : "border-theme-ink/20 text-theme-ink/55"
          }`}
        >
          Illustrative Concept
        </span>
      </div>

      {children}
    </div>
  );
}

export function ServicePreview({
  slug,
  size = "compact",
}: ServicePreviewProps) {
  const isFeatured = size === "featured";

  if (slug === "ecommerce") {
    return (
      <PreviewFrame label="Commerce Engine" theme="navy" size={size}>
        <div className="my-auto grid grid-cols-12 gap-2 py-1 items-stretch">
          <div className="col-span-7 border border-theme-on-dark/15 p-2 flex flex-col justify-between gap-2">
            <div className={`w-full bg-theme-on-dark/12 ${isFeatured ? "h-12" : "h-6"} flex items-center justify-center`}>
              <span className={`${isFeatured ? "text-[9px]" : "text-[6px]"} uppercase tracking-[0.12em] text-theme-on-dark/55`}>
                Product Detail
              </span>
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-[80%] bg-theme-on-dark/75" />
              <div className="h-1 w-[55%] bg-champagne/80" />
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between gap-1.5">
            {[
              { label: "Checkout", state: "Fast" },
              { label: "Inventory", state: "Synced" },
              { label: "Retention", state: "Active" },
            ].map((row) => (
              <div
                key={row.label}
                className={`border border-theme-on-dark/15 flex items-center justify-between ${
                  isFeatured ? "px-2.5 py-1.5 text-[10px]" : "px-1.5 py-1 text-[7px]"
                }`}
              >
                <span className="text-theme-on-dark/80 truncate pr-1">{row.label}</span>
                <span className="text-champagne shrink-0">{row.state}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          className={`border-t border-theme-on-dark/15 flex items-center justify-between text-theme-on-dark/50 ${
            isFeatured ? "pt-2.5 text-[10px]" : "pt-1.5 text-[7px]"
          }`}
        >
          <span>Storefront → ERP → Lifecycle</span>
          <span>D2C Stack</span>
        </div>
      </PreviewFrame>
    );
  }

  if (slug === "events-hospitality") {
    return (
      <PreviewFrame label="Direct Booking Flow" theme="light" size={size}>
        <div className="my-auto grid grid-cols-3 gap-1.5 py-1 items-stretch">
          {[
            { num: "01", label: "Venue", active: false },
            { num: "02", label: "Dates", active: true },
            { num: "03", label: "Confirm", active: false },
          ].map((step) => (
            <div
              key={step.num}
              className={`border rounded-[2px] flex flex-col justify-between ${
                isFeatured ? "p-3 min-h-[76px]" : "p-1.5 min-h-[42px]"
              } ${
                step.active
                  ? "bg-theme-dark border-theme-dark text-theme-on-dark"
                  : "bg-theme-light border-theme-ink/18 text-theme-ink"
              }`}
            >
              <span
                className={`${isFeatured ? "text-[9px]" : "text-[6px]"} tracking-[0.1em] ${
                  step.active ? "text-champagne" : "text-theme-ink/45"
                }`}
              >
                {step.num}
              </span>
              <span className={`font-semibold ${isFeatured ? "text-[12px]" : "text-[8px]"}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
        <div
          className={`border-t border-theme-ink/12 flex items-center justify-between text-theme-ink/55 ${
            isFeatured ? "pt-2.5 text-[10px]" : "pt-1.5 text-[7px]"
          }`}
        >
          <span>Direct Reservation · Concierge</span>
          <span>Zero OTA Fee</span>
        </div>
      </PreviewFrame>
    );
  }

  if (slug === "growth-marketing") {
    return (
      <PreviewFrame label="Search & Demand" theme="navy" size={size}>
        <div className="my-auto space-y-2 py-1">
          {[
            { name: "Commercial Search Intent", bar: "w-[86%]", tag: "SEO" },
            { name: "Qualified Landing Flow", bar: "w-[68%]", tag: "Paid" },
            { name: "CRM Pipeline Attribution", bar: "w-[52%]", tag: "SQL" },
          ].map((row) => (
            <div key={row.name} className="space-y-1">
              <div
                className={`flex items-center justify-between ${
                  isFeatured ? "text-[11px]" : "text-[8px]"
                } text-theme-on-dark/80`}
              >
                <span className="truncate pr-2">{row.name}</span>
                <span className="text-theme-on-dark/50 uppercase tracking-[0.08em]">
                  {row.tag}
                </span>
              </div>
              <div
                className={`w-full bg-theme-on-dark/12 ${
                  isFeatured ? "h-1.5" : "h-1"
                }`}
              >
                <div className={`h-full bg-theme-on-dark ${row.bar}`} />
              </div>
            </div>
          ))}
        </div>
        <div
          className={`border-t border-theme-on-dark/15 flex items-center justify-between text-theme-on-dark/50 ${
            isFeatured ? "pt-2.5 text-[10px]" : "pt-1.5 text-[7px]"
          }`}
        >
          <span>Intent → Landing → CRM</span>
          <span>Channel Index</span>
        </div>
      </PreviewFrame>
    );
  }

  if (slug === "web-development") {
    return (
      <PreviewFrame label="Desktop & Mobile UI" theme="light" size={size}>
        <div className="my-auto relative flex items-end gap-2.5 py-1 h-full">
          {/* Desktop Viewport */}
          <div className="flex-1 h-full border border-theme-ink/18 bg-theme-dark text-theme-on-dark p-2.5 flex flex-col justify-between rounded-[1px]">
            <div className="flex items-center justify-between border-b border-theme-on-dark/15 pb-1">
              <div className="flex gap-1">
                <span className="h-1 w-1 rounded-full bg-theme-on-dark/45" />
                <span className="h-1 w-1 rounded-full bg-theme-on-dark/25" />
              </div>
              <span
                className={`${
                  isFeatured ? "text-[8px]" : "text-[6px]"
                } uppercase tracking-[0.12em] text-theme-on-dark/45`}
              >
                1440px Grid
              </span>
            </div>
            <div className="space-y-1 my-auto">
              <div
                className={`bg-theme-on-dark w-[80%] ${
                  isFeatured ? "h-3" : "h-1.5"
                }`}
              />
              <div
                className={`bg-theme-on-dark/60 w-[55%] ${
                  isFeatured ? "h-2" : "h-1"
                }`}
              />
              <div
                className={`bg-theme-on-dark/25 w-[70%] ${
                  isFeatured ? "h-1.5 mt-2" : "h-0.5 mt-1"
                }`}
              />
            </div>
            <div className="flex items-center gap-1.5">
              <div
                className={`bg-theme-on-dark ${
                  isFeatured ? "h-3.5 w-12" : "h-2 w-7"
                }`}
              />
              <div className="h-[1px] w-6 bg-theme-on-dark/40" />
            </div>
          </div>

          {/* Mobile Viewport */}
          <div
            className={`h-[82%] border border-theme-ink/25 bg-theme-light text-theme-ink p-2 flex flex-col justify-between rounded-[1px] shrink-0 ${
              isFeatured ? "w-[28%]" : "w-[30%]"
            }`}
          >
            <div className="flex items-center justify-between border-b border-theme-ink/12 pb-1">
              <span className="h-1 w-4 bg-theme-ink" />
              <span className="h-1 w-1.5 bg-theme-ink/40" />
            </div>
            <div className="space-y-1 my-auto">
              <div className="h-1.5 w-[85%] bg-theme-dark" />
              <div className="h-1 w-[65%] bg-theme-ink/35" />
              <div className="h-3 w-full border border-theme-ink/15 mt-1" />
            </div>
            <div className="h-2 w-full bg-theme-dark" />
          </div>
        </div>
      </PreviewFrame>
    );
  }

  if (slug === "ai-automation") {
    return (
      <PreviewFrame label="Automation Flow" theme="light" size={size}>
        <div className="my-auto grid grid-cols-3 gap-1.5 sm:gap-2.5 py-1 items-stretch">
          {[
            { step: "01", title: "Intake", active: false },
            { step: "02", title: "AI Triage", active: true },
            { step: "03", title: "CRM Sync", active: false },
          ].map((node) => (
            <div
              key={node.step}
              className={`border rounded-[1px] flex flex-col justify-between ${
                isFeatured ? "p-3 min-h-[82px]" : "p-1.5 min-h-[44px]"
              } ${
                node.active
                  ? "bg-theme-dark border-theme-dark text-theme-on-dark"
                  : "bg-theme-light border-theme-ink/18 text-theme-ink"
              }`}
            >
              <span
                className={`uppercase tracking-[0.1em] ${
                  isFeatured ? "text-[9px]" : "text-[6px]"
                } ${node.active ? "text-theme-on-dark/60" : "text-theme-ink/45"}`}
              >
                {node.step}
              </span>
              <span
                className={`font-semibold tracking-[-0.01em] ${
                  isFeatured ? "text-[12px]" : "text-[8px]"
                }`}
              >
                {node.title}
              </span>
            </div>
          ))}
        </div>
        <div
          className={`border-t border-theme-ink/12 flex items-center justify-between text-theme-ink/55 ${
            isFeatured ? "pt-2.5 text-[10px]" : "pt-1.5 text-[7px]"
          }`}
        >
          <span>Webhook · Schema Check</span>
          <span>Human Review</span>
        </div>
      </PreviewFrame>
    );
  }

  if (slug === "creative-branding") {
    return (
      <PreviewFrame label="Identity System" theme="navy" size={size}>
        <div className="my-auto grid grid-cols-12 gap-3 items-center py-1">
          <div className="col-span-7 border-r border-theme-on-dark/15 pr-3">
            <p
              className={`font-[family-name:var(--font-manrope)] font-bold tracking-[-0.03em] leading-none text-theme-on-dark ${
                isFeatured ? "text-[34px]" : "text-[19px]"
              }`}
            >
              Aa Bb
            </p>
            <p
              className={`mt-1.5 text-theme-on-dark/65 ${
                isFeatured ? "text-[11px]" : "text-[7px]"
              }`}
            >
              Editorial Type &amp; Grid
            </p>
          </div>
          <div className="col-span-5 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <span
                className={`${
                  isFeatured ? "h-4 w-4" : "h-2.5 w-2.5"
                } bg-theme-light border border-theme-on-dark/25 shrink-0`}
              />
              <span
                className={`font-mono text-theme-on-dark/75 ${
                  isFeatured ? "text-[10px]" : "text-[7px]"
                }`}
              >
                Light Surface
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className={`${
                  isFeatured ? "h-4 w-4" : "h-2.5 w-2.5"
                } bg-theme-ink border border-theme-on-dark/25 shrink-0`}
              />
              <span
                className={`font-mono text-theme-on-dark/75 ${
                  isFeatured ? "text-[10px]" : "text-[7px]"
                }`}
              >
                Editorial Ink
              </span>
            </div>
          </div>
        </div>
        <div
          className={`border-t border-theme-on-dark/15 flex items-center justify-between text-theme-on-dark/50 ${
            isFeatured ? "pt-2.5 text-[10px]" : "pt-1.5 text-[7px]"
          }`}
        >
          <span>Three-Colour Standard</span>
          <span>Design Tokens</span>
        </div>
      </PreviewFrame>
    );
  }

  if (slug === "data-intelligence") {
    return (
      <PreviewFrame label="Attribution View" theme="light" size={size}>
        <div className="my-auto space-y-1.5 py-1">
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { k: "Event Schema", v: "Server" },
              { k: "CRM Stage", v: "Synced" },
              { k: "Cadence", v: "Weekly" },
            ].map((cell) => (
              <div
                key={cell.k}
                className={`border border-theme-ink/15 ${
                  isFeatured ? "p-2.5" : "p-1.5"
                }`}
              >
                <p
                  className={`text-theme-ink/50 uppercase tracking-[0.08em] ${
                    isFeatured ? "text-[8px]" : "text-[6px]"
                  }`}
                >
                  {cell.k}
                </p>
                <p
                  className={`font-semibold text-theme-ink mt-0.5 ${
                    isFeatured ? "text-[12px]" : "text-[8px]"
                  }`}
                >
                  {cell.v}
                </p>
              </div>
            ))}
          </div>
          <div
            className={`border border-theme-ink/15 flex items-end gap-1 ${
              isFeatured ? "h-12 p-2" : "h-6 p-1"
            }`}
          >
            {["h-[42%]", "h-[65%]", "h-[54%]", "h-[82%]", "h-[74%]", "h-[95%]"].map(
              (h, idx) => (
                <div
                  key={idx}
                  className={`flex-1 ${h} ${
                    idx === 5 ? "bg-theme-dark" : "bg-theme-ink/20"
                  }`}
                />
              )
            )}
          </div>
        </div>
        <div
          className={`border-t border-theme-ink/12 flex items-center justify-between text-theme-ink/55 ${
            isFeatured ? "pt-2.5 text-[10px]" : "pt-1.5 text-[7px]"
          }`}
        >
          <span>GA4 + CRM Reconciliation</span>
          <span>Executive View</span>
        </div>
      </PreviewFrame>
    );
  }

  return (
    <PreviewFrame label="Partner Portal" theme="navy" size={size}>
      <div className="my-auto space-y-1.5 py-1">
        {[
          { item: "White-Label Build", state: "Staging QA" },
          { item: "CRM & Webhook Spec", state: "Documented" },
          { item: "Client Repo Handoff", state: "Ready" },
        ].map((row) => (
          <div
            key={row.item}
            className={`border border-theme-on-dark/15 flex items-center justify-between ${
              isFeatured ? "px-3 py-2 text-[11px]" : "px-2 py-1 text-[8px]"
            }`}
          >
            <span className="text-theme-on-dark/85 truncate pr-2">{row.item}</span>
            <span className="text-theme-on-dark/55 uppercase tracking-[0.08em] shrink-0">
              {row.state}
            </span>
          </div>
        ))}
      </div>
      <div
        className={`border-t border-theme-on-dark/15 flex items-center justify-between text-theme-on-dark/50 ${
          isFeatured ? "pt-2.5 text-[10px]" : "pt-1.5 text-[7px]"
        }`}
      >
        <span>NDA Fulfillment</span>
        <span>Dedicated Pod</span>
      </div>
    </PreviewFrame>
  );
}
