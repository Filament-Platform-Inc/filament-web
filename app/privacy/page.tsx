import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SETTINGS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What happens to your information on filamentplatform.com. Short version: very little.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy, in plain words" />
      <section className="container-site pb-16 md:pb-24">
        <div className="flex flex-col gap-5 text-muted">
          <p>
            <strong className="text-fg">The short version:</strong> this site doesn&apos;t store anything about you.
          </p>
          <p>
            When you use the contact form, it opens your own email app with your message ready to send. Nothing is saved
            on our website. Once you send it, we receive a normal email and use it only to reply to you.
          </p>
          <p>
            The booking demo on the Work page is pretend. Whatever you pick stays in your browser and disappears when
            you leave.
          </p>
          <p>
            We remember one thing in your browser: whether you prefer the light or dark theme. That stays on your
            device. We don&apos;t use tracking cookies or ad networks.
          </p>
          <p>
            Questions, or want us to delete an email you sent? Write to{" "}
            <a href={`mailto:${SETTINGS.email}`} className="text-accent-text underline underline-offset-4">
              <bdi dir="ltr">{SETTINGS.email}</bdi>
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
