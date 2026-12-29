"use client";

import { useState } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import type { GalleryItem } from "@/types/database";
import { ImageUploadField } from "./ImageUploadField";

export function GalleryManager({ initialItems }: { initialItems: GalleryItem[] }) {
  const [items, setItems] = useState<GalleryItem[]>(initialItems);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Classroom Environment");
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!imageUrl.trim()) {
      setError("Please upload or provide an image URL.");
      return;
    }
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          category: category.trim(),
          caption: caption.trim() || null,
          image_url: imageUrl.trim(),
          is_published: true,
          sort_order: items.length + 1,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not add gallery photo.");
        return;
      }
      setItems((prev) => [...prev, json.data]);
      setTitle("");
      setCaption("");
      setImageUrl("");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this gallery photo?")) return;
    const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  }

  const inputCls =
    "mt-1 w-full rounded-xl border border-border-soft bg-white px-3.5 py-2.5 text-sm text-plum-ink focus:border-royal-purple focus:outline-none";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-deep-purple">
          Gallery Manager
        </h1>
        <p className="mt-1 text-sm text-muted-ink">
          Upload real classroom, workshop and Montessori material photographs.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-3xl border border-border-soft bg-white p-6 shadow-[var(--shadow-card)]"
      >
        <h2 className="font-serif text-xl font-semibold text-deep-purple">
          Add Gallery Photo
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-plum-ink">Title *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">Category *</label>
            <input
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-xs font-semibold text-plum-ink">Caption</label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className={inputCls}
          />
        </div>
        <div className="mt-4">
          <ImageUploadField
            label="Photo Upload *"
            folder="gallery"
            value={imageUrl}
            onChange={setImageUrl}
          />
        </div>
        {error ? <p className="mt-3 text-xs text-red-700">{error}</p> : null}
        <button
          type="submit"
          disabled={saving}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-deep-purple px-6 py-2.5 text-xs font-semibold text-white hover:bg-royal-purple disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          Add Photo
        </button>
      </form>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-3xl border border-border-soft bg-white shadow-[var(--shadow-card)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image_url}
              alt={item.title}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex items-start justify-between gap-2 p-4">
              <div>
                <p className="text-[11px] font-medium text-botanical-green">
                  {item.category}
                </p>
                <p className="font-serif text-lg font-semibold text-plum-ink">
                  {item.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="rounded-lg border border-border-soft p-2 text-red-700 hover:bg-red-50"
                aria-label={`Delete ${item.title}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
