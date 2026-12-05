import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { IconTile } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { FREE_PAGE, OFFERS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Free offers",
  description: "A free mock-up, a free 15-minute consult, or a free workflow audit. No catch.",
  alternates: { canonical: "/free" },
};

export default function FreePage() {
  return (
    <>
      <PageHeader title={FREE_PAGE.title} />
      <section className="container-site pb-16 md:pb-24" aria-label="Free offers">
        <ul className="grid gap-x-6 gap-y-8 md:grid-cols-3">
          {OFFERS.map((o, i) => (
            <Reveal as="li" key={o.intent} delay={i * 80} className="card flex flex-col">
              <IconTile name={o.icon} />
              <h2 className="mt-5" style={{ fontSize: "var(--fs-h3)", lineHeight: 1.25 }}>
                {o.title}
              </h2>
              <p className="text-muted mt-2">{o.line}</p>
              <p className="mt-4 flex items-center gap-2 text-sm">
                <Clock size={16} strokeWidth={1.75} className="text-accent-text" aria-hidden="true" />
                {o.time}
              </p>
              <div className="mt-6 pt-2 md:mt-auto">
                <ButtonLink href={`/contact?intent=${o.intent}`} variant="secondary" size="sm">
                  {o.cta}
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="text-muted mt-12 text-sm">{FREE_PAGE.smallPrint}</p>
      </section>
    </>
  );
}
