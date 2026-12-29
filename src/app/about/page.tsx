import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Sprout, Compass, HeartHandshake, BookOpenCheck } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { PageHeaderBand } from "@/components/home/PageHeaderBand";
import { PartnerLogoLockup } from "@/components/brand/PartnerLogoLockup";
import { CrestDivider } from "@/components/brand/BotanicalMotifs";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Purple Eduhive International Institute in Tiruchirappalli — Montessori teacher training, child psychology education, early childhood development and inclusive coaching.",
  alternates: { canonical: "/about" },
};

const CORE_AREAS = [
  "Montessori Teacher Training",
  "Child Psychology",
  "Child Development",
  "Autism Awareness and Coaching",
  "ADHD Awareness and Coaching",
  "Early Childhood Education",
  "Teacher Development Programmes",
  "Parent Education and Guidance",
];

const PRINCIPLES = [
  {
    icon: Sprout,
    title: "Practice",
    text: "Grounding every concept in observation, calm classroom routines and thoughtful hands-on preparation.",
  },
  {
    icon: Compass,
    title: "Progress",
    text: "Supporting steady, respectful growth for both educators building confidence and children learning at their own pace.",
  },
  {
    icon: HeartHandshake,
    title: "Power",
    text: "Equipping teachers, parents and caregivers with clear knowledge and compassionate tools that transform everyday learning.",
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeaderBand
        title="About Purple Eduhive International Institute"
        subtitle="An educational training institution in Tiruchirappalli committed to thoughtful educator development, child-centred learning and inclusive understanding."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl font-semibold text-deep-purple sm:text-4xl">
                {settings.about_headline}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-ink">
                {settings.about_body}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-ink">
                Based in Cantonment, Tiruchirappalli, we bring together
                Montessori educational principles, practical teacher development
                and collaborative child psychology education to serve aspiring
                educators, practising teachers, parents and caregivers across
                Tamil Nadu and beyond.
              </p>

              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {CORE_AREAS.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2.5 text-sm font-medium text-plum-ink"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-mist text-botanical-green">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-soft shadow-[var(--shadow-card)]">
                <Image
                  src="/images/gallery-collaboration.jpg"
                  alt="Warm study and consultation lounge at Purple Eduhive"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="bg-warm-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <CrestDivider />
            <h2 className="mt-5 font-serif text-3xl font-semibold text-deep-purple sm:text-4xl">
              {settings.tagline}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted-ink sm:text-base">
              {settings.supporting_tagline}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-3xl border border-border-soft bg-white p-7 shadow-[var(--shadow-card)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-soft-lavender text-deep-purple">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-plum-ink">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-ink">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Collaboration */}
      <section className="bg-soft-lavender/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-semibold text-deep-purple sm:text-4xl">
                Guidance &amp; Collaborative Leadership
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-plum-ink/85 sm:text-base">
                Purple Eduhive International Institute partners with{" "}
                <strong>{settings.partner_name}</strong> for collaborative child
                psychology and developmental education.
              </p>

              <div className="mt-7">
                <PartnerLogoLockup settings={settings} />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-3xl border border-border-soft bg-white p-6 shadow-xs">
                <p className="text-xs font-medium text-botanical-green">
                  Academic Partner &amp; Programme Lead
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-deep-purple">
                  {settings.partner_lead}
                </h3>
                <p className="mt-1 text-sm text-muted-ink">
                  {settings.partner_name}
                </p>
              </div>

              <div className="rounded-3xl border border-border-soft bg-white p-6 shadow-xs">
                <p className="text-xs font-medium text-botanical-green">
                  Montessori Mentor
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-deep-purple">
                  {settings.montessori_mentor}
                </h3>
                <p className="mt-1 text-sm text-muted-ink">
                  Montessori Teacher Training Guidance
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-deep-purple px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-royal-purple"
            >
              <BookOpenCheck className="h-4 w-4" />
              Explore Programmes
            </Link>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-full border border-deep-purple/30 bg-white px-7 py-3.5 text-sm font-semibold text-deep-purple hover:bg-soft-lavender"
            >
              Speak with Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
