import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { IconTile } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { WaveDivider } from "@/components/WaveDivider";
import { STORY_PAGE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our story",
  description: "A small GTA team building custom tools for small businesses, one shop at a time.",
  alternates: { canonical: "/story" },
};

export default function StoryPage() {
  return (
    <>
      <PageHeader title={STORY_PAGE.title} />

      <section className="container-site pb-16 md:pb-20">
        <div className="flex flex-col gap-5 text-lg md:text-xl">
          {STORY_PAGE.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className={i === 0 ? "text-fg" : "text-muted"}>{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <WaveDivider />

      <section className="section" aria-labelledby="values-title">
        <div className="container-site">
          <h2 id="values-title">{STORY_PAGE.valuesTitle}</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-3">
            {STORY_PAGE.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="card">
                <IconTile name={v.icon} />
                <h3 className="mt-5">{v.title}</h3>
                <p className="text-muted mt-2">{v.line}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-12">
            <ButtonLink href="/contact">{STORY_PAGE.cta}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
