import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/data";
import { PageHeaderBand } from "@/components/home/PageHeaderBand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Purple Eduhive International Institute collects, protects, and handles admission enquiry information submitted through this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeaderBand
        title="Privacy Policy"
        subtitle="We respect your privacy and protect the personal information you share when enquiring about our educational programmes."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="prose-like mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-muted-ink sm:px-6 lg:px-8">
          <div className="rounded-lg border border-border-soft bg-pale-lavender/50 p-6">
            <h2 className="font-serif text-xl font-bold text-deep-purple">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an admission or contact enquiry form, we may
              collect your full name, mobile number, optional email address,
              course of interest, preferred learning mode, and your message.
            </p>
          </div>

          <div className="rounded-lg border border-border-soft bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-deep-purple">
              2. How We Use Your Information
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>To respond to your course and admissions enquiry.</li>
              <li>To share batch timings, fee confirmations, and syllabus details you request.</li>
              <li>To maintain internal enquiry follow-up records inside our protected admin dashboard.</li>
            </ul>
            <p className="mt-3">
              We do <strong>not</strong> sell, rent, or trade your personal
              information to third-party advertisers.
            </p>
          </div>

          <div className="rounded-lg border border-border-soft bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-deep-purple">
              3. Data Protection &amp; Access Control
            </h2>
            <p className="mt-2">
              Enquiry records stored in our Supabase PostgreSQL database are
              protected by Row-Level Security (RLS). Public website visitors can
              submit enquiries but cannot view, edit, or delete anyone else’s
              submission. Only authenticated institute administrators can review
              enquiries.
            </p>
          </div>

          <div className="rounded-lg border border-border-soft bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-deep-purple">
              4. External Links (WhatsApp &amp; Google Maps)
            </h2>
            <p className="mt-2">
              Clicking WhatsApp enquiry buttons or interacting with the embedded
              Google Map opens services governed by their respective privacy
              policies.
            </p>
          </div>

          <div className="rounded-lg border border-border-soft bg-edu-band p-6">
            <h2 className="font-serif text-xl font-bold text-deep-purple">
              5. Request Updates or Deletion
            </h2>
            <p className="mt-2">
              To update or request deletion of your submitted enquiry details,
              please contact <strong>{settings.institute_name}</strong> at{" "}
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="font-semibold text-brand-purple hover:underline tabular-nums"
              >
                {settings.phone}
              </a>{" "}
              or via our{" "}
              <Link href="/contact" className="font-semibold text-brand-purple hover:underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
