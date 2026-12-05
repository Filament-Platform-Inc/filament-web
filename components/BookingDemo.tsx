"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Scissors } from "lucide-react";
import { useId, useMemo, useState } from "react";

/**
 * Fake booking widget for "Maple Street Barbers" (fictional), spec §6.3.
 * Pure front end: nothing is sent or saved anywhere.
 */

const SERVICES = [
  { id: "cut", label: "Haircut", detail: "30 min · $30" },
  { id: "beard", label: "Beard trim", detail: "15 min · $15" },
  { id: "both", label: "Cut + beard", detail: "45 min · $40" },
];

const SLOTS = [
  { id: "1000", label: "10:00 am" },
  { id: "1030", label: "10:30 am", taken: true },
  { id: "1130", label: "11:30 am" },
  { id: "1300", label: "1:00 pm" },
  { id: "1430", label: "2:30 pm", taken: true },
  { id: "1600", label: "4:00 pm" },
];

function Confetti() {
  // Deterministic spread so server and client markup match.
  const dots = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const dist = 70 + ((i * 37) % 50);
        return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist * 0.7, size: 4 + (i % 3) * 2 };
      }),
    [],
  );
  return (
    <div className="pointer-events-none absolute start-1/2 top-10" aria-hidden="true">
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute block rounded-full bg-gold"
          style={{ width: d.size, height: d.size }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
          animate={{ x: d.x, y: d.y, opacity: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        />
      ))}
    </div>
  );
}

function OptionGroup({
  legend,
  name,
  options,
  value,
  onChange,
  columns,
}: {
  legend: string;
  name: string;
  options: { id: string; label: string; detail?: string; taken?: boolean }[];
  value: string | null;
  onChange: (id: string) => void;
  columns: string;
}) {
  const reduce = useReducedMotion();
  return (
    <fieldset>
      <legend className="field-label">{legend}</legend>
      <div className={`grid gap-2 ${columns}`}>
        {options.map((o) => {
          const checked = value === o.id;
          return (
            <motion.label
              key={o.id}
              animate={checked && !reduce ? { scale: [1, 1.06, 0.98, 1] } : { scale: 1 }}
              transition={{ duration: 0.35 }}
              className={`relative flex min-h-12 cursor-pointer flex-col justify-center border px-3 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-text ${
                o.taken
                  ? "cursor-not-allowed border-line text-muted line-through opacity-60"
                  : checked
                    ? "border-accent-text bg-surface-2 text-fg"
                    : "border-line hover:border-muted"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={o.id}
                checked={checked}
                disabled={o.taken}
                onChange={() => onChange(o.id)}
                className="sr-only"
              />
              <span className="font-semibold">{o.label}</span>
              {o.detail && <span className="text-muted text-xs">{o.detail}</span>}
              {o.taken && <span className="sr-only">(taken)</span>}
            </motion.label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function BookingDemo() {
  const [service, setService] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);
  const reduce = useReducedMotion();
  const statusId = useId();

  const s = SERVICES.find((x) => x.id === service);
  const t = SLOTS.find((x) => x.id === slot);
  const ready = Boolean(s && t);

  const reset = () => {
    setBooked(false);
    setService(null);
    setSlot(null);
  };

  return (
    <div className="panel relative overflow-hidden p-5 sm:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-line pb-5">
        <span className="icon-tile" aria-hidden="true">
          <Scissors size={20} strokeWidth={1.75} />
        </span>
        <div>
          <p className="font-display text-lg leading-tight">Maple Street Barbers</p>
          <p className="text-muted text-sm">Book a chair for tomorrow</p>
        </div>
        <span className="chip ms-auto">Demo</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!booked ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={{ duration: 0.2 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (ready) setBooked(true);
            }}
            className="flex flex-col gap-6"
            aria-describedby={statusId}
          >
            <OptionGroup
              legend="1. Pick a service"
              name="demo-service"
              options={SERVICES}
              value={service}
              onChange={setService}
              columns="grid-cols-1 sm:grid-cols-3"
            />
            <OptionGroup
              legend="2. Pick a time"
              name="demo-slot"
              options={SLOTS}
              value={slot}
              onChange={setSlot}
              columns="grid-cols-3"
            />
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn btn-primary" disabled={!ready} aria-disabled={!ready}>
                Book
              </button>
              <p id={statusId} className="text-muted text-sm">
                {ready ? `${s!.label} at ${t!.label}` : "Choose a service and a time."}
              </p>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="done"
            className="relative flex flex-col items-center gap-3 py-6 text-center"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 320, damping: 22 }}
          >
            {!reduce && <Confetti />}
            <span className="inline-flex h-12 w-12 items-center justify-center border border-accent-text text-accent-text">
              <Check size={24} strokeWidth={2} aria-hidden="true" />
            </span>
            <p className="font-display text-2xl">You&apos;re booked.</p>
            <p className="text-muted">
              {s?.label}, tomorrow at {t?.label}.
            </p>
            <p className="max-w-[40ch] text-sm">This is a demo. Imagine this on your site.</p>
            <button type="button" onClick={reset} className="text-link mt-2">
              Try again
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen reader announcement for the confirmation. */}
      <p className="sr-only" aria-live="polite">
        {booked ? `Booked: ${s?.label}, tomorrow at ${t?.label}. This is a demo. Imagine this on your site.` : ""}
      </p>
    </div>
  );
}
