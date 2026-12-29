"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Course } from "@/types/database";
import { CourseCard } from "./CourseCard";

const CATEGORY_TABS = [
  { key: "all", label: "All Programmes" },
  { key: "child-psychology", label: "Child Psychology" },
  { key: "montessori", label: "Montessori Training" },
  { key: "coaching", label: "Inclusive Coaching" },
];

export function CourseBrowser({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      if (activeCat !== "all" && course.category !== activeCat) return false;
      if (!q) return true;
      const haystack = `${course.title} ${course.short_description} ${course.duration || ""} ${course.code || ""}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [courses, query, activeCat]);

  const availableTabs = useMemo(() => {
    const present = new Set(courses.map((c) => c.category));
    return CATEGORY_TABS.filter((tab) => tab.key === "all" || present.has(tab.key));
  }, [courses]);

  return (
    <div>
      {/* Filter & Search Toolbar */}
      <div className="mb-8 flex flex-col gap-4 rounded-lg border border-border-soft bg-white p-4 shadow-[var(--shadow-card)] lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter courses by category"
        >
          {availableTabs.map((tab) => {
            const active = activeCat === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCat(tab.key)}
                className={`rounded px-4 py-2 text-xs font-bold tracking-wide transition-colors ${
                  active
                    ? "bg-brand-purple text-white"
                    : "bg-pale-lavender text-plum-ink hover:bg-soft-lavender hover:text-brand-purple"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-ink"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses or duration..."
            aria-label="Search courses"
            className="w-full rounded border border-border-soft bg-pale-lavender/60 py-2.5 pl-10 pr-9 text-sm text-plum-ink placeholder:text-muted-ink/70 focus:border-royal-purple focus:bg-white focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-ink hover:text-deep-purple"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Results count */}
      <p className="mb-5 text-xs font-medium text-muted-ink tabular-nums">
        Showing <strong className="text-deep-purple">{filtered.length}</strong>{" "}
        {filtered.length === 1 ? "programme" : "programmes"}
        {query ? ` matching “${query.trim()}”` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-border-soft bg-white p-10 text-center">
          <p className="font-serif text-xl font-bold text-deep-purple">
            No matching programmes found
          </p>
          <p className="mt-2 text-sm text-muted-ink">
            Try clearing your search keyword or switching to all programmes.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCat("all");
            }}
            className="mt-5 rounded bg-brand-purple px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-royal-purple"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
