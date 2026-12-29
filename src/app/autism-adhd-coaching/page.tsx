import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Info, ArrowRight } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { PageHeaderBand } from "@/components/home/PageHeaderBand";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Autism & ADHD Coaching in Trichy",
  description:
    "Respectful Autism and ADHD awareness and educational coaching support for educators, parents and caregivers in Tiruchirappalli (Trichy), Tamil Nadu.",
  alternates: { canonical: "/autism-adhd-coaching" },
};

const PILLARS = [
  {
    title: "Understanding individual learning needs",
    detail: "Moving beyond one-size-fits-all expectations to notice strengths, sensory preferences and communication styles.",
  },
  {
    title: "Supporting parents and caregivers",
    detail: "Compassionate, practical guidance to help families build predictable, encouraging home routines.",
  },
  {
    title: "Understanding developmental differences",
    detail: "Respectful, non-stigmatising awareness of Autism and ADHD profiles in childhood.",
  },
  {
    title: "Inclusive learning environments",
    detail: "Classroom strategies that reduce sensory overwhelm and foster belonging for every learner.",
  },
  {
    title: "Practical educational guidance",
    detail: "Everyday visual cues, calm transitions, co-regulation and strengths-focused encouragement.",
  },
  {
    title: "Appropriate professional referrals",
    detail: "Knowing when and how to encourage families to consult qualified paediatric, developmental or clinical specialists.",
  },
];

export default async function AutismAdhdCoachingPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeaderBand
        tone="sage"
        title="Every Child Deserves to Be Understood."
        subtitle="Respectful, neurodiversity-affirming Autism and ADHD awareness and educational coaching for educators, parents and caregivers."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Autism & ADHD Coaching" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10.5] overflow-hidden rounded-3xl border border-botanical-green/25 shadow-[var(--shadow-card)]">
                <Image
                  src="/images/inclusive-coaching.jpg"
                  alt="Calm sensory-friendly inclusive learning corner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl font-semibold text-plum-ink sm:text-4xl">
                Educational Support Grounded in Dignity &amp; Empathy
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-ink">
                Every child experiences the world, processes information and
                expresses themselves uniquely. Purple Eduhive International
                Institute offers awareness programmes and educational coaching
                that empower adults to respond with patience, structure and
                understanding.
              </p>

              <div className="mt-6 rounded-2xl border border-botanical-green/35 bg-sage-mist p-5 text-sm leading-relaxed text-plum-ink">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-botanical-green" />
                  <div>
                    <h3 className="font-semibold text-plum-ink">
                      Clear Distinction: Educational Coaching vs Clinical Care
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-plum-ink/85">
                      Purple Eduhive provides educational awareness, classroom
                      strategies and coaching support only. We do{" "}
                      <strong>not</strong> diagnose, cure, or medically treat
                      Autism or ADHD, and our programmes do not replace
                      assessment or care by licensed clinical mental health or
                      medical professionals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-border-soft bg-warm-cream/65 p-6"
              >
                <ShieldCheck className="h-5 w-5 text-botanical-green" />
                <h3 className="mt-3 font-serif text-2xl font-semibold text-plum-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sage-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl font-semibold text-plum-ink sm:text-4xl">
              Enquire About Awareness &amp; Coaching
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-plum-ink/80 sm:text-base">
              Share whether you are an educator, school representative, parent
              or caregiver so our team can suggest the most relevant educational
              support pathway.
            </p>
            <div className="mt-6">
              <Link
                href="/child-psychology"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-purple hover:underline"
              >
                Explore Child Psychology courses
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              source="autism-adhd-page"
              defaultCourse="Autism & ADHD Awareness and Coaching"
              courseOptions={[
                "Autism & ADHD Awareness and Coaching",
                "Certificate Course in Child Psychology",
                "Advanced Certificate Course in Child Psychology",
                "Diploma in Child Psychology & Development",
                "Montessori Teacher Training",
                "General Admission Enquiry",
              ]}
              whatsappNumber={settings.whatsapp_number}
              whatsappPrefill={settings.whatsapp_prefill}
            />
          </div>
        </div>
      </section>
    </>
  );
}
