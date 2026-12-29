import {
  DEFAULT_COURSES,
  DEFAULT_FAQS,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from "./default-data";
import { createSupabaseServerClient } from "./supabase/server";
import type {
  Course,
  FaqItem,
  GalleryItem,
  SiteSettings,
  Testimonial,
} from "@/types/database";

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return DEFAULT_SITE_SETTINGS;

  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    if (error || !data) return DEFAULT_SITE_SETTINGS;
    return { ...DEFAULT_SITE_SETTINGS, ...data } as SiteSettings;
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getPublishedCourses(options?: {
  category?: string;
  featuredOnly?: boolean;
}): Promise<Course[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return DEFAULT_COURSES.filter((c) => {
      if (options?.category && c.category !== options.category) return false;
      if (options?.featuredOnly && !c.is_featured) return false;
      return c.is_published;
    });
  }

  try {
    let query = supabase
      .from("courses")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (options?.category) {
      query = query.eq("category", options.category);
    }
    if (options?.featuredOnly) {
      query = query.eq("is_featured", true);
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return DEFAULT_COURSES.filter((c) => {
        if (options?.category && c.category !== options.category) return false;
        if (options?.featuredOnly && !c.is_featured) return false;
        return c.is_published;
      });
    }
    return data as Course[];
  } catch {
    return DEFAULT_COURSES;
  }
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return DEFAULT_COURSES.find((c) => c.slug === slug && c.is_published) ?? null;
  }

  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (error || !data) {
      return DEFAULT_COURSES.find((c) => c.slug === slug && c.is_published) ?? null;
    }
    return data as Course;
  } catch {
    return DEFAULT_COURSES.find((c) => c.slug === slug && c.is_published) ?? null;
  }
}

export async function getPublishedGallery(): Promise<GalleryItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return DEFAULT_GALLERY_ITEMS;

  try {
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return DEFAULT_GALLERY_ITEMS;
    return data as GalleryItem[];
  } catch {
    return DEFAULT_GALLERY_ITEMS;
  }
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const hideSamples = process.env.NEXT_PUBLIC_HIDE_SAMPLE_TESTIMONIALS === "true";
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return hideSamples
      ? DEFAULT_TESTIMONIALS.filter((t) => !t.is_sample && t.is_verified)
      : DEFAULT_TESTIMONIALS;
  }

  try {
    let query = supabase
      .from("testimonials")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (hideSamples) {
      query = query.eq("is_sample", false).eq("is_verified", true);
    }

    const { data, error } = await query;
    if (error || !data) {
      return hideSamples ? [] : DEFAULT_TESTIMONIALS;
    }
    return data as Testimonial[];
  } catch {
    return hideSamples ? [] : DEFAULT_TESTIMONIALS;
  }
}

export async function getPublishedFaqs(): Promise<FaqItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return DEFAULT_FAQS;

  try {
    const { data, error } = await supabase
      .from("faqs")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return DEFAULT_FAQS;
    return data as FaqItem[];
  } catch {
    return DEFAULT_FAQS;
  }
}
