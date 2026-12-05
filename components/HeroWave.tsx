"use client";

import { useEffect, useRef } from "react";

const W = 1200;
const H = 400;
const MID = H * 0.55;
const POINTS = 96;
const START = 40;
const END = W - 40;

/**
 * Hero background (spec §8): a gold sine line that slowly undulates
 * (8s loop), bends toward the cursor on desktop and reacts to scroll on
 * touch devices. End dots pulse once on load. Static under reduced motion.
 */
export function HeroWave() {
  const lineRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const dotA = useRef<SVGCircleElement>(null);
  const dotB = useRef<SVGCircleElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    // Bend state: x position (0..W) and strength, eased toward targets.
    let bendX = W / 2;
    let bendY = 0;
    let targetX = W / 2;
    let targetY = 0;
    let scrollShift = 0;

    const build = (t: number) => {
      const phase = (t / 8000) * Math.PI * 2;
      let d = "";
      let y0 = MID;
      let y1 = MID;
      for (let i = 0; i <= POINTS; i++) {
        const x = START + ((END - START) * i) / POINTS;
        const u = i / POINTS;
        // Amplitude breathes slightly so it's not a mechanical sine.
        const amp = 70 + 14 * Math.sin(phase * 0.5 + u * 3);
        // Taper at the ends so the dots sit on the centre line, like the logo.
        const taper = Math.sin(Math.PI * u) ** 0.6;
        const g = Math.exp(-((x - bendX) ** 2) / (2 * 140 ** 2));
        const y = MID + amp * taper * Math.sin(u * Math.PI * 3 + phase + scrollShift) + bendY * g * taper;
        if (i === 0) y0 = y;
        if (i === POINTS) y1 = y;
        d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      lineRef.current?.setAttribute("d", d);
      glowRef.current?.setAttribute("d", d);
      dotA.current?.setAttribute("cy", y0.toFixed(1));
      dotB.current?.setAttribute("cy", y1.toFixed(1));
    };

    if (reduce) {
      build(0);
      return;
    }

    const onPointer = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) {
        targetY = 0;
        return;
      }
      targetX = ((e.clientX - r.left) / r.width) * W;
      const yInView = ((e.clientY - r.top) / r.height) * H;
      targetY = Math.max(-90, Math.min(90, (yInView - MID) * 0.45));
    };
    const onLeave = () => {
      targetY = 0;
    };
    const onScroll = () => {
      scrollShift = window.scrollY / 180;
    };

    if (finePointer) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(svg);

    function tick(t: number) {
      bendX += (targetX - bendX) * 0.08;
      bendY += (targetY - bendY) * 0.06;
      build(t);
      if (visible) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <path ref={glowRef} fill="none" stroke="var(--gold)" strokeOpacity="0.12" strokeWidth="10" strokeLinecap="round" />
      <path ref={lineRef} fill="none" stroke="var(--gold)" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" />
      <circle ref={dotA} className="dot-pulse" cx={START} cy={MID} r="6" fill="var(--gold)" />
      <circle ref={dotB} className="dot-pulse" cx={END} cy={MID} r="6" fill="var(--gold)" />
    </svg>
  );
}
