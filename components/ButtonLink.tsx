"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

/**
 * Primary/secondary button rendered as a link. On click a small gold wave
 * ripple runs across it (spec §8 "Primary button").
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm";
  className?: string;
}) {
  const [ripples, setRipples] = useState<number[]>([]);

  return (
    <Link
      href={href}
      className={`btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`}
      onClick={() => setRipples((r) => [...r, Date.now()])}
    >
      {children}
      {ripples.map((id) => (
        <span
          key={id}
          className="btn-ripple"
          aria-hidden="true"
          onAnimationEnd={() => setRipples((r) => r.filter((x) => x !== id))}
        />
      ))}
    </Link>
  );
}

/** Underlined text link with an arrow that nudges on hover (flips in RTL). */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("mailto:") || href.startsWith("tel:");
  const inner = (
    <>
      {children}
      <span className="arrow" aria-hidden="true">
        →
      </span>
    </>
  );
  return external ? (
    <a href={href} className="text-link">
      {inner}
    </a>
  ) : (
    <Link href={href} className="text-link">
      {inner}
    </Link>
  );
}
