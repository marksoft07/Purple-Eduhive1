import { createSupabaseServerClient } from "@/lib/supabase/server";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";
import type { Testimonial } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = supabase
    ? await supabase
        .from("testimonials")
        .select("*")
        .order("sort_order", { ascending: true })
    : { data: [] };

  return <TestimonialsManager initialItems={(data as Testimonial[]) || []} />;
}
