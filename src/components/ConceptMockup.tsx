import Image from "next/image";
import type { ConceptProject } from "@/data/work";

interface ConceptMockupProps {
  project: ConceptProject;
}

export function ConceptMockup({ project }: ConceptMockupProps) {
  const { mockupVariant: variant, imageSrc, imageAlt } = project;

  if (variant === "web-platform") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-theme-ink/15 bg-theme-dark p-4 sm:p-6 flex flex-col justify-between text-theme-on-dark">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-theme-on-dark/15 pb-2.5">
          <span className="text-[10px] uppercase tracking-[0.12em] text-theme-on-dark/60">
            DESKTOP &amp; MOBILE WEB SYSTEM
          </span>
          <span className="border border-theme-on-dark/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] text-theme-on-dark/70">
            Concept Project
          </span>
        </div>

        {/* Desktop + Mobile Mockup Composition */}
        <div className="my-auto py-3 grid grid-cols-12 gap-3 sm:gap-4 items-end h-[80%]">
          {/* Desktop Browser Frame */}
          <div className="col-span-9 h-full border border-theme-on-dark/20 bg-theme-light text-theme-ink rounded-[2px] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-theme-ink/12 px-3 py-1.5 bg-theme-light">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-theme-ink/30" />
                <span className="h-1.5 w-1.5 rounded-full bg-theme-ink/20" />
                <span className="h-1.5 w-1.5 rounded-full bg-theme-ink/20" />
              </div>
              <span className="text-[8px] uppercase tracking-[0.12em] text-theme-ink/45">
                advisory-concept.internal
              </span>
            </div>

            <div className="flex-1 grid grid-cols-12">
              <div className="col-span-7 p-3 sm:p-4 flex flex-col justify-between bg-theme-dark text-theme-on-dark">
                <span className="text-[7px] sm:text-[8px] uppercase tracking-[0.14em] text-theme-on-dark/55">
                  PRACTICE · STRATEGY
                </span>
                <div>
                  <p className="font-[family-name:var(--font-manrope)] text-[12px] sm:text-[15px] font-bold leading-[1.15] tracking-[-0.02em]">
                    Clarity for complex advisory firms.
                  </p>
                  <p className="mt-1.5 text-[8px] sm:text-[9px] leading-[1.45] text-theme-on-dark/70 hidden sm:block">
                    Editorial hierarchy paired with structured consultation routing.
                  </p>
                </div>
                <div className="inline-flex w-fit bg-theme-on-dark text-theme-dark px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.06em]">
                  Book Review
                </div>
              </div>
              <div className="col-span-5 relative bg-theme-dark-deep">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 1024px) 40vw, 22vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Mobile Viewport Frame */}
          <div className="col-span-3 h-[88%] border border-theme-on-dark/25 bg-theme-light text-theme-ink rounded-[2px] flex flex-col overflow-hidden">
            <div className="border-b border-theme-ink/12 px-2 py-1 flex items-center justify-between">
              <span className="text-[7px] font-bold tracking-tight text-theme-ink">
                BRAND
              </span>
              <span className="h-1 w-2.5 bg-theme-ink/50" />
            </div>
            <div className="relative h-[44%] w-full bg-theme-dark">
              <Image
                src={imageSrc}
                alt=""
                fill
                sizes="12vw"
                className="object-cover object-center"
              />
            </div>
            <div className="flex-1 p-2 flex flex-col justify-between">
              <div>
                <p className="font-[family-name:var(--font-manrope)] text-[8px] sm:text-[9px] font-bold leading-tight text-theme-ink">
                  Advisory Architecture
                </p>
                <div className="mt-1.5 space-y-1">
                  <div className="h-1 w-full bg-theme-ink/15" />
                  <div className="h-1 w-[75%] bg-theme-ink/15" />
                </div>
              </div>
              <div className="h-3.5 w-full bg-theme-dark flex items-center justify-center">
                <span className="text-[6px] uppercase tracking-[0.08em] text-theme-on-dark">
                  Enquire
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Spec */}
        <div className="border-t border-theme-on-dark/15 pt-2.5 flex items-center justify-between text-[10px] text-theme-on-dark/55">
          <span>Responsive Desktop + Mobile Viewport</span>
          <span>Internal Demonstration</span>
        </div>
      </div>
    );
  }

  if (variant === "automation-system") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-theme-ink/15 bg-theme-light p-4 sm:p-6 flex flex-col justify-between text-theme-ink">
        <div className="flex items-center justify-between border-b border-theme-ink/12 pb-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-theme-ink/70">
            APPLICATION INTERFACE · WORKFLOW ENGINE
          </span>
          <span className="border border-theme-ink/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] text-theme-ink/60">
            Concept Project
          </span>
        </div>

        <div className="my-auto py-3 grid grid-cols-12 gap-3 sm:gap-4 items-stretch h-[80%]">
          {/* Workspace Environment Visual */}
          <div className="col-span-4 relative rounded-[2px] overflow-hidden border border-theme-ink/12 bg-theme-dark">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 32vw, 18vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-theme-dark/90 px-2.5 py-2 text-theme-on-dark">
              <p className="text-[8px] uppercase tracking-[0.1em] text-theme-on-dark/60">
                OPERATOR CONSOLE
              </p>
              <p className="text-[10px] font-medium">Human-in-the-Loop</p>
            </div>
          </div>

          {/* Application Interface Panel */}
          <div className="col-span-8 border border-theme-ink/15 rounded-[2px] p-3 sm:p-4 flex flex-col justify-between bg-theme-light">
            <div className="grid grid-cols-2 gap-2">
              {[
                { step: "01", title: "Webhook Intake", sub: "Schema validated", active: false },
                { step: "02", title: "AI Triage", sub: "Priority & brief", active: true },
                { step: "03", title: "CRM Deal Sync", sub: "Owner assigned", active: false },
                { step: "04", title: "Calendar Route", sub: "Instant link", active: false },
              ].map((node) => (
                <div
                  key={node.step}
                  className={`p-2 sm:p-2.5 border rounded-[1px] flex flex-col justify-between ${
                    node.active
                      ? "bg-theme-dark border-theme-dark text-theme-on-dark"
                      : "bg-theme-light border-theme-ink/15 text-theme-ink"
                  }`}
                >
                  <span
                    className={`text-[8px] uppercase tracking-[0.12em] ${
                      node.active ? "text-theme-on-dark/60" : "text-theme-ink/45"
                    }`}
                  >
                    NODE {node.step}
                  </span>
                  <div className="mt-1">
                    <p className="font-[family-name:var(--font-manrope)] text-[11px] sm:text-[12px] font-semibold leading-tight">
                      {node.title}
                    </p>
                    <p
                      className={`text-[9px] mt-0.5 ${
                        node.active ? "text-theme-on-dark/75" : "text-theme-ink/60"
                      }`}
                    >
                      {node.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-theme-ink/12 pt-2 flex items-center justify-between text-[9px] text-theme-ink/60">
              <span>Audit Log: Active</span>
              <span>Retry Policy: Deterministic</span>
            </div>
          </div>
        </div>

        <div className="border-t border-theme-ink/12 pt-2.5 flex items-center justify-between text-[10px] text-theme-ink/55">
          <span>Application UI + Operational Environment</span>
          <span>Internal Demonstration</span>
        </div>
      </div>
    );
  }

  if (variant === "growth-architecture") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-theme-ink/15 bg-theme-dark p-4 sm:p-6 flex flex-col justify-between text-theme-on-dark">
        <div className="flex items-center justify-between border-b border-theme-on-dark/15 pb-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-theme-on-dark/80">
            CAMPAIGN CREATIVE &amp; ATTRIBUTION
          </span>
          <span className="border border-theme-on-dark/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] text-theme-on-dark/70">
            Concept Project
          </span>
        </div>

        <div className="my-auto py-3 grid grid-cols-12 gap-3 sm:gap-4 items-stretch h-[80%]">
          {/* Campaign Creative Preview Card */}
          <div className="col-span-5 relative rounded-[2px] overflow-hidden border border-theme-on-dark/20 bg-theme-light text-theme-ink flex flex-col">
            <div className="relative flex-1 bg-theme-ink/5">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 38vw, 20vw"
                className="object-cover object-center"
              />
            </div>
            <div className="p-2.5 sm:p-3 bg-theme-light border-t border-theme-ink/12">
              <p className="text-[7px] uppercase tracking-[0.14em] text-theme-ink/50">
                CAMPAIGN UNIT 01
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-manrope)] text-[11px] sm:text-[12px] font-bold leading-tight text-theme-ink">
                Built for long-term operational scale.
              </p>
            </div>
          </div>

          {/* Attribution Architecture Panel */}
          <div className="col-span-7 flex flex-col justify-between space-y-2">
            {[
              { label: "01 — High-Intent Search Capture", width: "w-[88%]", tag: "Demand" },
              { label: "02 — Matched Landing Architecture", width: "w-[72%]", tag: "Conversion" },
              { label: "03 — Server-Side CRM Attribution", width: "w-[56%]", tag: "Pipeline" },
            ].map((row) => (
              <div key={row.label} className="border border-theme-on-dark/15 p-2.5 sm:p-3 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-theme-on-dark/85">
                  <span className="truncate pr-2">{row.label}</span>
                  <span className="text-[8px] uppercase tracking-[0.1em] text-theme-on-dark/55 shrink-0">
                    {row.tag}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-theme-on-dark/12 mt-2">
                  <div className={`h-full ${row.width} bg-theme-on-dark`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-theme-on-dark/15 pt-2.5 flex items-center justify-between text-[10px] text-theme-on-dark/55">
          <span>Creative Unit + Attribution Schema</span>
          <span>Internal Demonstration</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-theme-ink/15 bg-theme-light p-4 sm:p-6 flex flex-col justify-between text-theme-ink">
      <div className="flex items-center justify-between border-b border-theme-ink/12 pb-2.5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-theme-ink/70">
          BRAND IDENTITY COMPOSITION
        </span>
        <span className="border border-theme-ink/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] text-theme-ink/60">
          Concept Project
        </span>
      </div>

      <div className="my-auto py-3 grid grid-cols-12 gap-3 sm:gap-4 items-stretch h-[80%]">
        {/* Editorial Print / Brand Specimen Photograph */}
        <div className="col-span-6 relative rounded-[2px] overflow-hidden border border-theme-ink/12 bg-theme-ink/5">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 45vw, 24vw"
            className="object-cover object-center"
          />
        </div>

        {/* Typographic & Colour System Spec */}
        <div className="col-span-6 border border-theme-ink/15 rounded-[2px] p-3 sm:p-4 flex flex-col justify-between bg-theme-light">
          <div>
            <p className="text-[8px] uppercase tracking-[0.12em] text-theme-ink/50">
              TYPOGRAPHIC SCALE
            </p>
            <p className="mt-1.5 font-[family-name:var(--font-manrope)] text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] leading-none text-theme-ink">
              Aa Bb
            </p>
            <p className="mt-1.5 text-[10px] text-theme-ink/65 leading-snug">
              Manrope Display + Inter Body
            </p>
          </div>

          <div className="space-y-1.5 border-t border-theme-ink/12 pt-2.5">
            <div className="flex items-center justify-between text-[10px]">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 bg-theme-dark shrink-0" />
                <span className="font-mono text-theme-ink/80">Primary Dark</span>
              </div>
              <span className="text-[9px] text-theme-ink/50">Dark</span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 bg-theme-light border border-theme-ink/25 shrink-0" />
                <span className="font-mono text-theme-ink/80">Surface Light</span>
              </div>
              <span className="text-[9px] text-theme-ink/50">Light</span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 bg-theme-ink shrink-0" />
                <span className="font-mono text-theme-ink/80">Editorial Ink</span>
              </div>
              <span className="text-[9px] text-theme-ink/50">Ink</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-theme-ink/12 pt-2.5 flex items-center justify-between text-[10px] text-theme-ink/55">
        <span>Editorial Print + Three-Colour Tokens</span>
        <span>Internal Demonstration</span>
      </div>
    </div>
  );
}
