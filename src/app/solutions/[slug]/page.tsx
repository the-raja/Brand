import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink } from "@/components/Button";
import { FinalCta } from "@/components/FinalCta";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SOLUTIONS, getSolutionBySlug } from "@/data/solutions";
import { getServiceBySlug } from "@/data/services";
import { getSolutionFaqs } from "@/data/faq";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SOLUTIONS.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return { title: "Solution Not Found" };

  return {
    title: `${solution.title} Solutions`,
    description: solution.overview,
    alternates: {
      canonical: `/solutions/${slug}`,
    },
  };
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  const linkedServices = solution.relevantServices
    .map((sSlug) => getServiceBySlug(sSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const faqs = getSolutionFaqs(solution.slug);

  return (
    <>
      <Section theme="navy" spacing="hero">
        <Container>
          <div className="mb-8">
            <Link
              href="/solutions"
              className="text-[13px] font-medium uppercase tracking-[0.12em] text-theme-on-dark/60 hover:text-theme-on-dark transition-colors duration-200"
            >
              ← All Industry Solutions
            </Link>
          </div>

          <SectionHeader
            theme="navy"
            as="h1"
            layout="split"
            displayScale="editorial"
            label={`${solution.number} · INDUSTRY SOLUTION`}
            headline={solution.title}
            description={solution.headline}
          />

          <div className="mt-10">
            <ButtonLink href="/contact" theme="navy" variant="primary">
              Discuss a {solution.title.toLowerCase()} system
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section theme="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 space-y-8">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-theme-ink/55">
                  SECTOR REALITY
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[28px] md:text-[36px] font-bold tracking-[-0.02em] leading-[1.12] text-theme-ink">
                  Built for how {solution.title.toLowerCase()} actually operate.
                </h2>
                <p className="mt-6 text-[clamp(0.95rem,1.15vw,1.15rem)] font-normal leading-[1.7] text-theme-ink/75 max-w-[560px]">
                  {solution.overview}
                </p>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-theme-ink/5">
                <Image
                  src={solution.imageSrc}
                  alt={solution.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-theme-ink/55">
                COMMON BOTTLENECKS
              </p>
              <ul className="mt-6 border-t border-theme-ink/15">
                {solution.bottlenecks.map((item, idx) => (
                  <li
                    key={item}
                    className="border-b border-theme-ink/15 py-6 flex gap-5 font-[family-name:var(--font-manrope)] text-[18px] md:text-[20px] font-semibold tracking-[-0.015em] leading-[1.38] text-theme-ink"
                  >
                    <span className="text-[12px] font-semibold tracking-[0.1em] text-theme-ink/45 pt-1.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section theme="white" topDivider>
        <Container>
          <SectionHeader
            theme="white"
            label="CONNECTED SYSTEM ARCHITECTURE"
            headline="How the pieces fit together."
          />

          <div className="mt-14 border-t border-theme-ink/15">
            {solution.systemArchitecture.map((stage, idx) => (
              <div
                key={stage.stage}
                className="border-b border-theme-ink/15 py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
              >
                <div className="md:col-span-1 text-[13px] text-theme-ink/50">
                  0{idx + 1}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold text-theme-ink">
                    {stage.stage}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-[16px] leading-[1.65] text-theme-ink/75 max-w-[600px]">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section theme="white" topDivider>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-theme-ink/55">
                PRACTICAL IMPACT
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[28px] md:text-[34px] font-bold tracking-[-0.02em] text-theme-ink">
                What this improves day to day
              </h2>
              <ul className="mt-6 border-t border-theme-ink/15">
                {solution.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="border-b border-theme-ink/15 py-5 text-[16px] leading-[1.6] text-theme-ink/80"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-theme-ink/55">
                RELEVANT CAPABILITIES
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[28px] md:text-[34px] font-bold tracking-[-0.02em] text-theme-ink">
                Services typically combined
              </h2>
              <div className="mt-6 border-t border-theme-ink/15">
                {linkedServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="group flex items-center justify-between border-b border-theme-ink/15 py-5 text-[16px] font-medium text-theme-ink hover:text-theme-ink/75 transition-colors duration-200"
                  >
                    <span>
                      {svc.number} — {svc.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section theme="navy">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <SectionHeader
                theme="navy"
                label="COMMON QUESTIONS"
                headline={`${solution.title} FAQs.`}
              />
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </Container>
      </Section>

      <FinalCta
        headline={`Looking to connect growth and operations in ${solution.title.toLowerCase()}?`}
      />
    </>
  );
}
