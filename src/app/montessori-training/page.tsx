import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Info } from "lucide-react";
import { getCourseBySlug, getSiteSettings } from "@/lib/data";
import { formatInr } from "@/lib/validation";
import { PageHeaderBand } from "@/components/home/PageHeaderBand";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Montessori Teacher Training in Trichy",
  description:
    "Build your career in Montessori education in Tiruchirappalli (Trichy), Tamil Nadu. Practical teaching skills, child-centred learning, classroom management and material preparation.",
  alternates: { canonical: "/montessori-training" },
};

export default async function MontessoriTrainingPage() {
  const [settings, course] = await Promise.all([
    getSiteSettings(),
    getCourseBySlug("montessori-teacher-training"),
  ]);

  const highlights = [
    {
      title: "Montessori teaching principles",
      detail: "Child-led discovery, observation-based guidance and respect for individual developmental pace.",
    },
    {
      title: "Child-centred learning",
      detail: "Designing inviting environments that nurture curiosity, self-direction and calm focus.",
    },
    {
      title: "Classroom management",
      detail: "Grace, courtesy, predictable routines and gentle transitions for harmonious classrooms.",
    },
    {
      title: "Practical teaching methods",
      detail: "Presenting lessons clearly and adapting activities to support diverse young learners.",
    },
    {
      title: "Early childhood development",
      detail: "Understanding sensitive periods and holistic growth across physical, social and emotional areas.",
    },
    {
      title: "Learning material preparation",
      detail: "Hands-on familiarity with preparing, organising and caring for Montessori learning materials.",
    },
  ];

  return (
    <>
      <PageHeaderBand
        title="Build Your Career in Montessori Education"
        subtitle="Develop the knowledge, confidence and practical skills needed to create meaningful learning experiences for young children."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Montessori Teacher Training" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/3.7] overflow-hidden rounded-3xl border border-border-soft shadow-[var(--shadow-card-hover)]">
                <Image
                  src="/images/montessori-training.jpg"
                  alt="Montessori preparation shelf with wooden learning materials"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 rounded-3xl border border-border-soft bg-warm-cream p-6">
                <h3 className="font-serif text-xl font-semibold text-deep-purple">
                  Cohort &amp; Fee Details
                </h3>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-border-soft pb-2">
                    <dt className="text-muted-ink">Duration</dt>
                    <dd className="font-semibold text-plum-ink">
                      {course?.duration || "Shared on enquiry"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border-soft pb-2">
                    <dt className="text-muted-ink">Fee structure</dt>
                    <dd className="font-semibold text-deep-purple tabular-nums">
                      {course?.fee_inr ? formatInr(course.fee_inr) : "Enquire for current fee"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-ink">Montessori Mentor</dt>
                    <dd className="font-semibold text-plum-ink">
                      {settings.montessori_mentor}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-ink">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-botanical-green" />
                  Duration, batch schedule, fees and completion details are
                  editable through the admin dashboard and confirmed directly by
                  our admissions team.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-semibold text-deep-purple sm:text-4xl">
                Key Focus Areas
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-ink">
                Whether you are beginning your journey as an early childhood
                educator or strengthening classroom confidence, our Montessori
                Teacher Training emphasises practical, compassionate preparation.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border-soft bg-warm-cream/65 p-5"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-mist text-botanical-green">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-plum-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10" id="enquire">
                <h2 className="mb-4 font-serif text-2xl font-semibold text-deep-purple">
                  Enquire About Montessori Training
                </h2>
                <EnquiryForm
                  compact
                  source="montessori-page"
                  defaultCourse="Montessori Teacher Training"
                  courseOptions={[
                    "Montessori Teacher Training",
                    "Certificate Course in Child Psychology",
                    "Advanced Certificate Course in Child Psychology",
                    "Diploma in Child Psychology & Development",
                    "General Admission Enquiry",
                  ]}
                  whatsappNumber={settings.whatsapp_number}
                  whatsappPrefill={settings.whatsapp_prefill}
                />
              </div>

              <div className="mt-6">
                <Link
                  href="/courses/montessori-teacher-training"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-purple hover:underline"
                >
                  View full syllabus &amp; FAQs
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
