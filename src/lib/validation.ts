import { z } from "zod";

const INDIAN_PHONE_REGEX = /^[+]?[0-9\s\-()]{10,16}$/;

export const enquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  mobile_number: z
    .string()
    .trim()
    .regex(INDIAN_PHONE_REGEX, "Please enter a valid mobile number (at least 10 digits).")
    .refine(
      (val) => val.replace(/\D/g, "").length >= 10 && val.replace(/\D/g, "").length <= 15,
      "Mobile number must contain between 10 and 15 digits."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  course_interested_in: z
    .string()
    .trim()
    .min(2, "Please select a course or programme.")
    .max(160),
  preferred_learning_mode: z
    .enum(["Online", "Offline (Trichy)", "Hybrid", "Not Sure"])
    .default("Not Sure"),
  message: z.string().trim().max(1500, "Message must be under 1500 characters.").optional().or(z.literal("")),
  source: z.string().trim().max(80).optional().default("website"),
  // Honeypot anti-spam field — must stay empty for legitimate humans
  website_url: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export const courseSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers and hyphens only."),
  code: z.string().trim().max(40).nullable().optional(),
  title: z.string().trim().min(3).max(160),
  category: z.string().trim().min(2).max(60),
  short_description: z.string().trim().min(10).max(500),
  full_description: z.string().trim().min(10).max(5000),
  duration: z.string().trim().max(80).nullable().optional(),
  classes_count: z.number().int().positive().max(500).nullable().optional(),
  fee_inr: z.number().int().nonnegative().max(1000000).nullable().optional(),
  installments_available: z.boolean().default(false),
  fee_note: z.string().trim().max(300).nullable().optional(),
  image_url: z.string().trim().max(500).nullable().optional(),
  learning_objectives: z.array(z.string().trim().min(1)).default([]),
  who_can_join: z.array(z.string().trim().min(1)).default([]),
  curriculum: z
    .array(
      z.object({
        module: z.string().trim().min(1),
        title: z.string().trim().min(1),
        topics: z.array(z.string().trim().min(1)).default([]),
      })
    )
    .default([]),
  faqs: z
    .array(
      z.object({
        question: z.string().trim().min(1),
        answer: z.string().trim().min(1),
      })
    )
    .default([]),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
  sort_order: z.number().int().min(0).max(999).default(0),
});

export const gallerySchema = z.object({
  title: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80),
  caption: z.string().trim().max(400).nullable().optional(),
  image_url: z.string().trim().min(1).max(500),
  is_published: z.boolean().default(true),
  sort_order: z.number().int().min(0).max(999).default(0),
});

export const testimonialSchema = z.object({
  author_name: z.string().trim().min(2).max(100),
  author_role: z.string().trim().min(2).max(140),
  programme: z.string().trim().max(140).nullable().optional(),
  quote: z.string().trim().min(10).max(1000),
  is_verified: z.boolean().default(false),
  is_sample: z.boolean().default(false),
  is_published: z.boolean().default(true),
  sort_order: z.number().int().min(0).max(999).default(0),
});

export const faqSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(2000),
  category: z.string().trim().min(2).max(60).default("General"),
  is_published: z.boolean().default(true),
  sort_order: z.number().int().min(0).max(999).default(0),
});

export const siteSettingsSchema = z.object({
  institute_name: z.string().trim().min(2).max(160),
  tagline: z.string().trim().max(160),
  supporting_tagline: z.string().trim().max(260),
  hero_headline: z.string().trim().min(4).max(180),
  hero_subtext: z.string().trim().min(10).max(600),
  about_headline: z.string().trim().min(4).max(180),
  about_body: z.string().trim().min(10).max(2000),
  final_cta_headline: z.string().trim().min(4).max(180),
  final_cta_subtext: z.string().trim().min(10).max(500),
  address: z.string().trim().min(10).max(400),
  phone: z.string().trim().min(8).max(30),
  whatsapp_number: z.string().trim().regex(/^[0-9]{10,15}$/, "Use digits only with country code, e.g. 919363346212"),
  whatsapp_prefill: z.string().trim().max(500),
  email: z.string().trim().email().optional().or(z.literal("")),
  social_instagram: z.string().trim().url().optional().or(z.literal("")),
  social_facebook: z.string().trim().url().optional().or(z.literal("")),
  social_youtube: z.string().trim().url().optional().or(z.literal("")),
  social_linkedin: z.string().trim().url().optional().or(z.literal("")),
  google_maps_embed_url: z.string().trim().max(1000).optional().or(z.literal("")),
  partner_logo_url: z.string().trim().max(500).optional().or(z.literal("")),
  partner_name: z.string().trim().max(160),
  partner_lead: z.string().trim().max(120),
  montessori_mentor: z.string().trim().max(120),
  office_hours: z.string().trim().max(160).optional().or(z.literal("")),
});

export function formatInr(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return "Enquire for fee";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  prefillMessage: string,
  courseTitle?: string
): string {
  const digits = whatsappNumber.replace(/\D/g, "") || "919363346212";
  const text = courseTitle
    ? `Hello Purple Eduhive Team, I am interested in learning more about "${courseTitle}" and admission details. Please share the information.`
    : prefillMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function isValidSafeUrl(value: string): boolean {
  if (!value) return false;
  if (value.startsWith("/")) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
