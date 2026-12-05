import type { Metadata } from "next";
import { BookingDemo } from "@/components/BookingDemo";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { WaveDivider } from "@/components/WaveDivider";
import { PROJECTS, QUOTE_HREF, WORK_PAGE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work & demo",
  description: "Try a live booking demo and see the kind of tools we build for small businesses.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const projects = PROJECTS.filter((p) => p.published);
  return (
    <>
      <PageHeader title={WORK_PAGE.title} />

      <section id="demo" className="container-site pb-16 md:pb-20" aria-labelledby="demo-title">
        <div className="grid items-start gap-10 md:grid-cols-[1fr_1.3fr]">
          <div className="md:sticky md:top-[calc(var(--nav-h)+32px)]">
            <p className="eyebrow">{WORK_PAGE.demoEyebrow}</p>
            <h2 id="demo-title" className="mt-3">
              {WORK_PAGE.demoTitle}
            </h2>
            <p className="text-muted mt-4">
              Pick a service, pick a time, tap Book. Nothing is saved. Your customers would get a text; you&apos;d get one too.
            </p>
            <div className="mt-8 hidden md:block">
              <ButtonLink href={QUOTE_HREF}>{WORK_PAGE.demoCta}</ButtonLink>
            </div>
          </div>
          <div>
            <BookingDemo />
            <div className="mt-6 md:hidden">
              <ButtonLink href={QUOTE_HREF}>{WORK_PAGE.demoCta}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <>
          <WaveDivider />
          <section className="section" aria-labelledby="projects-title">
            <div className="container-site">
              <h2 id="projects-title">{WORK_PAGE.projectsTitle}</h2>
              <ul className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-3">
                {projects.map((p, i) => (
                  <Reveal as="li" key={p.title} delay={i * 80} className="card">
                    <p className="text-muted flex items-center gap-2 text-sm">
                      {p.type}
                      {p.isSample && <span className="chip !py-0.5 !text-xs">Sample</span>}
                    </p>
                    <h3 className="mt-3">{p.title}</h3>
                    <p className="text-accent-text mt-2 font-semibold">{p.result}</p>
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
                      {p.tags.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}
    </>
  );
}
