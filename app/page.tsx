import Link from "next/link";
import { ButtonLink, TextLink } from "@/components/ButtonLink";
import { HeroWave } from "@/components/HeroWave";
import { Icon, IconTile } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { WaveDivider } from "@/components/WaveDivider";
import { HOME, OFFERS, PROMISES, QUOTE_HREF } from "@/lib/content";

export default function Home() {
  const n = HOME.headlineWords.length;
  return (
    <>
      {/* Hero: full viewport on mobile, ~80vh on desktop (spec §6.1). */}
      <section className="relative isolate flex min-h-[calc(100svh-var(--nav-h))] items-center overflow-hidden md:min-h-[80vh]">
        <div className="absolute inset-0 -z-10 opacity-90">
          <HeroWave />
        </div>
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "radial-gradient(ellipse at 30% 40%, var(--bg) 20%, transparent 75%)" }}
          aria-hidden="true"
        />
        <div className="container-site py-16">
          <p className="eyebrow hero-word" style={{ "--i": 0 } as React.CSSProperties}>
            {HOME.eyebrow}
          </p>
          <h1
            className="mt-5 max-w-[14ch] font-display"
            style={{ fontSize: "var(--fs-display)", lineHeight: 1.05 }}
          >
            {HOME.headlineWords.map((w, i) => (
              <span key={i} className="hero-word" style={{ "--i": i + 1 } as React.CSSProperties}>
                {w}
                {" "}
              </span>
            ))}{" "}
            <span className="hero-word" style={{ "--i": n + 1 } as React.CSSProperties}>
              <em className="hero-accent">
                {HOME.headlineAccent}
                <svg className="underline-draw" viewBox="0 0 300 10" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M2 6 C 50 1, 100 9, 150 5 S 250 2, 298 6"
                    pathLength={1}
                    fill="none"
                    stroke="var(--gold)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </em>
            </span>
          </h1>
          <p className="hero-word !block text-muted mt-6 text-lg sm:text-xl" style={{ "--i": n + 3 } as React.CSSProperties}>
            {HOME.sub}
          </p>
          <div className="hero-word !block mt-9" style={{ "--i": n + 5 } as React.CSSProperties}>
            <ButtonLink href={QUOTE_HREF}>{HOME.cta}</ButtonLink>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* Block 1: four promises */}
      <section className="section" aria-labelledby="promises-title">
        <div className="container-site">
          <h2 id="promises-title" className="eyebrow !font-sans">
            {HOME.promisesTitle}
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 min-[480px]:grid-cols-2 md:grid-cols-4">
            {PROMISES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 80} className="card">
                <IconTile name={p.icon} />
                <h3 className="mt-5">{p.title}</h3>
                <p className="text-muted mt-2">{p.line}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Block 2: free offers strip */}
      <section className="pb-16 md:pb-24" aria-labelledby="offers-title">
        <div className="container-site">
          <h2 id="offers-title" className="eyebrow !font-sans">
            {HOME.offersTitle}
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {OFFERS.map((o, i) => (
              <Reveal as="li" key={o.intent} delay={i * 80}>
                <Link
                  href="/free"
                  className="group flex min-h-16 items-center gap-3 border border-line px-5 py-4 transition-colors hover:border-accent-text"
                >
                  <span className="text-accent-text card-icon">
                    <Icon name={o.icon} />
                  </span>
                  <span className="font-semibold">{o.title}</span>
                  <span className="text-accent-text ms-auto transition-transform group-hover:translate-x-1" aria-hidden="true">
                    <span className="icon-directional inline-block">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>

          {/* Block 3: secondary actions */}
          <p className="mt-10 flex max-w-none flex-wrap gap-x-8 gap-y-1">
            {HOME.secondary.map((s) => (
              <TextLink key={s.href} href={s.href}>
                {s.label}
              </TextLink>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
