import { createSupabaseServerClient } from "@/lib/supabase/server";
import { CoursesManager } from "@/components/admin/CoursesManager";
import type { Course } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = supabase
    ? await supabase.from("courses").select("*").order("sort_order", { ascending: true })
    : { data: [] };

  return <CoursesManager initialCourses={(data as Course[]) || []} />;
}
