import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Check,
  Clock,
  BookOpen,
  Users,
  MessageCircle,
  Info,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { getCourseBySlug, getPublishedCourses, getSiteSettings } from "@/lib/data";
import { getSiteUrl } from "@/lib/supabase/config";
import { buildWhatsAppUrl, formatInr } from "@/lib/validation";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CourseCard } from "@/components/courses/CourseCard";
import { PrintBrochureButton } from "@/components/courses/PrintBrochureButton";

export const revalidate = 60;

export async function generateStaticParams() {
  const courses = await getPublishedCourses();
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) {
    return { title: "Course Not Found" };
  }

  return {
    title: course.title,
    description: course.short_description,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      title: `${course.title} | Purple Eduhive International Institute`,
      description: course.short_description,
      images: course.image_url ? [{ url: course.image_url }] : undefined,
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [course, allCourses, settings] = await Promise.all([
    getCourseBySlug(slug),
    getPublishedCourses(),
    getSiteSettings(),
  ]);

  if (!course) {
    notFound();
  }

  const related = allCourses.filter((c) => c.slug !== course.slug).slice(0, 3);
  const siteUrl = getSiteUrl();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_prefill,
    course.title
  );

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.full_description,
    provider: {
      "@type": "EducationalOrganization",
      name: settings.institute_name,
      url: siteUrl,
    },
    ...(course.fee_inr !== null
      ? {
          offers: {
            "@type": "Offer",
            category: "Paid",
            price: course.fee_inr,
            priceCurrency: "INR",
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      {/* Hero Band */}
      <section className="relative overflow-hidden border-b border-border-soft bg-edu-hero py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-purple hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Courses &amp; Programmes
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {course.code ? (
                <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold tracking-wider text-deep-purple shadow-xs">
                  {course.code}
                </span>
              ) : null}
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-deep-purple sm:text-5xl">
                {course.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-plum-ink/85 sm:text-lg">
                {course.short_description}
              </p>

              {/* Snapshot row */}
              <div className="mt-7 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-border-soft bg-white px-4 py-2.5 text-sm shadow-xs">
                  <Clock className="h-4 w-4 text-botanical-green" />
                  <span className="font-semibold text-plum-ink tabular-nums">
                    {course.duration || "Contact team"}
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl border border-border-soft bg-white px-4 py-2.5 text-sm shadow-xs">
                  <BookOpen className="h-4 w-4 text-botanical-green" />
                  <span className="font-semibold text-plum-ink tabular-nums">
                    {course.classes_count
                      ? `${course.classes_count} Classes`
                      : "Batch schedule on enquiry"}
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl border border-deep-purple/20 bg-white px-4 py-2.5 text-sm shadow-xs">
                  <span className="font-serif text-xl font-bold text-deep-purple tabular-nums">
                    {formatInr(course.fee_inr)}
                  </span>
                  {course.installments_available ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-sage-mist px-2 py-0.5 text-[11px] font-semibold text-botanical-green">
                      <CheckCircle2 className="h-3 w-3" />
                      Installments
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#course-enquiry"
                  className="inline-flex items-center justify-center rounded-full bg-deep-purple px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-royal-purple"
                >
                  Enquire About This Course
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded border border-botanical-green/40 bg-white px-6 py-3 text-xs font-bold tracking-wider text-botanical-green uppercase transition-colors hover:bg-sage-mist"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
                <PrintBrochureButton />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-border-soft bg-white shadow-[var(--shadow-card-hover)]">
                <Image
                  src={course.image_url || "/images/course-child-psych.jpg"}
                  alt={course.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Sidebar */}
      <section className="bg-warm-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-12 lg:col-span-7">
            {/* Course Introduction */}
            <div>
              <h2 className="font-serif text-3xl font-semibold text-deep-purple">
                Course Introduction
              </h2>
              <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-plum-ink/85">
                {course.full_description}
              </p>
              {course.fee_note ? (
                <p className="mt-4 flex items-start gap-2 rounded-2xl border border-border-soft bg-white p-4 text-xs leading-relaxed text-muted-ink">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal-purple" />
                  {course.fee_note}
                </p>
              ) : null}
            </div>

            {/* Learning Objectives */}
            {course.learning_objectives.length > 0 ? (
              <div>
                <h2 className="font-serif text-3xl font-semibold text-deep-purple">
                  Learning Objectives
                </h2>
                <ul className="mt-5 grid gap-3">
                  {course.learning_objectives.map((obj) => (
                    <li
                      key={obj}
                      className="flex items-start gap-3 rounded-2xl border border-border-soft bg-white p-4 text-sm text-plum-ink"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-mist text-botanical-green">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Who Can Join */}
            {course.who_can_join.length > 0 ? (
              <div>
                <h2 className="font-serif text-3xl font-semibold text-deep-purple">
                  Who Can Join?
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {course.who_can_join.map((person) => (
                    <div
                      key={person}
                      className="flex items-start gap-2.5 rounded-2xl border border-border-soft bg-white p-4 text-sm font-medium text-plum-ink"
                    >
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-royal-purple" />
                      {person}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Curriculum */}
            {course.curriculum.length > 0 ? (
              <div>
                <h2 className="font-serif text-3xl font-semibold text-deep-purple">
                  Course Curriculum
                </h2>
                <div className="mt-5 space-y-4">
                  {course.curriculum.map((mod) => (
                    <div
                      key={`${mod.module}-${mod.title}`}
                      className="rounded-3xl border border-border-soft bg-white p-6 shadow-xs"
                    >
                      <p className="text-xs font-semibold text-botanical-green">
                        {mod.module}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-plum-ink">
                        {mod.title}
                      </h3>
                      {mod.topics.length > 0 ? (
                        <ul className="mt-3 space-y-1.5">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-center gap-2 text-sm text-muted-ink"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-royal-purple/60" />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* FAQs */}
            {course.faqs.length > 0 ? (
              <div>
                <h2 className="mb-5 font-serif text-3xl font-semibold text-deep-purple">
                  Course FAQs
                </h2>
                <FaqAccordion items={course.faqs} />
              </div>
            ) : null}
          </div>

          {/* Sticky Enquiry Form */}
          <aside className="lg:col-span-5" id="course-enquiry">
            <div className="lg:sticky lg:top-24">
              <div className="mb-4 rounded-3xl border border-border-soft bg-white p-6 shadow-xs">
                <h2 className="font-serif text-2xl font-semibold text-deep-purple">
                  Fee &amp; Class Information
                </h2>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between border-b border-border-soft pb-2">
                    <dt className="text-muted-ink">Duration</dt>
                    <dd className="font-semibold text-plum-ink tabular-nums">
                      {course.duration || "Shared on enquiry"}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-border-soft pb-2">
                    <dt className="text-muted-ink">Number of classes</dt>
                    <dd className="font-semibold text-plum-ink tabular-nums">
                      {course.classes_count || "Shared on enquiry"}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-border-soft pb-2">
                    <dt className="text-muted-ink">Course fee</dt>
                    <dd className="font-serif text-xl font-bold text-deep-purple tabular-nums">
                      {formatInr(course.fee_inr)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-ink">Installments</dt>
                    <dd className="font-semibold text-botanical-green">
                      {course.installments_available ? "Available" : "Confirm with team"}
                    </dd>
                  </div>
                </dl>
              </div>

              <h3 className="mb-3 font-serif text-2xl font-semibold text-deep-purple">
                Admission Enquiry
              </h3>
              <EnquiryForm
                compact
                source={`course:${course.slug}`}
                defaultCourse={course.title}
                courseOptions={[
                  ...allCourses.map((c) => c.title),
                  "Autism & ADHD Awareness and Coaching",
                  "General Admission Enquiry",
                ]}
                whatsappNumber={settings.whatsapp_number}
                whatsappPrefill={settings.whatsapp_prefill}
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Related Courses */}
      {related.length > 0 ? (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-semibold text-deep-purple sm:text-4xl">
              Explore Other Programmes
            </h2>
            <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
