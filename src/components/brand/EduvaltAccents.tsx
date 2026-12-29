"use client";

import { ChevronUp } from "lucide-react";

export function UnderlineAccent({
  className = "w-full h-3 text-crest-gold",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 14"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 10.5C45 3.5 112 2.5 177 8.5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ScrollToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="inline-flex h-10 w-10 items-center justify-center rounded bg-royal-purple text-white shadow-md transition-colors hover:bg-crest-gold hover:text-deep-purple"
    >
      <ChevronUp className="h-5 w-5" />
    </button>
  );
}
