import { redirect } from "next/navigation";
import { getVerifiedAdmin } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata = {
  title: {
    default: "Admin Dashboard",
    template: "%s | Purple Eduhive Admin",
  },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured()) {
    redirect("/admin/login");
  }

  const admin = await getVerifiedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-pale-lavender/55 lg:flex-row">
      <AdminSidebar adminEmail={admin.email} />
      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
