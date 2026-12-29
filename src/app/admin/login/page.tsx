import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  const configured = isSupabaseConfigured();
  return <AdminLoginForm supabaseConfigured={configured} />;
}
