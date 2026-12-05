"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, QUOTE_HREF } from "@/lib/content";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

function NavWave() {
  return (
    <svg className="nav-wave" viewBox="0 0 60 6" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 3 C 5 0, 10 0, 15 3 S 25 6, 30 3 S 40 0, 45 3 S 55 6, 60 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Sticky top navigation (spec §5.1). */
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  // Close the sheet when the route changes. Adjusting state during render
  // (instead of in an effect) avoids an extra paint with the sheet still open.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Mobile sheet: lock scroll, trap focus, Esc closes, restore focus on close.
  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    const menuBtn = menuBtnRef.current;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(sheet?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const els = focusables();
      if (els.length === 0) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      menuBtn?.focus();
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b border-line backdrop-blur-[12px]"
        style={{ background: "color-mix(in srgb, var(--surface) 85%, transparent)" }}
      >
        <div className="container-site flex h-[var(--nav-h)] items-center justify-between gap-4">
          <Link href="/" className="inline-flex min-h-11 items-center" aria-label="Filament, home">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                    <NavWave />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden lg:block">
              <ThemeToggle />
            </div>
            {/* Reserved slot for client login (spec §12.3), before the quote button. */}
            <ButtonLink href={QUOTE_HREF} size="sm" className="hidden lg:inline-flex">
              Get a free quote
            </ButtonLink>
            <ButtonLink href={QUOTE_HREF} size="sm" className="lg:hidden">
              Free quote
            </ButtonLink>
            <button
              ref={menuBtnRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-fg lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={24} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Sibling of <header>, not a child: backdrop-filter on the header would
          make it the containing block and clip this "fixed" sheet to 64px. */}
      {open && (
        <div
          id="mobile-menu"
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col bg-bg lg:hidden"
        >
          <div className="container-site flex h-[var(--nav-h)] items-center justify-between border-b border-line">
            <Link href="/" className="inline-flex min-h-11 items-center" aria-label="Filament, home">
              <Logo />
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-fg"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X size={24} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Main" className="container-site flex-1 overflow-y-auto py-8">
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/" className="font-display block py-2 text-2xl" aria-current={pathname === "/" ? "page" : undefined}>
                  Home
                </Link>
              </li>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`font-display block py-2 text-2xl ${isActive(item.href) ? "text-accent-text" : ""}`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-site flex items-center justify-between border-t border-line py-4">
            <span className="text-muted text-sm">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      )}
    </>
  );
}
