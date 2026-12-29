"use client";

import { useState } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import type { Testimonial } from "@/types/database";

export function TestimonialsManager({
  initialItems,
}: {
  initialItems: Testimonial[];
}) {
  const [items, setItems] = useState<Testimonial[]>(initialItems);
  const [authorName, setAuthorName] = useState("");
  const [authorRole, setAuthorRole] = useState("");
  const [programme, setProgramme] = useState("");
  const [quote, setQuote] = useState("");
  const [isVerified, setIsVerified] = useState(true);
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author_name: authorName.trim(),
          author_role: authorRole.trim(),
          programme: programme.trim() || null,
          quote: quote.trim(),
          is_verified: isVerified,
          is_sample: !isVerified,
          is_published: true,
          sort_order: items.length + 1,
        }),
      });
      if (res.ok) {
        const { data } = await res.json();
        setItems((prev) => [...prev, data]);
        setAuthorName("");
        setAuthorRole("");
        setProgramme("");
        setQuote("");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    const res = await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((item) => item.id !== id));
  }

  const inputCls =
    "mt-1 w-full rounded-xl border border-border-soft bg-white px-3.5 py-2.5 text-sm text-plum-ink focus:border-royal-purple focus:outline-none";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-deep-purple">
          Testimonials Manager
        </h1>
        <p className="mt-1 text-sm text-muted-ink">
          Only publish verified testimonials shared with written permission.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-3xl border border-border-soft bg-white p-6 shadow-[var(--shadow-card)]"
      >
        <h2 className="font-serif text-xl font-semibold text-deep-purple">
          Add Verified Testimonial
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold text-plum-ink">Name *</label>
            <input
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">Role *</label>
            <input
              required
              placeholder="Montessori Educator"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">Programme</label>
            <input
              value={programme}
              onChange={(e) => setProgramme(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-xs font-semibold text-plum-ink">Quote *</label>
          <textarea
            required
            rows={3}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className={inputCls}
          />
        </div>
        <label className="mt-4 flex items-center gap-2 text-xs font-medium text-plum-ink">
          <input
            type="checkbox"
            checked={isVerified}
            onChange={(e) => setIsVerified(e.target.checked)}
          />
          I confirm this testimonial is genuine and approved for publication
        </label>
        <button
          type="submit"
          disabled={saving}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-deep-purple px-6 py-2.5 text-xs font-semibold text-white hover:bg-royal-purple disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          Add Testimonial
        </button>
      </form>

      <div className="space-y-4">
        {items.map((t) => (
          <div
            key={t.id}
            className="flex flex-col gap-3 rounded-3xl border border-border-soft bg-white p-5 shadow-[var(--shadow-card)] sm:flex-row sm:items-start sm:justify-between"
          >
            <div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  t.is_verified && !t.is_sample
                    ? "bg-sage-mist text-botanical-green"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {t.is_verified && !t.is_sample ? "Verified" : "Sample Placeholder"}
              </span>
              <p className="mt-3 font-serif text-lg italic text-plum-ink">
                “{t.quote}”
              </p>
              <p className="mt-2 text-xs font-semibold text-deep-purple">
                {t.author_name} — {t.author_role}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(t.id)}
              className="self-start rounded-lg border border-border-soft p-2 text-red-700 hover:bg-red-50"
              aria-label={`Delete testimonial from ${t.author_name}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
