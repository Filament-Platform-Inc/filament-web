import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { CONTACT_PAGE, SETTINGS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, email or send us a note. We're in the Greater Toronto Area and we pick up.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const iconProps = { size: 20, strokeWidth: 1.75, className: "text-accent-text mt-0.5 shrink-0", "aria-hidden": true } as const;
  return (
    <>
      <PageHeader title={CONTACT_PAGE.title} intro={CONTACT_PAGE.intro} />
      <section className="container-site pb-16 md:pb-24">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr] md:gap-16">
          {/* useSearchParams (for ?intent=) needs a Suspense boundary in a static route. */}
          <Suspense fallback={<div className="min-h-[520px]" />}>
            <ContactForm />
          </Suspense>

          <aside aria-label="Other ways to reach us" className="flex flex-col gap-6 md:border-s md:border-line md:ps-10">
            <div className="flex gap-3">
              <Phone {...iconProps} />
              <div>
                <h2 className="text-sm font-semibold" style={{ fontFamily: "var(--font-body)" }}>
                  {CONTACT_PAGE.callLabel}
                </h2>
                <a href={SETTINGS.phoneHref} className="font-display text-xl hover:text-accent-text">
                  <bdi dir="ltr">{SETTINGS.phone}</bdi>
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail {...iconProps} />
              <div className="min-w-0">
                <h2 className="text-sm font-semibold" style={{ fontFamily: "var(--font-body)" }}>
                  {CONTACT_PAGE.emailLabel}
                </h2>
                <a href={`mailto:${SETTINGS.email}`} className="font-display break-all text-xl hover:text-accent-text">
                  <bdi dir="ltr">{SETTINGS.email}</bdi>
                </a>
              </div>
            </div>
            <p className="text-muted flex gap-3">
              <Clock {...iconProps} />
              {SETTINGS.hours}
            </p>
            <p className="text-muted flex gap-3">
              <MapPin {...iconProps} />
              {CONTACT_PAGE.serving}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
