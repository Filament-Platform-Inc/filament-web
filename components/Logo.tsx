/**
 * Filament mark, traced from public/FilamentLogo.png (spec §2).
 * "line" = gold wave + dots only (preferred in the nav on dark backgrounds).
 * "full" = navy circle with a 1.5px --border ring so it doesn't vanish on dark.
 */

// One full sine period with end dots, in the 528×528 space of the source PNG.
export const WAVE_PATH = "M93 264 C 98 180, 120 128, 156 128 C 196 128, 228 196, 264 264 C 300 332, 332 400, 372 400 C 410 400, 430 340, 435 264";

export function LogoMark({ variant = "line", size = 28 }: { variant?: "line" | "full"; size?: number }) {
  if (variant === "full") {
    return (
      <svg width={size} height={size} viewBox="0 0 528 528" aria-hidden="true" focusable="false">
        <circle cx="264" cy="264" r="238" fill="#0F1F3D" stroke="var(--border)" strokeWidth="14" />
        <path d={WAVE_PATH} fill="none" stroke="#E9C96D" strokeWidth="22" strokeLinecap="round" />
        <circle cx="93" cy="264" r="13" fill="#E9C96D" />
        <circle cx="435" cy="264" r="13" fill="#E9C96D" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size * (318 / 388)} viewBox="70 105 388 318" aria-hidden="true" focusable="false">
      <path d={WAVE_PATH} fill="none" stroke="var(--gold)" strokeWidth="30" strokeLinecap="round" />
      <circle cx="93" cy="264" r="20" fill="var(--gold)" />
      <circle cx="435" cy="264" r="20" fill="var(--gold)" />
    </svg>
  );
}

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      {/* Line-only mark on dark; on cream the gold line is too faint, so use the navy circle. */}
      <span className="logo-dark">
        <LogoMark size={size} />
      </span>
      <span className="logo-light">
        <LogoMark variant="full" size={size + 4} />
      </span>
      <span className="font-display text-[1.375rem] leading-none text-fg">Filament</span>
    </span>
  );
}
