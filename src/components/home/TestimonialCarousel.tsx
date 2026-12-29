"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star, BadgeCheck } from "lucide-react";
import type { Testimonial } from "@/types/database";

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;
  const active = items[index] ?? items[0];

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div className="space-y-8">
      {/* Main Centered Eduvalt Featured Testimonial Card */}
      <div className="relative mx-auto flex max-w-4xl items-center gap-4 sm:gap-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous review"
          className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-brand-purple transition-colors hover:bg-brand-purple hover:text-white sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex-1 rounded-xl border border-border-soft bg-white px-6 py-10 text-center shadow-[var(--shadow-card)] sm:px-12">
          <Quote className="mx-auto h-9 w-9 text-royal-purple/25" aria-hidden="true" />

          {/* 5-Star Rating Row */}
          {active.is_verified && !active.is_sample ? (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <div className="inline-flex items-center gap-0.5" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-crest-gold text-crest-gold"
                  />
                ))}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-sage-mist px-2.5 py-0.5 text-[11px] font-semibold text-botanical-green">
                <BadgeCheck className="h-3.5 w-3.5" />
                {active.author_role}
              </span>
            </div>
          ) : (
            <div className="mt-4">
              <span className="inline-flex rounded bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                Sample Placeholder (Development Preview)
              </span>
            </div>
          )}

          <blockquote className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-plum-ink/90 sm:text-lg">
            “{active.quote}”
          </blockquote>

          <div className="mt-6 flex flex-col items-center">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-purple to-royal-purple text-sm font-bold text-white shadow-xs"
            >
              {getInitials(active.author_name)}
            </span>
            <p className="mt-3 font-serif text-lg font-bold text-royal-purple">
              {active.author_name}
            </p>
            {active.programme ? (
              <p className="text-xs font-medium text-muted-ink">
                {active.programme}
              </p>
            ) : null}
          </div>

          {/* Mobile prev/next controls */}
          {items.length > 1 ? (
            <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-soft-lavender text-brand-purple"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-soft-lavender text-brand-purple"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}

          {/* Dots */}
          {items.length > 1 ? (
            <div className="mt-5 flex items-center justify-center gap-2">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show review from ${item.author_name}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index
                      ? "w-6 bg-royal-purple"
                      : "w-2 bg-border-soft hover:bg-royal-purple/40"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next review"
          className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-brand-purple transition-colors hover:bg-brand-purple hover:text-white sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Reviewer selector strip — makes ALL 5 reviews visible and clickable at a glance */}
      {items.length > 1 ? (
        <div className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, i) => {
            const isSelected = i === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`rounded-lg border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-royal-purple bg-white shadow-[var(--shadow-card)] ring-1 ring-royal-purple/25"
                    : "border-border-soft bg-white/75 hover:border-royal-purple/50 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star
                      key={s}
                      className="h-3 w-3 fill-crest-gold text-crest-gold"
                    />
                  ))}
                </div>
                <p className="mt-1.5 truncate font-serif text-sm font-bold text-deep-purple">
                  {item.author_name}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-muted-ink">
                  {item.quote}
                </p>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
