"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2, CheckCircle2 } from "lucide-react";
import type { Course } from "@/types/database";
import { formatInr } from "@/lib/validation";
import { ImageUploadField } from "./ImageUploadField";

interface CourseDraft {
  id?: string;
  slug: string;
  code: string;
  title: string;
  category: string;
  short_description: string;
  full_description: string;
  duration: string;
  classes_count: string;
  fee_inr: string;
  installments_available: boolean;
  fee_note: string;
  image_url: string;
  learning_objectives_text: string;
  who_can_join_text: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

const EMPTY_DRAFT: CourseDraft = {
  slug: "",
  code: "",
  title: "",
  category: "child-psychology",
  short_description: "",
  full_description: "",
  duration: "",
  classes_count: "",
  fee_inr: "",
  installments_available: false,
  fee_note: "",
  image_url: "/images/course-child-psych.jpg",
  learning_objectives_text: "",
  who_can_join_text: "",
  is_featured: false,
  is_published: true,
  sort_order: 10,
};

function toDraft(c: Course): CourseDraft {
  return {
    id: c.id,
    slug: c.slug,
    code: c.code || "",
    title: c.title,
    category: c.category,
    short_description: c.short_description,
    full_description: c.full_description,
    duration: c.duration || "",
    classes_count: c.classes_count?.toString() || "",
    fee_inr: c.fee_inr?.toString() || "",
    installments_available: c.installments_available,
    fee_note: c.fee_note || "",
    image_url: c.image_url || "",
    learning_objectives_text: c.learning_objectives.join("\n"),
    who_can_join_text: c.who_can_join.join("\n"),
    is_featured: c.is_featured,
    is_published: c.is_published,
    sort_order: c.sort_order,
  };
}

export function CoursesManager({ initialCourses }: { initialCourses: Course[] }) {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [editing, setEditing] = useState<CourseDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setError(null);
    setMessage(null);
    setSaving(true);

    const existing = editing.id
      ? courses.find((c) => c.id === editing.id)
      : undefined;

    const payload = {
      slug:
        editing.slug.trim() ||
        editing.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      code: editing.code.trim() || null,
      title: editing.title.trim(),
      category: editing.category,
      short_description: editing.short_description.trim(),
      full_description: editing.full_description.trim(),
      duration: editing.duration.trim() || null,
      classes_count: editing.classes_count ? Number(editing.classes_count) : null,
      fee_inr: editing.fee_inr ? Number(editing.fee_inr) : null,
      installments_available: editing.installments_available,
      fee_note: editing.fee_note.trim() || null,
      image_url: editing.image_url.trim() || null,
      learning_objectives: editing.learning_objectives_text
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      who_can_join: editing.who_can_join_text
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      curriculum: existing?.curriculum || [],
      faqs: existing?.faqs || [],
      is_featured: editing.is_featured,
      is_published: editing.is_published,
      sort_order: Number(editing.sort_order) || 0,
    };

    try {
      const url = editing.id
        ? `/api/admin/courses/${editing.id}`
        : "/api/admin/courses";
      const method = editing.id ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not save course.");
        return;
      }

      if (editing.id) {
        setCourses((prev) =>
          prev.map((c) => (c.id === editing.id ? json.data : c))
        );
      } else {
        setCourses((prev) => [...prev, json.data]);
      }

      setEditing(null);
      setMessage("Course saved successfully.");
    } catch {
      setError("Network error saving course.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this course permanently? This cannot be undone.")) return;
    setError(null);
    const res = await fetch(`/api/admin/courses/${id}`, { method: "DELETE" });
    if (res.ok) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
      setMessage("Course deleted.");
    } else {
      setError("Could not delete course.");
    }
  }

  const inputCls =
    "mt-1 w-full rounded-xl border border-border-soft bg-white px-3.5 py-2.5 text-sm text-plum-ink focus:border-royal-purple focus:outline-none";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-deep-purple">
            Courses &amp; Fees
          </h1>
          <p className="mt-1 text-sm text-muted-ink">
            Add, edit or delete courses, adjust INR fees, durations and images.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setEditing({ ...EMPTY_DRAFT });
          }}
          className="inline-flex items-center gap-2 self-start rounded-full bg-deep-purple px-5 py-2.5 text-xs font-semibold text-white hover:bg-royal-purple"
        >
          <Plus className="h-4 w-4" />
          Add Course
        </button>
      </div>

      {message ? (
        <p className="flex items-center gap-2 rounded-2xl border border-botanical-green/30 bg-sage-mist px-4 py-3 text-xs font-medium text-botanical-green">
          <CheckCircle2 className="h-4 w-4" />
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
          {error}
        </p>
      ) : null}

      <div className="overflow-x-auto rounded-3xl border border-border-soft bg-white shadow-[var(--shadow-card)]">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-border-soft bg-pale-lavender/60 text-xs text-deep-purple">
              <th className="px-5 py-3.5 font-semibold">Course</th>
              <th className="px-5 py-3.5 font-semibold">Duration</th>
              <th className="px-5 py-3.5 font-semibold">Classes</th>
              <th className="px-5 py-3.5 font-semibold">Fee</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-soft">
            {courses.map((course) => (
              <tr key={course.id} className="hover:bg-warm-cream/60">
                <td className="px-5 py-4">
                  <p className="font-semibold text-plum-ink">{course.title}</p>
                  <p className="text-xs text-muted-ink">/{course.slug}</p>
                </td>
                <td className="px-5 py-4 text-muted-ink tabular-nums">
                  {course.duration || "—"}
                </td>
                <td className="px-5 py-4 text-muted-ink tabular-nums">
                  {course.classes_count || "—"}
                </td>
                <td className="px-5 py-4 font-semibold text-deep-purple tabular-nums">
                  {formatInr(course.fee_inr)}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      course.is_published
                        ? "bg-sage-mist text-botanical-green"
                        : "bg-warm-cream text-muted-ink"
                    }`}
                  >
                    {course.is_published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditing(toDraft(course))}
                      className="rounded-lg border border-border-soft p-2 text-deep-purple hover:bg-soft-lavender"
                      aria-label={`Edit ${course.title}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(course.id)}
                      className="rounded-lg border border-border-soft p-2 text-red-700 hover:bg-red-50"
                      aria-label={`Delete ${course.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit / Create Modal */}
      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-plum-ink/60 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-border-soft pb-4">
              <h2 className="font-serif text-2xl font-semibold text-deep-purple">
                {editing.id ? "Edit Course" : "Add New Course"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full p-2 text-muted-ink hover:bg-soft-lavender"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  Course Title *
                </label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  URL Slug *
                </label>
                <input
                  required
                  pattern="[a-z0-9-]+"
                  placeholder="certificate-in-child-psychology"
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  Badge Label (e.g. COURSE 01)
                </label>
                <input
                  value={editing.code}
                  onChange={(e) => setEditing({ ...editing, code: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  Category
                </label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className={inputCls}
                >
                  <option value="child-psychology">Child Psychology</option>
                  <option value="montessori">Montessori Training</option>
                  <option value="coaching">Autism &amp; ADHD Coaching</option>
                  <option value="general">General Programme</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  Duration (e.g. 3 Months)
                </label>
                <input
                  value={editing.duration}
                  onChange={(e) => setEditing({ ...editing, duration: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  Number of Classes
                </label>
                <input
                  type="number"
                  min={1}
                  value={editing.classes_count}
                  onChange={(e) =>
                    setEditing({ ...editing, classes_count: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  Course Fee (INR ₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={editing.fee_inr}
                  onChange={(e) => setEditing({ ...editing, fee_inr: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  Sort Order
                </label>
                <input
                  type="number"
                  min={0}
                  value={editing.sort_order}
                  onChange={(e) =>
                    setEditing({ ...editing, sort_order: Number(e.target.value) })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div className="mt-4">
              <ImageUploadField
                label="Course Image"
                folder="courses"
                value={editing.image_url}
                onChange={(url) => setEditing({ ...editing, image_url: url })}
              />
            </div>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-plum-ink">
                Short Description *
              </label>
              <textarea
                required
                rows={2}
                value={editing.short_description}
                onChange={(e) =>
                  setEditing({ ...editing, short_description: e.target.value })
                }
                className={inputCls}
              />
            </div>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-plum-ink">
                Full Description *
              </label>
              <textarea
                required
                rows={4}
                value={editing.full_description}
                onChange={(e) =>
                  setEditing({ ...editing, full_description: e.target.value })
                }
                className={inputCls}
              />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  Learning Objectives (one per line)
                </label>
                <textarea
                  rows={4}
                  value={editing.learning_objectives_text}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      learning_objectives_text: e.target.value,
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-plum-ink">
                  Who Can Join (one per line)
                </label>
                <textarea
                  rows={4}
                  value={editing.who_can_join_text}
                  onChange={(e) =>
                    setEditing({ ...editing, who_can_join_text: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-plum-ink">
                Fee Note
              </label>
              <input
                value={editing.fee_note}
                onChange={(e) => setEditing({ ...editing, fee_note: e.target.value })}
                className={inputCls}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-6 text-sm text-plum-ink">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editing.installments_available}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      installments_available: e.target.checked,
                    })
                  }
                />
                Installments available
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editing.is_featured}
                  onChange={(e) =>
                    setEditing({ ...editing, is_featured: e.target.checked })
                  }
                />
                Show on homepage
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editing.is_published}
                  onChange={(e) =>
                    setEditing({ ...editing, is_published: e.target.checked })
                  }
                />
                Published
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-border-soft pt-5">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full border border-border-soft px-5 py-2.5 text-xs font-semibold text-plum-ink hover:bg-warm-cream"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-deep-purple px-6 py-2.5 text-xs font-semibold text-white hover:bg-royal-purple disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Save Course
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
