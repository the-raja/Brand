import { Reveal } from "./Reveal";
import styles from "./WhyWorkWithUs.module.css";

interface WhyWorkWithUsProps {
  elevateCards?: boolean;
}

export function WhyWorkWithUs({ elevateCards = false }: WhyWorkWithUsProps) {
  return (
    <div style={{ transformStyle: "preserve-3d" }}>
      {/* 1. Centered Editorial Introduction */}
      <Reveal>
        <div className="mx-auto max-w-[780px] text-center">
          <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.16em] text-theme-ink/55">
            WHY WORK WITH US
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[34px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.4vw,4.35rem)] font-bold tracking-[-0.035em] leading-[1.05] text-theme-ink">
            Good work. Without the unnecessary overhead.
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[clamp(0.95rem,1.15vw,1.12rem)] font-normal leading-[1.68] text-theme-ink/70">
            A smarter operating model, built around people, direct collaboration
            and purposeful automation.
          </p>
        </div>
      </Reveal>

      {/* 2. Three Equal-Width Cards in a Single Row on Desktop */}
      <div
        className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* CARD 01 — LEANER BY DESIGN (Obsidian Card) */}
        <Reveal delay={0.02} className="md:col-span-2 lg:col-span-1 flex">
          <article
            style={
              elevateCards
                ? {
                    transform: "translateZ(30px)",
                    boxShadow: "0 24px 48px -12px rgba(20, 18, 15, 0.45)",
                  }
                : undefined
            }
            className={`${styles.editorialCard} group w-full rounded-[6px] bg-theme-dark text-theme-on-dark border border-theme-on-dark/10 hover:border-champagne/35 p-7 sm:p-8 flex flex-col justify-between min-h-[450px] lg:min-h-[500px] overflow-hidden transition-transform duration-300 hover:-translate-y-1.5`}
          >
            {/* Top Subtle Header */}
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.14em]">
              <span className="text-champagne">01 — Leaner by Design</span>
            </div>

            {/* Sculptural Global Meridian & Jaipur Beacon Artwork */}
            <div className={`${styles.artLayer} my-6`}>
              <svg
                viewBox="0 0 340 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Global client horizons connected to our Jaipur execution team"
                className="w-full h-auto"
              >
                {/* Sweeping horizon arcs */}
                <path
                  d="M -20 155 Q 150 20 360 125"
                  stroke="currentColor"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
                <path
                  d="M -10 110 Q 170 40 350 96"
                  stroke="var(--color-champagne)"
                  strokeOpacity="0.24"
                  strokeWidth="1"
                />

                {/* Animated global connection paths converging on Jaipur (242, 108) */}
                <path
                  d="M 38 62 C 110 48, 172 86, 242 108"
                  stroke="var(--color-champagne)"
                  strokeOpacity="0.7"
                  strokeWidth="1.25"
                  className={styles.meridianFlow}
                />
                <path
                  d="M 78 36 C 144 46, 194 82, 242 108"
                  stroke="currentColor"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />
                <path
                  d="M 54 148 C 122 146, 182 124, 242 108"
                  stroke="var(--color-champagne)"
                  strokeOpacity="0.48"
                  strokeWidth="1.15"
                  className={styles.meridianFlow}
                />

                {/* Subtle global client points */}
                <circle cx="38" cy="62" r="2.75" fill="currentColor" fillOpacity="0.75" />
                <circle cx="78" cy="36" r="2.25" fill="currentColor" fillOpacity="0.55" />
                <circle cx="54" cy="148" r="2.5" fill="currentColor" fillOpacity="0.65" />

                <text
                  x="38"
                  y="80"
                  fill="currentColor"
                  fillOpacity="0.48"
                  fontSize="9.5"
                  fontFamily="var(--font-sans)"
                  letterSpacing="0.06em"
                >
                  GLOBAL CLIENTS
                </text>

                {/* Jaipur Beacon */}
                <circle
                  cx="242"
                  cy="108"
                  r="34"
                  stroke="var(--color-champagne)"
                  strokeOpacity="0.18"
                  className={styles.beaconPulse}
                />
                <circle
                  cx="242"
                  cy="108"
                  r="19"
                  stroke="var(--color-champagne)"
                  strokeOpacity="0.45"
                />
                <circle cx="242" cy="108" r="5" fill="var(--color-champagne)" />

                <text
                  x="242"
                  y="160"
                  textAnchor="middle"
                  fill="var(--color-champagne)"
                  fontSize="10"
                  fontFamily="var(--font-heading)"
                  fontWeight="600"
                  letterSpacing="0.12em"
                >
                  OUR TEAM
                </text>
              </svg>
            </div>

            {/* Bottom Editorial Copy */}
            <div>
              <h3 className="font-[family-name:var(--font-manrope)] text-[24px] lg:text-[26px] font-bold tracking-[-0.025em] leading-[1.16] text-theme-on-dark">
                Experienced people. Lower overhead.
              </h3>
              <p className="mt-3 text-[14px] md:text-[15px] font-normal leading-[1.64] text-theme-on-dark/74">
                Our team keeps operating costs lean. We pass that advantage on
                to our clients, not just our margins.
              </p>
            </div>
          </article>
        </Reveal>

        {/* CARD 02 — DIRECT BY DEFAULT (Obsidian Card, Extra Z-Lift) */}
        <Reveal delay={0.08} className="flex">
          <article
            style={
              elevateCards
                ? {
                    transform: "translateZ(46px) translateY(-8px)",
                    boxShadow: "0 32px 60px -14px rgba(20, 18, 15, 0.52)",
                  }
                : undefined
            }
            className={`${styles.editorialCard} group w-full rounded-[6px] bg-theme-dark text-theme-on-dark border border-theme-on-dark/10 hover:border-champagne/35 p-7 sm:p-8 flex flex-col justify-between min-h-[450px] lg:min-h-[500px] overflow-hidden transition-transform duration-300 hover:-translate-y-1.5`}
          >
            {/* Top Copy */}
            <div>
              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
                02 — Direct by Default
              </span>

              <h3 className="mt-5 font-[family-name:var(--font-manrope)] text-[24px] lg:text-[26px] font-bold tracking-[-0.025em] leading-[1.16] text-theme-on-dark">
                Work with the people doing the work.
              </h3>
              <p className="mt-3 text-[14px] md:text-[15px] font-normal leading-[1.64] text-theme-on-dark/74">
                No account-management layers or unnecessary handoffs. You work
                directly with the team responsible for delivering your results.
              </p>
            </div>

            {/* Bottom Sculptural Intersecting Rings Artwork */}
            <div className={`${styles.artLayer} mt-8 pt-4`}>
              <svg
                viewBox="0 0 340 165"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Intersecting rings illustrating direct collaboration between client and execution team"
                className="w-full h-auto"
              >
                {/* Left Ring: Client */}
                <g className={styles.ringLeft}>
                  <circle
                    cx="124"
                    cy="74"
                    r="52"
                    stroke="var(--color-theme-on-dark)"
                    strokeOpacity="0.32"
                    strokeWidth="1.25"
                  />
                  <text
                    x="104"
                    y="77"
                    textAnchor="middle"
                    fill="var(--color-theme-on-dark)"
                    fillOpacity="0.82"
                    fontSize="11"
                    fontFamily="var(--font-heading)"
                    fontWeight="600"
                  >
                    Client
                  </text>
                </g>

                {/* Right Ring: Execution Team */}
                <g className={styles.ringRight}>
                  <circle
                    cx="216"
                    cy="74"
                    r="52"
                    fill="var(--color-champagne)"
                    fillOpacity="0.08"
                    stroke="var(--color-champagne)"
                    strokeOpacity="0.7"
                    strokeWidth="1.25"
                  />
                  <text
                    x="236"
                    y="77"
                    textAnchor="middle"
                    fill="var(--color-theme-on-dark)"
                    fontSize="11"
                    fontFamily="var(--font-heading)"
                    fontWeight="600"
                  >
                    Builders
                  </text>
                </g>

                {/* Shared Direct Core Dot */}
                <circle cx="170" cy="74" r="4" fill="var(--color-champagne)" />

                <text
                  x="170"
                  y="148"
                  textAnchor="middle"
                  fill="var(--color-theme-on-dark)"
                  fillOpacity="0.52"
                  fontSize="9.5"
                  fontFamily="var(--font-sans)"
                  letterSpacing="0.12em"
                >
                  DIRECT ACCESS · ZERO LAYERS
                </text>
              </svg>
            </div>
          </article>
        </Reveal>

        {/* CARD 03 — AUTOMATION WITH PURPOSE (Obsidian Card) */}
        <Reveal delay={0.14} className="flex">
          <article
            style={
              elevateCards
                ? {
                    transform: "translateZ(30px)",
                    boxShadow: "0 24px 48px -12px rgba(20, 18, 15, 0.45)",
                  }
                : undefined
            }
            className={`${styles.editorialCard} group w-full rounded-[6px] bg-theme-dark text-theme-on-dark border border-theme-on-dark/10 hover:border-champagne/35 p-7 sm:p-8 flex flex-col justify-between min-h-[450px] lg:min-h-[500px] overflow-hidden transition-transform duration-300 hover:-translate-y-1.5`}
          >
            <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em]">
              <span className="text-champagne">03 — Automation with Purpose</span>
            </div>

            {/* Kinetic Architectural Layers: Quiet Strategic Horizon above Automated Current */}
            <div className={`${styles.artLayer} my-6`}>
              <svg
                viewBox="0 0 340 190"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Illustration showing automation absorbing repetitive currents below while freeing calm space for strategic thinking above"
                className="w-full h-auto"
              >
                {/* Upper Calm Strategic Space */}
                <g className={styles.horizonFloat}>
                  <path
                    d="M 58 66 Q 170 22 282 66"
                    stroke="var(--color-champagne)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="170" cy="44" r="5" fill="var(--color-champagne)" />
                  <circle
                    cx="170"
                    cy="44"
                    r="14"
                    stroke="var(--color-champagne)"
                    strokeOpacity="0.55"
                  />
                  <text
                    x="170"
                    y="18"
                    textAnchor="middle"
                    fill="var(--color-theme-on-dark)"
                    fillOpacity="0.72"
                    fontSize="9.5"
                    fontFamily="var(--font-sans)"
                    letterSpacing="0.12em"
                  >
                    STRATEGIC THINKING
                  </text>
                </g>

                {/* Dividing Horizon Hairline */}
                <line
                  x1="24"
                  y1="96"
                  x2="316"
                  y2="96"
                  stroke="var(--color-theme-on-dark)"
                  strokeOpacity="0.16"
                />

                {/* Lower Automated Busywork Streams */}
                <path
                  d="M 24 122 C 95 112, 145 132, 220 122 C 265 116, 290 124, 316 122"
                  stroke="var(--color-theme-on-dark)"
                  strokeOpacity="0.32"
                  strokeWidth="1.25"
                  className={styles.streamLine}
                />
                <path
                  d="M 24 140 C 100 150, 165 130, 235 140 C 275 146, 298 138, 316 140"
                  stroke="var(--color-champagne)"
                  strokeOpacity="0.85"
                  strokeWidth="1.5"
                  className={styles.streamLineAlt}
                />
                <path
                  d="M 24 158 C 110 148, 175 166, 248 158 C 282 154, 300 160, 316 158"
                  stroke="var(--color-theme-on-dark)"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                  className={styles.streamLine}
                />

                <text
                  x="170"
                  y="182"
                  textAnchor="middle"
                  fill="var(--color-theme-on-dark)"
                  fillOpacity="0.5"
                  fontSize="9.5"
                  fontFamily="var(--font-sans)"
                  letterSpacing="0.12em"
                >
                  AUTOMATED WORKFLOWS
                </text>
              </svg>
            </div>

            {/* Bottom Editorial Copy */}
            <div>
              <h3 className="font-[family-name:var(--font-manrope)] text-[24px] lg:text-[26px] font-bold tracking-[-0.025em] leading-[1.16] text-theme-on-dark">
                More thinking. Less busywork.
              </h3>
              <p className="mt-3 text-[14px] md:text-[15px] font-normal leading-[1.64] text-theme-on-dark/74">
                We automate repetitive tasks and reporting, keeping our time
                focused on strategy, problem-solving and work that moves your
                business forward.
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </div>
  );
}
