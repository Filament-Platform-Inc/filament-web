import Link from "next/link";
import { SETTINGS } from "@/lib/content";
import { Logo } from "./Logo";

/** Slim one-row footer (spec §5.2). Wraps to a few lines on phones. */
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-site flex flex-wrap items-center gap-x-6 gap-y-2 py-6 text-[0.9375rem] text-muted">
        <Link href="/" className="inline-flex min-h-11 items-center" aria-label="Filament, home">
          <Logo size={22} />
        </Link>
        <a href={SETTINGS.phoneHref} className="inline-flex min-h-11 items-center hover:text-fg">
          <bdi dir="ltr">{SETTINGS.phone}</bdi>
        </a>
        <a href={`mailto:${SETTINGS.email}`} className="inline-flex min-h-11 items-center hover:text-fg">
          <bdi dir="ltr">{SETTINGS.email}</bdi>
        </a>
        <span>Serving the {SETTINGS.area}</span>
        <span className="flex items-center gap-4 md:ms-auto">
          <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-fg">
            Privacy
          </Link>
          <span>© {new Date().getFullYear()} Filament</span>
        </span>
      </div>
    </footer>
  );
}
