import { createSupabaseServerClient } from "@/lib/supabase/server";
import { FaqsManager } from "@/components/admin/FaqsManager";
import type { FaqItem } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = supabase
    ? await supabase.from("faqs").select("*").order("sort_order", { ascending: true })
    : { data: [] };

  return <FaqsManager initialItems={(data as FaqItem[]) || []} />;
}
