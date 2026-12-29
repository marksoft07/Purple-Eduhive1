import Link from "next/link";
import { BookOpen, Inbox, Images, MessageSquareQuote, ArrowRight, Settings } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const supabase = await createSupabaseServerClient();

  let counts = { courses: 0, newEnquiries: 0, totalEnquiries: 0, gallery: 0, testimonials: 0 };
  let recentEnquiries: {
    id: string;
    full_name: string;
    course_interested_in: string;
    status: string;
    created_at: string;
  }[] = [];

  if (supabase) {
    const [coursesRes, totalEnqRes, newEnqRes, galleryRes, testRes, recentRes] =
      await Promise.all([
        supabase.from("courses").select("*", { count: "exact", head: true }),
        supabase.from("enquiries").select("*", { count: "exact", head: true }),
        supabase
          .from("enquiries")
          .select("*", { count: "exact", head: true })
          .eq("status", "new"),
        supabase.from("gallery_items").select("*", { count: "exact", head: true }),
        supabase.from("testimonials").select("*", { count: "exact", head: true }),
        supabase
          .from("enquiries")
          .select("id, full_name, course_interested_in, status, created_at")
          .order("created_at", { ascending: false })
          .limit(5),
      ]);

    counts = {
      courses: coursesRes.count || 0,
      totalEnquiries: totalEnqRes.count || 0,
      newEnquiries: newEnqRes.count || 0,
      gallery: galleryRes.count || 0,
      testimonials: testRes.count || 0,
    };
    recentEnquiries = recentRes.data || [];
  }

  const statCards = [
    { label: "New Enquiries", value: counts.newEnquiries, href: "/admin/enquiries", icon: Inbox },
    { label: "Courses & Programmes", value: counts.courses, href: "/admin/courses", icon: BookOpen },
    { label: "Gallery Photos", value: counts.gallery, href: "/admin/gallery", icon: Images },
    { label: "Testimonials", value: counts.testimonials, href: "/admin/testimonials", icon: MessageSquareQuote },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-deep-purple sm:text-4xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-muted-ink">
            Manage courses, fees, enquiries, gallery media and website settings.
          </p>
        </div>
        <Link
          href="/admin/settings"
          className="inline-flex items-center gap-2 self-start rounded-full bg-deep-purple px-5 py-2.5 text-xs font-semibold text-white hover:bg-royal-purple"
        >
          <Settings className="h-4 w-4" />
          Edit Homepage &amp; Contact
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ label, value, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-3xl border border-border-soft bg-white p-6 shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:border-royal-purple/40"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-ink">{label}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-soft-lavender text-deep-purple">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold text-deep-purple tabular-nums">
              {value}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-royal-purple group-hover:underline">
              Open section
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>

      {/* Recent Enquiries */}
      <section className="rounded-3xl border border-border-soft bg-white p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-deep-purple">
            Recent Enquiries
          </h2>
          <Link
            href="/admin/enquiries"
            className="text-xs font-semibold text-deep-purple hover:underline"
          >
            View all ({counts.totalEnquiries})
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <p className="mt-5 rounded-2xl bg-warm-cream p-5 text-sm text-muted-ink">
            No admission enquiries recorded yet. Submissions from the website
            contact and course pages will appear here.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-border-soft text-xs text-muted-ink">
                  <th className="py-2.5 pr-4 font-semibold">Applicant</th>
                  <th className="py-2.5 pr-4 font-semibold">Course</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 font-semibold">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-soft">
                {recentEnquiries.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-4 font-medium text-plum-ink">
                      {item.full_name}
                    </td>
                    <td className="py-3 pr-4 text-muted-ink">
                      {item.course_interested_in}
                    </td>
                    <td className="py-3 pr-4">
                      <span className="rounded-full bg-soft-lavender px-2.5 py-0.5 text-[11px] font-semibold capitalize text-deep-purple">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 text-xs text-muted-ink tabular-nums">
                      {new Date(item.created_at).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
