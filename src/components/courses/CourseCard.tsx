import Image from "next/image";
import Link from "next/link";
import { Clock, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import type { Course } from "@/types/database";
import { formatInr } from "@/lib/validation";

export function CourseCard({ course }: { course: Course }) {
  const imageSrc = course.image_url || "/images/course-child-psych.jpg";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border-soft bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
      {/* Top 16:10 image */}
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-pale-lavender"
      >
        <Image
          src={imageSrc}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {/* Soft Category Pill (Eduvalt Home Three style) */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex rounded bg-soft-lavender px-2.5 py-1 text-[11px] font-semibold text-royal-purple">
            {course.code || "Programme"}
          </span>
          {course.installments_available ? (
            <span className="inline-flex items-center gap-1 rounded bg-sage-mist px-2 py-0.5 text-[11px] font-semibold text-botanical-green">
              <CheckCircle2 className="h-3 w-3" />
              Installments
            </span>
          ) : null}
        </div>

        {/* Title */}
        <h3 className="mt-3 font-serif text-[19px] font-bold leading-snug text-deep-purple">
          <Link
            href={`/courses/${course.slug}`}
            className="transition-colors hover:text-royal-purple"
          >
            {course.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted-ink">
          {course.short_description}
        </p>

        {/* Bottom-pinned Eduvalt Meta Row + Price + Action */}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-muted-ink">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <BookOpen className="h-3.5 w-3.5 text-royal-purple" />
              {course.classes_count ? `${course.classes_count} Classes` : "Enquire"}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-royal-purple" />
              {course.duration || "Contact team"}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-border-soft pt-3.5">
            <span className="font-serif text-xl font-bold text-brand-purple tabular-nums">
              {formatInr(course.fee_inr)}
            </span>
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-royal-purple uppercase tracking-wide hover:text-deep-purple"
            >
              Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
