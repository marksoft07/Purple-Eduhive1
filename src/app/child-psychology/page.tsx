import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { getPublishedCourses, getSiteSettings } from "@/lib/data";
import { formatInr } from "@/lib/validation";
import { PageHeaderBand } from "@/components/home/PageHeaderBand";
import { PartnerLogoLockup } from "@/components/brand/PartnerLogoLockup";
import { CourseCard } from "@/components/courses/CourseCard";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Child Psychology & Development Course in Trichy",
  description:
    "Collaborative Child Psychology & Development programmes by Mind Harbour Mental Health Studio and Purple Eduhive International Institute in Tiruchirappalli.",
  alternates: { canonical: "/child-psychology" },
};

const LEARNING_AREAS = [
  "Understanding child behaviour",
  "Emotional development",
  "Social development",
  "Positive behaviour support",
  "Developmental differences",
  "Parent-teacher communication",
  "Montessori classroom applications",
  "Recognising concerns and appropriate professional referrals",
];

export default async function ChildPsychologyPage() {
  const [settings, courses] = await Promise.all([
    getSiteSettings(),
    getPublishedCourses({ category: "child-psychology" }),
  ]);

  return (
    <>
      <PageHeaderBand
        title="Understand the Child. Support the Learner."
        subtitle="A collaborative child psychology and development programme by Mind Harbour Mental Health Studio and Purple Eduhive International Institute."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Child Psychology & Development" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-semibold text-deep-purple sm:text-4xl">
                Collaborative Academic Partnership
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-ink">
                Developed jointly with{" "}
                <strong className="text-plum-ink">{settings.partner_name}</strong>{" "}
                under Academic Partner &amp; Programme Lead{" "}
                <strong className="text-plum-ink">{settings.partner_lead}</strong>,
                our child psychology courses equip educators, parents and
                caregivers with clear, empathetic, practical insight into child
                development.
              </p>

              <div className="mt-7">
                <PartnerLogoLockup settings={settings} />
              </div>
            </div>

            <div className="rounded-3xl border border-border-soft bg-pale-lavender p-7 lg:col-span-5">
              <h3 className="font-serif text-2xl font-semibold text-deep-purple">
                Key Learning Areas
              </h3>
              <ul className="mt-4 space-y-2.5">
                {LEARNING_AREAS.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-sm font-medium text-plum-ink"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-deep-purple">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pathway Comparison Table */}
      <section className="bg-warm-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-deep-purple sm:text-4xl">
            Choose Your Learning Pathway
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-ink sm:text-base">
            Compare duration, class sessions and fees across our three Child
            Psychology programmes. All fees are editable via the admin dashboard.
          </p>

          <div className="mt-8 overflow-x-auto rounded-3xl border border-border-soft bg-white shadow-[var(--shadow-card)]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-soft bg-pale-lavender/65 text-xs font-semibold text-deep-purple">
                  <th className="px-6 py-4">Course</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Classes</th>
                  <th className="px-6 py-4">Fee</th>
                  <th className="px-6 py-4">Installments</th>
                  <th className="px-6 py-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-soft">
                {courses.map((course) => (
                  <tr key={course.id} className="hover:bg-warm-cream/60">
                    <td className="px-6 py-4 font-semibold text-plum-ink">
                      {course.title}
                    </td>
                    <td className="px-6 py-4 tabular-nums text-muted-ink">
                      {course.duration || "—"}
                    </td>
                    <td className="px-6 py-4 tabular-nums text-muted-ink">
                      {course.classes_count || "—"}
                    </td>
                    <td className="px-6 py-4 font-semibold tabular-nums text-deep-purple">
                      {formatInr(course.fee_inr)}
                    </td>
                    <td className="px-6 py-4 text-muted-ink">
                      {course.installments_available ? "Available" : "Confirm on enquiry"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-deep-purple hover:underline"
                      >
                        View
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
