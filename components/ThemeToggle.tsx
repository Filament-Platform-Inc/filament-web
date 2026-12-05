"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";

// The inline script in layout.tsx sets data-theme before paint; this reads it.
function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const getServerTheme = (): Theme => "dark";

/** Sun/moon toggle (spec §10). Saves the override to localStorage. */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* private mode: the toggle still works for this visit */
        }
      }}
      aria-label={`Switch to ${next} mode`}
      className="relative inline-flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-fg"
    >
      <Sun className="theme-icon theme-icon-sun absolute" size={20} strokeWidth={1.75} aria-hidden="true" />
      <Moon className="theme-icon theme-icon-moon absolute" size={20} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
