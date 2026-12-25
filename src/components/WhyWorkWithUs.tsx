import Image from "next/image";
import { Reveal } from "./Reveal";
import styles from "./WhyWorkWithUs.module.css";

interface WhyWorkWithUsProps {
  elevateCards?: boolean;
}

const REASONS = [
  {
    number: "01",
    label: "Leaner by Design",
    heading: "Lower costs, same skills.",
    description:
      "We’re based in India, where overhead is a fraction of New York, London, or Dubai. We pass those savings straight to you.",
    imageSrc: "/assets/editorial/partnerships-studio.webp",
    imageAlt: "Modern collaborative studio table representing a lean global team",
  },
  {
    number: "02",
    label: "Direct by Default",
    heading: "Nobody in the middle.",
    description:
      "You work directly with the people doing the job — not an account manager forwarding emails. Automation handles the coordination.",
    imageSrc: "/assets/industries/agencies.webp",
    imageAlt: "Open creative studio workspace for direct client collaboration",
  },
  {
    number: "03",
    label: "Automation with Purpose",
    heading: "Machines do the busywork.",
    description:
      "We automate reporting and repeat tasks so your budget pays for real strategy and experience, not copy-pasted AI filler.",
    imageSrc: "/assets/work/automation-workspace.webp",
    imageAlt: "Minimalist desk and laptop workstation representing automated workflows",
  },
] as const;

export function WhyWorkWithUs({ elevateCards = false }: WhyWorkWithUsProps) {
  return (
    <div style={{ transformStyle: "preserve-3d" }}>
      {/* Centered Editorial Introduction */}
      <Reveal>
        <div className="mx-auto max-w-[780px] text-center">
          <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.16em] text-theme-ink/55">
            WHY WORK WITH US
          </p>
          <h2 id="why-work-with-us-heading" className="mt-4 font-[family-name:var(--font-manrope)] text-[34px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.85rem,4.4vw,4.35rem)] font-bold tracking-[-0.035em] leading-[1.05] text-theme-ink">
            Good work. Without the unnecessary overhead.
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[clamp(0.95rem,1.15vw,1.12rem)] font-normal leading-[1.68] text-theme-ink/70">
            A smarter operating model, built around people, direct collaboration
            and purposeful automation.
          </p>
        </div>
      </Reveal>

      {/* Hover-Reveal Photo Card Grid (adapted from CodePen d_card design) */}
      <div
        className={`${styles.grid} mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 items-stretch`}
        style={{ transformStyle: "preserve-3d" }}
      >
        {REASONS.map((reason, index) => (
          <Reveal
            key={reason.number}
            delay={index * 0.06}
            className={index === 2 ? "sm:col-span-2 lg:col-span-1 flex" : "flex"}
          >
            <article
              tabIndex={0}
              style={
                elevateCards
                  ? { transform: "translateZ(24px)" }
                  : undefined
              }
              className={`${styles.dCard} focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne`}
            >
              {/* Parallax Photo Layer */}
              <div className={styles.media}>
                <Image
                  src={reason.imageSrc}
                  alt={reason.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Permanent bottom dark scrim for guaranteed rest contrast */}
              <div aria-hidden="true" className={styles.baseScrim} />

              {/* Multi-stop Sliding Dark Gradient Overlay on hover */}
              <div aria-hidden="true" className={styles.scrim} />

              {/* Animated Content Block */}
              <div className={styles.content}>
                <span className={styles.eyebrow}>
                  {reason.number} — {reason.label}
                </span>
                <h3 id={`why-card-${reason.number}`} className={styles.heading}>{reason.heading}</h3>
                <p className={styles.dataContent}>{reason.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
