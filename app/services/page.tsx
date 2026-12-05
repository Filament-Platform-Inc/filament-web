import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { IconTile } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { WaveDivider } from "@/components/WaveDivider";
import { QUOTE_HREF, SERVICES, SERVICES_PAGE, STEPS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Online booking, ordering, quotes, dashboards and reminders, built for GTA small businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title={SERVICES_PAGE.title} intro={SERVICES_PAGE.intro} />

      <section className="container-site pb-16 md:pb-20" aria-label="Services">
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 80} className="card">
              <IconTile name={s.icon} />
              <h2 className="mt-5" style={{ fontSize: "var(--fs-h3)", lineHeight: 1.25 }}>
                {s.title}
              </h2>
              <p className="text-muted mt-2">{s.line}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <WaveDivider />

      <section className="section" aria-labelledby="steps-title">
        <div className="container-site">
          <h2 id="steps-title">{SERVICES_PAGE.stepsTitle}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0">
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 120} className="relative md:pe-8">
                <div className="flex items-center gap-4">
                  <span className="font-display text-accent-text text-4xl leading-none">{String(i + 1).padStart(2, "0")}</span>
                  {i < STEPS.length - 1 && (
                    <span className="hidden h-px flex-1 bg-line md:block" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-4">{step.title}</h3>
                <p className="text-muted mt-1">{step.line}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12">
            <ButtonLink href={QUOTE_HREF}>{SERVICES_PAGE.cta}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
