"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { GalleryItem } from "@/types/database";

export function GalleryGrid({
  items,
  showFilters = true,
  limit,
}: {
  items: GalleryItem[];
  showFilters?: boolean;
  limit?: number;
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All", ...unique];
  }, [items]);

  const displayed = useMemo(() => {
    const filtered =
      selectedCategory === "All"
        ? items
        : items.filter((item) => item.category === selectedCategory);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [items, selectedCategory, limit]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % displayed.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + displayed.length) % displayed.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, displayed.length]);

  const activeItem = activeIndex !== null ? displayed[activeIndex] : null;

  return (
    <div>
      {showFilters && categories.length > 2 ? (
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-deep-purple text-white"
                    : "border border-border-soft bg-white text-plum-ink hover:bg-soft-lavender/70"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative overflow-hidden rounded-3xl border border-border-soft bg-white text-left shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-pale-lavender">
              <Image
                src={item.image_url}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-deep-purple opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </div>
            <div className="p-4">
              <p className="text-[11px] font-medium text-botanical-green">
                {item.category}
              </p>
              <h3 className="mt-0.5 font-serif text-xl font-semibold text-plum-ink">
                {item.title}
              </h3>
              {item.caption ? (
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-ink">
                  {item.caption}
                </p>
              ) : null}
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum-ink/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-deep-purple shadow-md hover:bg-soft-lavender"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-pale-lavender">
              <Image
                src={activeItem.image_url}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-botanical-green">
                  {activeItem.category}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-plum-ink">
                  {activeItem.title}
                </h3>
                {activeItem.caption ? (
                  <p className="mt-1 text-sm text-muted-ink">
                    {activeItem.caption}
                  </p>
                ) : null}
              </div>

              {displayed.length > 1 ? (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + displayed.length) % displayed.length
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-soft text-deep-purple hover:bg-soft-lavender"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % displayed.length)
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-soft text-deep-purple hover:bg-soft-lavender"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
