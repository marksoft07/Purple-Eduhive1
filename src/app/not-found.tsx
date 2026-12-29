import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-warm-cream px-4 py-20 text-center">
      <div className="max-w-lg rounded-3xl border border-border-soft bg-white p-10 shadow-[var(--shadow-card)]">
        <p className="text-xs font-semibold tracking-wider text-botanical-green">
          404
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-deep-purple">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-ink">
          The page you are looking for may have moved or is no longer available.
          Return home or explore our courses and programmes.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-deep-purple px-6 py-2.5 text-sm font-semibold text-white hover:bg-royal-purple"
          >
            Back to Home
          </Link>
          <Link
            href="/courses"
            className="rounded-full border border-deep-purple/25 px-6 py-2.5 text-sm font-semibold text-deep-purple hover:bg-soft-lavender"
          >
            Explore Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
