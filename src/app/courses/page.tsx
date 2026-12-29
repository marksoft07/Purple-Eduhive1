import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import { getPublishedCourses } from "@/lib/data";
import { PageHeaderBand } from "@/components/home/PageHeaderBand";
import { CourseBrowser } from "@/components/courses/CourseBrowser";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Courses & Programmes",
  description:
    "Browse and filter Certificate, Advanced Certificate and Diploma courses in Child Psychology & Development plus Montessori Teacher Training in Tiruchirappalli, Tamil Nadu.",
  alternates: { canonical: "/courses" },
};

export default async function CoursesPage() {
  const courses = await getPublishedCourses();

  return (
    <>
      <PageHeaderBand
        title="Courses & Programmes"
        subtitle="Structured learning pathways in Montessori education, child psychology and inclusive child support. Search or filter programmes below."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Courses" }]}
      />

      <section className="bg-edu-band py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CourseBrowser courses={courses} />

          <div className="mt-10 flex items-start gap-3 rounded-lg border border-border-soft bg-white p-5 text-xs leading-relaxed text-muted-ink shadow-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal-purple" />
            <p>
              Displayed course fees are editable through the admin dashboard.
              Please confirm the latest approved fee structure, batch schedule,
              and installment terms directly with our admissions desk before
              enrolling.
            </p>
          </div>
        </div>
      </section>

      {/* Dedicated Inclusive Coaching Banner */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-botanical-green/25 bg-sage-mist p-7 sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded bg-white px-3 py-1 text-[11px] font-bold text-botanical-green uppercase tracking-wide">
                <ShieldCheck className="h-3.5 w-3.5" />
                Specialised Support
              </span>
              <h2 className="mt-3 font-serif text-2xl font-bold text-deep-purple sm:text-3xl">
                Autism &amp; ADHD Awareness and Educational Coaching
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-plum-ink/85">
                Respectful, non-stigmatising educational coaching for educators,
                parents and caregivers. Clear boundaries separating educational
                guidance from clinical diagnosis or treatment.
              </p>
            </div>
            <Link
              href="/autism-adhd-coaching"
              className="inline-flex shrink-0 items-center gap-2 rounded bg-botanical-green px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#1E594C]"
            >
              Explore Coaching
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
