import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  BookOpenCheck,
  Sprout,
  HeartHandshake,
  Info,
  MessageCircle,
} from "lucide-react";
import {
  getPublishedCourses,
  getPublishedFaqs,
  getPublishedGallery,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/validation";
import { UnderlineAccent } from "@/components/brand/EduvaltAccents";
import { PartnerLogoLockup } from "@/components/brand/PartnerLogoLockup";
import { CourseCard } from "@/components/courses/CourseCard";
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import { SectionReveal } from "@/components/common/SectionReveal";

export const revalidate = 60;

const ACHIEVEMENT_PILLARS = [
  {
    icon: GraduationCap,
    title: "Educator-Focused",
    subtitle: "Structured training built for real classrooms and teaching growth.",
  },
  {
    icon: BookOpenCheck,
    title: "Practical Learning",
    subtitle: "Hands-on Montessori methods, observation and material preparation.",
  },
  {
    icon: Sprout,
    title: "Child-Centred",
    subtitle: "Respectful philosophy centred on each child’s pace and curiosity.",
  },
  {
    icon: HeartHandshake,
    title: "Inclusive Support",
    subtitle: "Guidance for teachers, parents and caregivers on diverse needs.",
  },
];

const PEDAGOGICAL_STEPS = [
  {
    step: "01",
    title: "Observe",
    detail:
      "Develop patient, objective classroom and home observation habits before intervening or labelling behaviour.",
  },
  {
    step: "02",
    title: "Understand",
    detail:
      "Connect everyday child responses to emotional, social and developmental stages across early childhood.",
  },
  {
    step: "03",
    title: "Apply",
    detail:
      "Translate theory into prepared Montessori spaces, calm transitions and positive communication routines.",
  },
  {
    step: "04",
    title: "Support & Refer",
    detail:
      "Partner respectfully with parents and recognise when guidance should include qualified clinical professionals.",
  },
];

const PROGRAMME_CATEGORIES = [
  {
    title: "Montessori Teacher Training",
    tag: "Core Training",
    image: "/images/montessori-training.jpg",
    href: "/montessori-training",
  },
  {
    title: "Child Psychology",
    tag: "3 Courses",
    image: "/images/course-advanced-psych.jpg",
    href: "/child-psychology",
  },
  {
    title: "Autism & ADHD Coaching",
    tag: "Inclusive Support",
    image: "/images/inclusive-coaching.jpg",
    href: "/autism-adhd-coaching",
  },
  {
    title: "Parent & Educator Guidance",
    tag: "Collaborative",
    image: "/images/gallery-collaboration.jpg",
    href: "/about",
  },
];

export default async function HomePage() {
  const [settings, courses, galleryItems, testimonials, faqs] =
    await Promise.all([
      getSiteSettings(),
      getPublishedCourses(),
      getPublishedGallery(),
      getPublishedTestimonials(),
      getPublishedFaqs(),
    ]);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_prefill
  );

  const featuredGallery = galleryItems.slice(0, 3);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* 1. EDUVALT HOME THREE HERO (Feathered Right Classroom Photo + Left Stack) */}
      <section className="relative overflow-hidden bg-edu-hero">
        {/* Right-bleed classroom visual fading seamlessly leftward */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] lg:block">
          <Image
            src="/images/hero-montessori.jpg"
            alt="Sunlit Montessori classroom at Purple Eduhive International Institute"
            fill
            priority
            sizes="56vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#FAF9F7] via-[#FAF9F7]/60 to-transparent"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="animate-soft-rise max-w-xl">
            <p className="text-sm font-semibold text-botanical-green">
              Tiruchirappalli, Tamil Nadu · {settings.tagline}
            </p>

            <h1 className="mt-8 font-serif text-4xl font-bold leading-[1.16] text-deep-purple sm:text-5xl lg:text-[54px]">
              <span className="relative inline-block">
                <span className="hero-ball-track" aria-hidden="true">
                  <span className="block hero-ball-sphere" />
                  <span className="block hero-ball-shadow" />
                </span>
                Empowering
              </span>{" "}
              <span className="relative inline-block text-brand-purple">
                Educators.
                <UnderlineAccent className="absolute -bottom-1 left-0 h-3 w-full text-crest-gold" />
              </span>{" "}
              Nurturing Young Minds.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted-ink">
              {settings.hero_subtext}
            </p>

            {/* Eduvalt Yellow Circle-Check Feature Lines */}
            <ul className="mt-6 space-y-2.5 text-sm font-semibold text-deep-purple">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 fill-crest-gold text-white" />
                Montessori Teacher Training &amp; Child Psychology Programmes
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 fill-crest-gold text-white" />
                Inclusive Autism &amp; ADHD Awareness and Educational Coaching
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded bg-brand-purple px-7 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-royal-purple"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 rounded border border-brand-purple bg-white px-7 py-3.5 text-xs font-bold tracking-wider text-brand-purple uppercase transition-colors hover:bg-soft-lavender"
              >
                Enquire Now
              </Link>
            </div>
          </div>

          {/* Mobile Hero Photo */}
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-lg border border-border-soft bg-pale-lavender shadow-[var(--shadow-card)] lg:hidden">
            <Image
              src="/images/hero-montessori.jpg"
              alt="Sunlit Montessori classroom"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Global Standards Readiness Bar */}
        <div className="relative border-t border-border-soft bg-white/95 backdrop-blur-xs">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 text-xs font-semibold text-deep-purple sm:px-6 lg:grid-cols-4 lg:px-8">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-brand-purple" />
              Tiruchirappalli Campus
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-botanical-green" />
              Online &amp; Offline Enquiries
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-crest-gold" />
              Mind Harbour Partnership
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-royal-purple" />
              Ethical Educational Practice
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDUVALT 2-COLUMN VIBRANT PROMO BANNERS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Left Purple Promo Card */}
            <div className="bg-edu-promo-left flex flex-col justify-between overflow-hidden rounded-lg p-7 text-white shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:p-9">
              <div className="max-w-xs">
                <p className="text-xs font-semibold tracking-wider text-crest-gold uppercase">
                  Montessori Mentor: {settings.montessori_mentor}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold leading-snug sm:text-[26px]">
                  Build Your Career in Montessori Education
                </h2>
                <Link
                  href="/montessori-training"
                  className="mt-6 inline-flex items-center gap-2 rounded bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-deep-purple uppercase transition-colors hover:bg-crest-gold hover:text-deep-purple"
                >
                  Explore Montessori
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="relative mt-6 h-40 w-full shrink-0 overflow-hidden rounded-lg border-2 border-white/25 sm:mt-0 sm:h-44 sm:w-40">
                <Image
                  src="/images/montessori-training.jpg"
                  alt="Montessori preparation materials"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Mint/Teal Promo Card */}
            <div className="bg-edu-promo-right flex flex-col justify-between overflow-hidden rounded-lg p-7 text-white shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:p-9">
              <div className="max-w-xs">
                <p className="text-xs font-semibold tracking-wider text-[#FFF3C4] uppercase">
                  Mind Harbour × Purple Eduhive
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold leading-snug sm:text-[26px]">
                  Understand the Child. Support the Learner.
                </h2>
                <Link
                  href="/child-psychology"
                  className="mt-6 inline-flex items-center gap-2 rounded bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-botanical-green uppercase transition-colors hover:bg-crest-gold hover:text-deep-purple"
                >
                  Explore Psychology
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="relative mt-6 h-40 w-full shrink-0 overflow-hidden rounded-lg border-2 border-white/25 sm:mt-0 sm:h-44 sm:w-40">
                <Image
                  src="/images/course-diploma-psych.jpg"
                  alt="Child psychology reference books and materials"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR COURSES (Eduvalt Header Row + Bordered Card Grid) */}
      <section className="bg-white pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex rounded bg-soft-lavender px-3 py-1 text-xs font-semibold text-royal-purple">
                  Professional Training Programmes
                </span>
                <h2 className="mt-3 font-serif text-3xl font-bold text-deep-purple sm:text-[38px]">
                  Our{" "}
                  <span className="relative inline-block text-royal-purple">
                    Courses
                    <UnderlineAccent className="absolute -bottom-1 left-0 h-2.5 w-full text-crest-gold" />
                  </span>{" "}
                  &amp; Programmes
                </h2>
              </div>
              <Link
                href="/courses"
                className="inline-flex self-start items-center gap-2 rounded border border-royal-purple px-5 py-2.5 text-xs font-bold tracking-wider text-royal-purple uppercase transition-colors hover:bg-royal-purple hover:text-white sm:self-auto"
              >
                View All Courses
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {courses.slice(0, 4).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 4. EDUVALT 4-CARD ACHIEVEMENT / PILLARS STRIP (Soft Lavender Surface) */}
      <section className="bg-edu-band py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center">
              <span className="inline-flex rounded bg-soft-lavender px-3.5 py-1 text-xs font-semibold text-royal-purple">
                Why Choose Purple Eduhive
              </span>
              <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-bold text-deep-purple sm:text-[38px]">
                Build Practical{" "}
                <span className="relative inline-block text-royal-purple">
                  Skills
                  <UnderlineAccent className="absolute -bottom-1 left-0 h-2.5 w-full text-crest-gold" />
                </span>{" "}
                For Meaningful Education
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ACHIEVEMENT_PILLARS.map(({ icon: Icon, title, subtitle }) => (
                <div
                  key={title}
                  className="rounded-lg bg-white p-7 text-center shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-soft-lavender text-brand-purple">
                    <Icon className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-bold text-deep-purple">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    {subtitle}
                  </p>
                </div>
              ))}
            </div>

            {/* Sequential International Pedagogical Framework (01 -> 04) */}
            <div className="mt-14 rounded-xl border border-border-soft bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
              <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.12em] text-royal-purple uppercase">
                    How Our Training Works
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-deep-purple">
                    A Four-Stage Pedagogical Framework
                  </h3>
                </div>
                <Link
                  href="/ethical-practice"
                  className="text-xs font-bold tracking-wider text-royal-purple uppercase hover:text-deep-purple"
                >
                  Read Ethical Practice →
                </Link>
              </div>
              <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PEDAGOGICAL_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="relative border-t-2 border-soft-lavender pt-4"
                  >
                    <span className="font-serif text-3xl font-bold text-crest-gold tabular-nums">
                      {item.step}
                    </span>
                    <h4 className="mt-2 font-serif text-lg font-bold text-deep-purple">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 5. BROWSE BY PROGRAMME AREA (Eduvalt 4 Portrait 4:5 Cards) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex rounded bg-soft-lavender px-3 py-1 text-xs font-semibold text-royal-purple">
                  Learning Pathways
                </span>
                <h2 className="mt-3 font-serif text-3xl font-bold text-deep-purple sm:text-[38px]">
                  Browse By{" "}
                  <span className="relative inline-block text-royal-purple">
                    Categories
                    <UnderlineAccent className="absolute -bottom-1 left-0 h-2.5 w-full text-crest-gold" />
                  </span>
                </h2>
              </div>
              <Link
                href="/courses"
                className="inline-flex self-start items-center gap-2 rounded border border-royal-purple px-5 py-2.5 text-xs font-bold tracking-wider text-royal-purple uppercase transition-colors hover:bg-royal-purple hover:text-white sm:self-auto"
              >
                All Programmes
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROGRAMME_CATEGORIES.map((cat) => (
                <Link
                  key={cat.title}
                  href={cat.href}
                  className="group relative aspect-[4/4.8] overflow-hidden rounded-lg shadow-[var(--shadow-card)]"
                >
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1F27]/65 via-transparent to-transparent" />
                  {/* Eduvalt stacked tag + white label */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="inline-block rounded-t bg-brand-purple px-3 py-1 text-[11px] font-bold text-white">
                      {cat.tag}
                    </span>
                    <div className="rounded-b rounded-tr bg-white px-4 py-2.5 shadow-sm">
                      <h3 className="font-serif text-base font-bold text-deep-purple">
                        {cat.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 6. FULL-WIDTH CALM SLATE-TEAL BANNER (Autism & ADHD Respectful Coaching) */}
      <section className="relative overflow-hidden bg-[#1D3B35] py-20 text-center text-white">
        <Image
          src="/images/inclusive-coaching.jpg"
          alt="Calm sensory-friendly inclusive learning environment"
          fill
          sizes="100vw"
          className="object-cover opacity-18"
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.16em] text-crest-gold uppercase">
            Inclusive Educational Support
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
            Every Child Deserves to Be Understood.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            Respectful, non-stigmatising Autism and ADHD awareness and coaching
            designed to support educators, parents and caregivers in building
            inclusive learning environments.
          </p>
          <p className="mx-auto mt-4 inline-flex items-start gap-2 rounded border border-white/20 bg-white/10 px-4 py-2.5 text-left text-xs leading-relaxed text-white/90 backdrop-blur-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-crest-gold" />
            Educational coaching is distinct from clinical mental healthcare. We
            do not diagnose, cure or medically treat Autism or ADHD, and support
            appropriate professional clinical referrals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/autism-adhd-coaching"
              className="inline-flex items-center gap-2 rounded bg-white px-7 py-3.5 text-xs font-bold tracking-wider text-[#1D3B35] uppercase transition-colors hover:bg-crest-gold hover:text-[#1F242D]"
            >
              Learn About Coaching
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS CAROUSEL + COLLABORATION PARTNERS */}
      <section className="bg-edu-band py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center">
              <span className="inline-flex rounded bg-soft-lavender px-3.5 py-1 text-xs font-semibold text-royal-purple">
                Our Testimonials
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-deep-purple sm:text-[38px]">
                What Our{" "}
                <span className="relative inline-block text-royal-purple">
                  Learners
                  <UnderlineAccent className="absolute -bottom-1 left-0 h-2.5 w-full text-crest-gold" />
                </span>{" "}
                Share
              </h2>
            </div>

            <div className="mt-10">
              <TestimonialCarousel items={testimonials} />
            </div>

            {/* Collaborative Partnership Lockup */}
            <div className="mt-14 border-t border-border-soft pt-12">
              <p className="mb-6 text-center text-xs font-semibold tracking-wider text-muted-ink uppercase">
                Collaborative Academic Partnership · Lead: {settings.partner_lead}
              </p>
              <div className="flex justify-center">
                <PartnerLogoLockup settings={settings} />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 8. LEARNING ENVIRONMENT GALLERY (Eduvalt Blog-Style Dark Overlay Cards) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex rounded bg-soft-lavender px-3 py-1 text-xs font-semibold text-royal-purple">
                  Our Learning Environment
                </span>
                <h2 className="mt-3 font-serif text-3xl font-bold text-deep-purple sm:text-[38px]">
                  Explore Our{" "}
                  <span className="relative inline-block text-royal-purple">
                    Gallery
                    <UnderlineAccent className="absolute -bottom-1 left-0 h-2.5 w-full text-crest-gold" />
                  </span>
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex self-start items-center gap-2 rounded border border-royal-purple px-5 py-2.5 text-xs font-bold tracking-wider text-royal-purple uppercase transition-colors hover:bg-royal-purple hover:text-white sm:self-auto"
              >
                See Full Gallery
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featuredGallery.map((item) => (
                <Link
                  key={item.id}
                  href="/gallery"
                  className="group relative aspect-[4/4.6] overflow-hidden rounded-lg border border-border-soft bg-white p-2 shadow-[var(--shadow-card)]"
                >
                  <div className="relative h-full w-full overflow-hidden rounded">
                    <Image
                      src={item.image_url}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181E27]/88 via-[#181E27]/20 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <span className="inline-flex rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-brand-purple uppercase tracking-wide">
                        {item.category}
                      </span>
                      <h3 className="mt-2.5 font-serif text-xl font-bold leading-snug">
                        {item.title}
                      </h3>
                      {item.caption ? (
                        <p className="mt-1.5 line-clamp-2 text-xs text-white/80">
                          {item.caption}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 9. FAQs */}
      <section className="bg-edu-band py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center">
              <span className="inline-flex rounded bg-soft-lavender px-3.5 py-1 text-xs font-semibold text-royal-purple">
                Admissions Help
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-deep-purple sm:text-[38px]">
                Frequently Asked{" "}
                <span className="relative inline-block text-royal-purple">
                  Questions
                  <UnderlineAccent className="absolute -bottom-1 left-0 h-2.5 w-full text-crest-gold" />
                </span>
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion items={faqs} />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 10. EDUVALT OVERLAPPING ROYAL-PURPLE CTA BANNER INTO DEEP PURPLE FOOTER */}
      <section className="relative bg-edu-band px-4 pt-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-deep-purple"
        />
        <div className="bg-edu-cta relative mx-auto max-w-6xl rounded-lg p-8 text-white shadow-xl sm:p-11">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <h2 className="max-w-xs font-serif text-2xl font-bold leading-snug sm:text-[30px]">
              Join Us &amp;{" "}
              <span className="relative inline-block">
                Empower
                <UnderlineAccent className="absolute -bottom-1 left-0 h-2.5 w-full text-crest-gold" />
              </span>{" "}
              Young Minds
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-white/85">
              {settings.final_cta_subtext}
            </p>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 rounded bg-white px-6 py-3.5 text-xs font-bold tracking-wider text-botanical-green uppercase transition-colors hover:bg-crest-gold hover:text-[#1F242D]"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-white/40 px-5 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
