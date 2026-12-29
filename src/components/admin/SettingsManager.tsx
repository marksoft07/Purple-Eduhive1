"use client";

import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import type { SiteSettings } from "@/types/database";
import { ImageUploadField } from "./ImageUploadField";

export function SettingsManager({
  initialSettings,
}: {
  initialSettings: SiteSettings;
}) {
  const [form, setForm] = useState<SiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not save settings.");
        return;
      }
      setSaved(true);
    } catch {
      setError("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  }

  const inputCls =
    "mt-1 w-full rounded-xl border border-border-soft bg-white px-3.5 py-2.5 text-sm text-plum-ink focus:border-royal-purple focus:outline-none";

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-deep-purple">
          Site Settings &amp; Homepage Content
        </h1>
        <p className="mt-1 text-sm text-muted-ink">
          Edit homepage headlines, contact details, email, social media links and partner branding.
        </p>
      </div>

      {saved ? (
        <p className="flex items-center gap-2 rounded-2xl border border-botanical-green/30 bg-sage-mist px-4 py-3 text-xs font-medium text-botanical-green">
          <CheckCircle2 className="h-4 w-4" />
          Settings saved and live site cache refreshed.
        </p>
      ) : null}
      {error ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
          {error}
        </p>
      ) : null}

      {/* Homepage Copy */}
      <section className="rounded-3xl border border-border-soft bg-white p-6 shadow-[var(--shadow-card)] space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-deep-purple">
          Homepage Content
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Institute Name
            </label>
            <input
              value={form.institute_name}
              onChange={(e) => update("institute_name", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Brand Tagline
            </label>
            <input
              value={form.tagline}
              onChange={(e) => update("tagline", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-plum-ink">
            Hero Headline
          </label>
          <input
            value={form.hero_headline}
            onChange={(e) => update("hero_headline", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-plum-ink">
            Hero Supporting Text
          </label>
          <textarea
            rows={2}
            value={form.hero_subtext}
            onChange={(e) => update("hero_subtext", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-plum-ink">
            About Section Headline
          </label>
          <input
            value={form.about_headline}
            onChange={(e) => update("about_headline", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-plum-ink">
            About Description
          </label>
          <textarea
            rows={3}
            value={form.about_body}
            onChange={(e) => update("about_body", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-plum-ink">
            Final CTA Headline
          </label>
          <input
            value={form.final_cta_headline}
            onChange={(e) => update("final_cta_headline", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-plum-ink">
            Final CTA Description
          </label>
          <textarea
            rows={2}
            value={form.final_cta_subtext}
            onChange={(e) => update("final_cta_subtext", e.target.value)}
            className={inputCls}
          />
        </div>
      </section>

      {/* Contact & Social */}
      <section className="rounded-3xl border border-border-soft bg-white p-6 shadow-[var(--shadow-card)] space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-deep-purple">
          Contact Details &amp; Social Media Links
        </h2>
        <div>
          <label className="block text-xs font-semibold text-plum-ink">Address</label>
          <textarea
            rows={2}
            value={form.address}
            onChange={(e) => update("address", e.target.value)}
            className={inputCls}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Phone Display Number
            </label>
            <input
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              WhatsApp Number (digits only with country code)
            </label>
            <input
              value={form.whatsapp_number}
              onChange={(e) => update("whatsapp_number", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Official Email (leave blank to hide)
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Office Hours (optional)
            </label>
            <input
              placeholder="Mon–Sat, 9:30 AM – 6:00 PM"
              value={form.office_hours}
              onChange={(e) => update("office_hours", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Instagram URL
            </label>
            <input
              type="url"
              value={form.social_instagram}
              onChange={(e) => update("social_instagram", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Facebook URL
            </label>
            <input
              type="url"
              value={form.social_facebook}
              onChange={(e) => update("social_facebook", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              YouTube URL
            </label>
            <input
              type="url"
              value={form.social_youtube}
              onChange={(e) => update("social_youtube", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={form.social_linkedin}
              onChange={(e) => update("social_linkedin", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-plum-ink">
            WhatsApp Pre-Filled Enquiry Message
          </label>
          <textarea
            rows={2}
            value={form.whatsapp_prefill}
            onChange={(e) => update("whatsapp_prefill", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-plum-ink">
            Custom Google Maps Embed URL (optional)
          </label>
          <input
            value={form.google_maps_embed_url}
            onChange={(e) => update("google_maps_embed_url", e.target.value)}
            className={inputCls}
          />
        </div>
      </section>

      {/* Partner & Mentors */}
      <section className="rounded-3xl border border-border-soft bg-white p-6 shadow-[var(--shadow-card)] space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-deep-purple">
          Collaboration &amp; Partner Branding
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Partner Studio Name
            </label>
            <input
              value={form.partner_name}
              onChange={(e) => update("partner_name", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Programme Lead
            </label>
            <input
              value={form.partner_lead}
              onChange={(e) => update("partner_lead", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-plum-ink">
              Montessori Mentor
            </label>
            <input
              value={form.montessori_mentor}
              onChange={(e) => update("montessori_mentor", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <ImageUploadField
          label="Mind Harbour Partner Logo"
          folder="logos"
          value={form.partner_logo_url}
          onChange={(url) => update("partner_logo_url", url)}
        />
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-deep-purple px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-royal-purple disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Save All Settings
        </button>
      </div>
    </form>
  );
}
