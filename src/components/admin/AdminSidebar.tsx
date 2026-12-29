"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Inbox,
  Images,
  MessageSquareQuote,
  HelpCircle,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/courses", label: "Courses & Fees", icon: BookOpen },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
];

export function AdminSidebar({ adminEmail }: { adminEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function handleSignOut() {
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
    } catch {
      // ignore sign-out error
    }
    router.push("/admin/login");
    router.refresh();
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#1F242D] text-white">
      <div className="flex items-center gap-3 border-b border-white/15 px-5 py-5">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white p-0.5">
          <Image
            src="/images/purple-eduhive-logo.jpeg"
            alt="Purple Eduhive official logo"
            fill
            sizes="44px"
            className="object-contain"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-serif text-lg font-semibold leading-tight">
            Purple Eduhive
          </p>
          <p className="truncate text-[11px] text-soft-lavender/75">
            Admin Dashboard
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Admin navigation">
        {ADMIN_NAV.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-white text-deep-purple shadow-xs"
                  : "text-soft-lavender/90 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-white/15 p-4">
        <p className="truncate px-2 text-[11px] text-soft-lavender/70">
          Signed in as <strong className="text-white">{adminEmail}</strong>
        </p>
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-soft-lavender hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Public Website
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-soft-lavender hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-border-soft bg-deep-purple px-4 py-3 text-white lg:hidden">
        <span className="font-serif text-lg font-semibold">
          Purple Eduhive Admin
        </span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle admin menu"
          className="rounded-lg p-1.5 hover:bg-white/10"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open ? (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="h-full w-64 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
          <div className="flex-1 bg-plum-ink/60 backdrop-blur-xs" />
        </div>
      ) : null}

      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>
    </>
  );
}
