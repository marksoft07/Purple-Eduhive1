import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle, Mail, Clock } from "lucide-react";
import { getPublishedCourses, getSiteSettings } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/validation";
import { PageHeaderBand } from "@/components/home/PageHeaderBand";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact Us & Admissions Enquiry",
  description:
    "Contact Purple Eduhive International Institute at Sundaram Arcade, Cantonment, Tiruchirappalli 620001. Call or WhatsApp +91 93633 46212 for admissions.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const [settings, courses, resolvedParams] = await Promise.all([
    getSiteSettings(),
    getPublishedCourses(),
    searchParams,
  ]);

  const courseOptions = [
    ...courses.map((c) => c.title),
    "Autism & ADHD Awareness and Coaching",
    "General Admission Enquiry",
  ];

  const requestedCourse = resolvedParams?.course || "";
  const defaultCourse =
    courseOptions.find(
      (opt) => opt.toLowerCase() === requestedCourse.toLowerCase()
    ) ||
    requestedCourse ||
    courseOptions[0];

  const finalOptions = courseOptions.includes(defaultCourse)
    ? courseOptions
    : [defaultCourse, ...courseOptions];

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_prefill
  );

  const mapsEmbedSrc =
    settings.google_maps_embed_url ||
    `https://maps.google.com/maps?q=${encodeURIComponent(
      "Sundaram Arcade, Opp. Williams Road, Near Central Bus Stand, Cantonment, Tiruchirappalli, Tamil Nadu 620001"
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <PageHeaderBand
        title="Contact & Admissions Enquiry"
        subtitle="Reach our team in Tiruchirappalli to learn more about Montessori training, child psychology courses, batch schedules and inclusive coaching."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-warm-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Info Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-border-soft bg-white p-7 shadow-[var(--shadow-card)]">
                <h2 className="font-serif text-2xl font-semibold text-deep-purple">
                  Purple Eduhive International Institute
                </h2>

                <ul className="mt-5 space-y-4 text-sm text-plum-ink">
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-deep-purple">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span className="leading-relaxed">{settings.address}</span>
                  </li>

                  <li>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3.5 transition-colors hover:text-deep-purple"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-deep-purple">
                        <Phone className="h-4 w-4" />
                      </span>
                      <span className="font-semibold tabular-nums">
                        {settings.phone}
                      </span>
                    </a>
                  </li>

                  {settings.email ? (
                    <li>
                      <a
                        href={`mailto:${settings.email}`}
                        className="flex items-center gap-3.5 transition-colors hover:text-deep-purple"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-deep-purple">
                          <Mail className="h-4 w-4" />
                        </span>
                        <span>{settings.email}</span>
                      </a>
                    </li>
                  ) : null}

                  {settings.office_hours ? (
                    <li className="flex items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-deep-purple">
                        <Clock className="h-4 w-4" />
                      </span>
                      <span>{settings.office_hours}</span>
                    </li>
                  ) : null}
                </ul>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-deep-purple/25 bg-pale-lavender px-4 py-3 text-xs font-semibold text-deep-purple transition-colors hover:bg-soft-lavender"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-botanical-green px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#51654D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden rounded-3xl border border-border-soft bg-white shadow-[var(--shadow-card)]">
                <iframe
                  title="Purple Eduhive International Institute location map"
                  src={mapsEmbedSrc}
                  width="100%"
                  height="280"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
              </div>
            </div>

            {/* Enquiry Form Column */}
            <div id="enquiry-form" className="scroll-mt-24 lg:col-span-7">
              <h2 className="mb-4 font-serif text-3xl font-semibold text-deep-purple">
                Send an Admission Enquiry
              </h2>
              <EnquiryForm
                source="contact-page"
                defaultCourse={defaultCourse}
                courseOptions={finalOptions}
                whatsappNumber={settings.whatsapp_number}
                whatsappPrefill={settings.whatsapp_prefill}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
