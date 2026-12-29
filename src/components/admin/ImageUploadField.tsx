"use client";

import { useState } from "react";
import { UploadCloud, Loader2 } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  folder: string;
  onChange: (url: string) => void;
}

export function ImageUploadField({
  label,
  value,
  folder,
  onChange,
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const payload = await res.json().catch(() => ({}));

      if (!res.ok || !payload.url) {
        setError(payload.error || "Upload failed. Please check Supabase Storage setup.");
        return;
      }

      onChange(payload.url);
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-plum-ink">{label}</label>
      <div className="mt-1.5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/... or https://..."
          className="flex-1 rounded-xl border border-border-soft bg-white px-3.5 py-2.5 text-sm text-plum-ink focus:border-royal-purple focus:outline-none"
        />
        <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-deep-purple/25 bg-pale-lavender px-4 py-2.5 text-xs font-semibold text-deep-purple transition-colors hover:bg-soft-lavender">
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <UploadCloud className="h-4 w-4" />
              Upload Image
            </>
          )}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            disabled={uploading}
            className="sr-only"
          />
        </label>
      </div>
      {error ? <p className="mt-1 text-xs text-red-700">{error}</p> : null}
      {value ? (
        <div className="mt-2.5 inline-flex items-center gap-3 rounded-xl border border-border-soft bg-warm-cream p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview"
            className="h-14 w-20 rounded-lg object-cover"
          />
          <span className="max-w-xs truncate text-[11px] text-muted-ink">
            {value}
          </span>
        </div>
      ) : null}
    </div>
  );
}
