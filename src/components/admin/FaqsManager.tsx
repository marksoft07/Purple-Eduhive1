"use client";

import { useState } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import type { FaqItem } from "@/types/database";

export function FaqsManager({ initialItems }: { initialItems: FaqItem[] }) {
  const [items, setItems] = useState<FaqItem[]>(initialItems);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("General");
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.trim(),
          answer: answer.trim(),
          category: category.trim(),
          is_published: true,
          sort_order: items.length + 1,
        }),
      });
      if (res.ok) {
        const { data } = await res.json();
        setItems((prev) => [...prev, data]);
        setQuestion("");
        setAnswer("");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this FAQ?")) return;
    const res = await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((item) => item.id !== id));
  }

  const inputCls =
    "mt-1 w-full rounded-xl border border-border-soft bg-white px-3.5 py-2.5 text-sm text-plum-ink focus:border-royal-purple focus:outline-none";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-deep-purple">
          FAQs Manager
        </h1>
        <p className="mt-1 text-sm text-muted-ink">
          Update admissions, schedule, fee and policy answers without editing code.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-3xl border border-border-soft bg-white p-6 shadow-[var(--shadow-card)]"
      >
        <h2 className="font-serif text-xl font-semibold text-deep-purple">
          Add FAQ
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-plum-ink">
              Question *
            </label>
            <input
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Category
            </label>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-xs font-semibold text-plum-ink">
            Answer *
          </label>
          <textarea
            required
            rows={3}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className={inputCls}
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-deep-purple px-6 py-2.5 text-xs font-semibold text-white hover:bg-royal-purple disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          Add FAQ
        </button>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-4 rounded-3xl border border-border-soft bg-white p-5 shadow-xs"
          >
            <div>
              <p className="text-[11px] font-medium text-botanical-green">
                {item.category}
              </p>
              <h3 className="mt-0.5 font-semibold text-plum-ink">
                {item.question}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">
                {item.answer}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(item.id)}
              className="rounded-lg border border-border-soft p-2 text-red-700 hover:bg-red-50"
              aria-label={`Delete FAQ: ${item.question}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
