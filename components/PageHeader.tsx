import type { ReactNode } from "react";

/** H1 + optional intro used at the top of every inner page. */
export function PageHeader({ title, intro, eyebrow }: { title: string; intro?: ReactNode; eyebrow?: string }) {
  return (
    <div className="container-site pt-14 pb-10 md:pt-20 md:pb-14">
      {eyebrow && <p className="eyebrow hero-word !block" style={{ "--i": 0 } as React.CSSProperties}>{eyebrow}</p>}
      <h1 className="hero-word !block mt-3" style={{ "--i": 1 } as React.CSSProperties}>
        {title}
      </h1>
      {intro && (
        <p className="hero-word !block text-muted mt-5 text-lg" style={{ "--i": 3 } as React.CSSProperties}>
          {intro}
        </p>
      )}
    </div>
  );
}
