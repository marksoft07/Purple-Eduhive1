import { createSupabaseServerClient } from "@/lib/supabase/server";
import { GalleryManager } from "@/components/admin/GalleryManager";
import type { GalleryItem } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = supabase
    ? await supabase
        .from("gallery_items")
        .select("*")
        .order("sort_order", { ascending: true })
    : { data: [] };

  return <GalleryManager initialItems={(data as GalleryItem[]) || []} />;
}
