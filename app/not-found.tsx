import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
};

/** 404 (spec §6.7): a flat, broken line that "reconnects" into the wave. */
export default function NotFound() {
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-start justify-center py-16">
      <svg className="mb-10 h-16 w-full max-w-md" viewBox="0 0 400 64" aria-hidden="true">
        <path className="lost-line lost-left" d="M10 32 H 180" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
        <path className="lost-line lost-right" d="M220 32 H 390" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
        <path
          className="lost-wave"
          d="M10 32 C 40 4, 80 4, 110 32 S 180 60, 210 32 S 280 4, 310 32 S 370 60, 390 32"
          pathLength={1}
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="10" cy="32" r="5" fill="var(--gold)" />
        <circle cx="390" cy="32" r="5" fill="var(--gold)" />
      </svg>
      <h1>This page wandered off.</h1>
      <div className="mt-8">
        <ButtonLink href="/">Back home</ButtonLink>
      </div>
    </section>
  );
}
