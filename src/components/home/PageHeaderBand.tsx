import Link from "next/link";
import { UnderlineAccent } from "@/components/brand/EduvaltAccents";

interface PageHeaderBandProps {
  title: string;
  subtitle: string;
  breadcrumbs?: { label: string; href?: string }[];
  tone?: "lavender" | "sage" | "cream";
}

export function PageHeaderBand({
  title,
  subtitle,
  breadcrumbs,
  tone = "lavender",
}: PageHeaderBandProps) {
  const bgMap = {
    lavender: "bg-edu-hero",
    sage: "bg-gradient-to-r from-[#EEF7F5] via-white to-[#F4F1F8]",
    cream: "bg-edu-band",
  };

  return (
    <section className={`border-b border-border-soft ${bgMap[tone]}`}>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-muted-ink"
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-royal-purple"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-brand-purple">
                    {crumb.label}
                  </span>
                )}
                {i < breadcrumbs.length - 1 ? <span>›</span> : null}
              </span>
            ))}
          </nav>
        ) : null}

        <h1 className="max-w-3xl font-serif text-3xl font-bold leading-tight text-deep-purple sm:text-5xl">
          {title}
        </h1>
        <div className="mt-2 w-28">
          <UnderlineAccent className="h-3 w-full text-crest-gold" />
        </div>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-ink">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
