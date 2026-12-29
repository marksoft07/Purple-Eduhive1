import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Scale, MessageSquareHeart, FileCheck2, ArrowRight } from "lucide-react";
import { PageHeaderBand } from "@/components/home/PageHeaderBand";

export const metadata: Metadata = {
  title: "Ethical Practice & Scope of Support",
  description:
    "Our transparent commitments on educational scope, neurodiversity-affirming language, clinical referrals, verified testimonials, and fee disclosures.",
  alternates: { canonical: "/ethical-practice" },
};

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: "Educational Scope vs Clinical Mental Healthcare",
    body: "Purple Eduhive International Institute provides teacher training, child development education, awareness sessions, and educational coaching support. We do not diagnose, cure, or medically treat Autism, ADHD, or any clinical mental health or neurodevelopmental condition, and our programmes never substitute for care from licensed clinical psychologists, psychiatrists, paediatricians, or therapists.",
  },
  {
    icon: Scale,
    title: "Respectful, Non-Stigmatising Language",
    body: "Every programme, classroom guide, and family resource emphasises dignity, empathy, and individual learning profiles. We encourage strengths-based educational understanding and constructive collaboration between educators and families.",
  },
  {
    icon: MessageSquareHeart,
    title: "Appropriate Professional Referrals",
    body: "Where persistent developmental, behavioural, or emotional concerns fall beyond educational coaching, our framework encourages respectful communication with parents and timely referral to qualified clinical and healthcare specialists.",
  },
  {
    icon: FileCheck2,
    title: "Honest Representation & Verified Feedback",
    body: "We publish only accurate, confirmed course details and never invent awards, government recognitions, or university affiliations. Testimonials are published only with explicit participant permission; development sample placeholders are clearly labelled until replaced.",
  },
];

export default function EthicalPracticePage() {
  return (
    <>
      <PageHeaderBand
        tone="sage"
        title="Ethical Practice & Scope of Support"
        subtitle="Clear governance, respectful educational standards, and honest communication for learners, educators, and families."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Ethical Practice" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {COMMITMENTS.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="rounded-lg border border-border-soft bg-pale-lavender/45 p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded bg-white text-botanical-green shadow-xs">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-serif text-xl font-bold text-deep-purple">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                  {body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-border-soft bg-edu-band p-7 text-sm leading-relaxed text-plum-ink">
            <h2 className="font-serif text-xl font-bold text-deep-purple">
              Fee &amp; Admissions Verification
            </h2>
            <p className="mt-2 text-muted-ink">
              Course fees, installment availability, batch dates, and delivery
              modes (online or offline in Tiruchirappalli) are editable by the
              institute administration and should always be confirmed directly
              with our admissions desk prior to payment.
            </p>
            <div className="mt-5">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 rounded bg-brand-purple px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-royal-purple"
              >
                Contact Admissions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
