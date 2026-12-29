import { createSupabaseServerClient } from "@/lib/supabase/server";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";
import type { Enquiry } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = supabase
    ? await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false })
    : { data: [] };

  return <EnquiriesManager initialEnquiries={(data as Enquiry[]) || []} />;
}
