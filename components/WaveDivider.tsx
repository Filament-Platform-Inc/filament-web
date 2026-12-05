"use client";

import { useEffect, useRef } from "react";

/** Thin gold sine wave that draws in when 30% visible (spec §7 "Section divider"). */
export function WaveDivider({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`container-site ${className}`} aria-hidden="true">
      <svg ref={ref} className="wave-divider block h-6 w-full" viewBox="0 0 1200 24" preserveAspectRatio="none">
        <path
          d="M0 12 C 50 0, 100 0, 150 12 S 250 24, 300 12 S 400 0, 450 12 S 550 24, 600 12 S 700 0, 750 12 S 850 24, 900 12 S 1000 0, 1050 12 S 1150 24, 1200 12"
          pathLength={1}
          fill="none"
          stroke="var(--gold)"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
