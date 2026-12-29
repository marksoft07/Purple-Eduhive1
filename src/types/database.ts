export interface CurriculumModule {
  module: string;
  title: string;
  topics: string[];
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface Course {
  id: string;
  slug: string;
  code: string | null;
  title: string;
  category: string;
  short_description: string;
  full_description: string;
  duration: string | null;
  classes_count: number | null;
  fee_inr: number | null;
  installments_available: boolean;
  fee_note: string | null;
  image_url: string | null;
  learning_objectives: string[];
  who_can_join: string[];
  curriculum: CurriculumModule[];
  faqs: CourseFaq[];
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export type EnquiryStatus = "new" | "contacted" | "enrolled" | "archived";

export interface Enquiry {
  id: string;
  full_name: string;
  mobile_number: string;
  email: string | null;
  course_interested_in: string;
  preferred_learning_mode: string;
  message: string | null;
  source: string;
  status: EnquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string | null;
  image_url: string;
  is_published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  author_role: string;
  programme: string | null;
  quote: string;
  is_verified: boolean;
  is_sample: boolean;
  is_published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  is_published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface SiteSettings {
  id: string;
  institute_name: string;
  tagline: string;
  supporting_tagline: string;
  hero_headline: string;
  hero_subtext: string;
  about_headline: string;
  about_body: string;
  final_cta_headline: string;
  final_cta_subtext: string;
  address: string;
  phone: string;
  whatsapp_number: string;
  whatsapp_prefill: string;
  email: string;
  social_instagram: string;
  social_facebook: string;
  social_youtube: string;
  social_linkedin: string;
  google_maps_embed_url: string;
  partner_logo_url: string;
  partner_name: string;
  partner_lead: string;
  montessori_mentor: string;
  office_hours: string;
  updated_at?: string;
}
