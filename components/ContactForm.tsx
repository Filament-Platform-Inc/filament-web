"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CircleAlert } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { CONTACT_PAGE, INTENTS, SETTINGS, type Intent } from "@/lib/content";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const isIntent = (v: string | null): v is Intent => INTENTS.some((i) => i.value === v);

/**
 * Contact form (spec §6.6). There is no backend yet: on a valid submit it
 * shows the success card and opens the visitor's email app with the message
 * pre-filled. Nothing is sent to, stored on, or logged by this site.
 */
export function ContactForm() {
  const params = useSearchParams();
  const initialIntent = params.get("intent");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const reduce = useReducedMotion();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const next: Errors = {};
    if (!get("name")) next.name = "Please tell us your name.";
    if (!get("email")) next.email = "We need an email to reply to.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) next.email = "That email doesn't look quite right.";
    if (!get("message")) next.message = "A sentence or two is plenty.";
    setErrors(next);

    const firstInvalid = (["name", "email", "message"] as Field[]).find((f) => next[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Honeypot filled: almost certainly a bot. Pretend it worked, do nothing.
    if (get("website")) {
      setSent(true);
      return;
    }

    const intentLabel = INTENTS.find((i) => i.value === get("intent"))?.label ?? "Hello";
    const business = get("business");
    const subject = `${intentLabel}: ${get("name")}${business ? ` (${business})` : ""}`;
    const body = [
      get("message"),
      "",
      "—",
      `Name: ${get("name")}`,
      business && `Business: ${business}`,
      `Email: ${get("email")}`,
      get("phone") && `Phone: ${get("phone")}`,
    ]
      .filter((l): l is string => typeof l === "string")
      .join("\n");
    const href = `mailto:${SETTINGS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailtoHref(href);
    setSent(true);
    window.location.href = href;
  }

  const err = (f: Field) =>
    errors[f] ? (
      <p id={`${f}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-error">
        <CircleAlert size={16} strokeWidth={2} aria-hidden="true" />
        {errors[f]}
      </p>
    ) : null;

  return (
    <div className="relative">
      <p className="sr-only" aria-live="polite">
        {sent
          ? CONTACT_PAGE.success
          : Object.keys(errors).length > 0
            ? `Please fix ${Object.keys(errors).length} field${Object.keys(errors).length > 1 ? "s" : ""}.`
            : ""}
      </p>
      <AnimatePresence mode="wait" initial={false}>
        {!sent ? (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="grid gap-5 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="name" className="field-label">
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                className="field"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {err("name")}
            </div>
            <div>
              <label htmlFor="business" className="field-label">
                Business name
              </label>
              <input id="business" name="business" autoComplete="organization" className="field" />
            </div>
            <div>
              <label htmlFor="email" className="field-label">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="field"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {err("email")}
            </div>
            <div>
              <label htmlFor="phone" className="field-label">
                Phone
              </label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="intent" className="field-label">
                What can we help with?
              </label>
              <select
                id="intent"
                name="intent"
                className="field"
                defaultValue={isIntent(initialIntent) ? initialIntent : "quote"}
              >
                {INTENTS.map((i) => (
                  <option key={i.value} value={i.value}>
                    {i.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="field-label">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                className="field"
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {err("message")}
            </div>
            {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
            <div className="absolute -start-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="btn btn-primary">
                {CONTACT_PAGE.submit}
              </button>
              <p className="text-muted text-sm">* Required</p>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="sent"
            role="status"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="panel flex flex-col items-start gap-4 p-8"
          >
            <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
              <rect x="1" y="1" width="46" height="46" fill="none" stroke="var(--success)" strokeWidth="1.5" />
              <motion.path
                d="M14 25 L21 32 L35 17"
                fill="none"
                stroke="var(--success)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              />
            </svg>
            <p className="font-display text-2xl">{CONTACT_PAGE.success}</p>
            {mailtoHref && (
              <p className="text-muted">
                {CONTACT_PAGE.successNote}{" "}
                <a href={mailtoHref} className="text-accent-text underline underline-offset-4">
                  <bdi dir="ltr">{SETTINGS.email}</bdi>
                </a>
                .
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
