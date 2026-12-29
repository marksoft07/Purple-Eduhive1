"use client";

import { useState } from "react";
import { Phone, MessageCircle, Trash2 } from "lucide-react";
import type { Enquiry, EnquiryStatus } from "@/types/database";

const STATUS_OPTIONS: EnquiryStatus[] = ["new", "contacted", "enrolled", "archived"];

export function EnquiriesManager({
  initialEnquiries,
}: {
  initialEnquiries: Enquiry[];
}) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");

  const visible =
    filter === "all"
      ? enquiries
      : enquiries.filter((item) => item.status === filter);

  async function updateStatus(id: string, status: EnquiryStatus) {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const { data } = await res.json();
      setEnquiries((prev) => prev.map((e) => (e.id === id ? data : e)));
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this enquiry record permanently?")) return;
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-deep-purple">
          Admission &amp; Contact Enquiries
        </h1>
        <p className="mt-1 text-sm text-muted-ink">
          Track prospective learners, update follow-up status and reply directly.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["all", ...STATUS_OPTIONS] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-colors ${
              filter === status
                ? "bg-deep-purple text-white"
                : "border border-border-soft bg-white text-plum-ink hover:bg-soft-lavender"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-3xl border border-border-soft bg-white p-8 text-center text-sm text-muted-ink">
          No enquiries matching this filter yet.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((item) => {
            const digits = item.mobile_number.replace(/\D/g, "");
            const waNumber = digits.length === 10 ? `91${digits}` : digits;
            const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
              `Hello ${item.full_name}, thank you for contacting Purple Eduhive International Institute regarding ${item.course_interested_in}.`
            )}`;

            return (
              <article
                key={item.id}
                className="rounded-3xl border border-border-soft bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-plum-ink">
                      {item.full_name}
                    </h2>
                    <p className="mt-0.5 text-xs font-semibold text-deep-purple">
                      {item.course_interested_in} · {item.preferred_learning_mode}
                    </p>
                    <p className="mt-1 text-xs text-muted-ink tabular-nums">
                      {item.mobile_number}
                      {item.email ? ` · ${item.email}` : ""} ·{" "}
                      {new Date(item.created_at).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Status for ${item.full_name}`}
                      value={item.status}
                      onChange={(e) =>
                        updateStatus(item.id, e.target.value as EnquiryStatus)
                      }
                      className="rounded-full border border-border-soft bg-pale-lavender px-3 py-1.5 text-xs font-semibold capitalize text-deep-purple"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <a
                      href={`tel:${digits}`}
                      className="rounded-full border border-border-soft p-2 text-deep-purple hover:bg-soft-lavender"
                      aria-label={`Call ${item.full_name}`}
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-botanical-green p-2 text-white hover:bg-[#51654D]"
                      aria-label={`WhatsApp ${item.full_name}`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="rounded-full border border-border-soft p-2 text-red-700 hover:bg-red-50"
                      aria-label={`Delete enquiry from ${item.full_name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {item.message ? (
                  <p className="mt-4 rounded-2xl bg-warm-cream p-4 text-sm leading-relaxed text-plum-ink/85">
                    {item.message}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
