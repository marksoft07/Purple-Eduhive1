"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, AlertCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/validation";

interface EnquiryFormProps {
  courseOptions: string[];
  defaultCourse?: string;
  source?: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  compact?: boolean;
}

export function EnquiryForm({
  courseOptions,
  defaultCourse = "",
  source = "website",
  whatsappNumber,
  whatsappPrefill,
  compact = false,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState(defaultCourse || courseOptions[0] || "General Admission Enquiry");
  const [mode, setMode] = useState<"Online" | "Offline (Trichy)" | "Hybrid" | "Not Sure">("Not Sure");
  const [message, setMessage] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isUnconfiguredFallback, setIsUnconfiguredFallback] = useState(false);

  const customWhatsApp = buildWhatsAppUrl(
    whatsappNumber,
    `Hello Purple Eduhive Team, my name is ${fullName || "a prospective learner"}. I am interested in "${course}" (${mode}). ${message ? `Message: ${message}` : "Please share admission details."}`
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setIsUnconfiguredFallback(false);

    if (fullName.trim().length < 2) {
      setFieldErrors({ full_name: ["Please enter your full name."] });
      return;
    }
    if (mobileNumber.replace(/\D/g, "").length < 10) {
      setFieldErrors({
        mobile_number: ["Please enter a valid mobile number (at least 10 digits)."],
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          mobile_number: mobileNumber.trim(),
          email: email.trim(),
          course_interested_in: course,
          preferred_learning_mode: mode,
          message: message.trim(),
          source,
          website_url: websiteUrl,
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (payload.code === "SUPABASE_NOT_CONFIGURED") {
          setIsUnconfiguredFallback(true);
        }
        setFieldErrors(payload.fieldErrors || {});
        setError(
          payload.error ||
            "Could not submit your enquiry. Please try again or reach us on WhatsApp."
        );
        return;
      }

      setSubmitted(true);
      setFullName("");
      setMobileNumber("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Network error while submitting. Please try again or use WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-botanical-green/30 bg-sage-mist p-7 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-botanical-green shadow-xs">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-plum-ink">
          Enquiry Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-ink">
          Thank you for writing to Purple Eduhive International Institute. Our
          admissions team will contact you with course and batch details.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildWhatsAppUrl(whatsappNumber, whatsappPrefill, course)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-botanical-green px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#51654D]"
          >
            <MessageCircle className="h-4 w-4" />
            Also message on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full border border-deep-purple/25 bg-white px-5 py-2.5 text-xs font-semibold text-deep-purple hover:bg-soft-lavender/60"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded border border-border-soft bg-white px-4 py-3 text-sm text-plum-ink placeholder:text-muted-ink/60 transition-colors focus:border-royal-purple focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-lg border border-border-soft bg-white shadow-[var(--shadow-card)] ${
        compact ? "p-6" : "p-6 sm:p-8"
      }`}
    >
      {/* Hidden honeypot input for bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Website</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className={`grid gap-4 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
        <div>
          <label
            htmlFor={`full_name_${source}`}
            className="block text-xs font-semibold text-plum-ink"
          >
            Full Name <span className="text-royal-purple">*</span>
          </label>
          <input
            id={`full_name_${source}`}
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass}
          />
          {fieldErrors.full_name?.[0] ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.full_name[0]}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`mobile_${source}`}
            className="block text-xs font-semibold text-plum-ink"
          >
            Mobile Number <span className="text-royal-purple">*</span>
          </label>
          <input
            id={`mobile_${source}`}
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            className={inputClass}
          />
          {fieldErrors.mobile_number?.[0] ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.mobile_number[0]}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`email_${source}`}
            className="block text-xs font-semibold text-plum-ink"
          >
            Email Address
          </label>
          <input
            id={`email_${source}`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
          {fieldErrors.email?.[0] ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.email[0]}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`mode_${source}`}
            className="block text-xs font-semibold text-plum-ink"
          >
            Preferred Learning Mode
          </label>
          <select
            id={`mode_${source}`}
            value={mode}
            onChange={(e) =>
              setMode(
                e.target.value as
                  | "Online"
                  | "Offline (Trichy)"
                  | "Hybrid"
                  | "Not Sure"
              )
            }
            className={inputClass}
          >
            <option value="Not Sure">Not sure yet</option>
            <option value="Offline (Trichy)">Offline (Trichy)</option>
            <option value="Online">Online</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor={`course_${source}`}
          className="block text-xs font-semibold text-plum-ink"
        >
          Course Interested In <span className="text-royal-purple">*</span>
        </label>
        <select
          id={`course_${source}`}
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className={inputClass}
        >
          {courseOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label
          htmlFor={`message_${source}`}
          className="block text-xs font-semibold text-plum-ink"
        >
          Message
        </label>
        <textarea
          id={`message_${source}`}
          rows={compact ? 3 : 4}
          placeholder="Tell us about your learning goals, questions or preferred batch timing."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </div>

      {error ? (
        <div
          role="alert"
          className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <p className="font-medium">{error}</p>
              {isUnconfiguredFallback ? (
                <a
                  href={customWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-botanical-green px-4 py-2 text-xs font-semibold text-white hover:bg-[#51654D]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Send this enquiry on WhatsApp
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-brand-purple px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-royal-purple disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending enquiry...
            </>
          ) : (
            "Submit Admission Enquiry"
          )}
        </button>

        <a
          href={customWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded border border-botanical-green/40 bg-sage-mist px-5 py-3.5 text-xs font-bold tracking-wider text-botanical-green uppercase transition-colors hover:bg-botanical-green hover:text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </form>
  );
}
