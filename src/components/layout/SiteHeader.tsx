"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  LayoutGrid,
  ChevronDown,
} from "lucide-react";
import type { SiteSettings } from "@/types/database";
import { buildWhatsAppUrl } from "@/lib/validation";
import { ScrollProgressBar } from "./ScrollProgressBar";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/montessori-training", label: "Montessori" },
  { href: "/child-psychology", label: "Child Psychology" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const CATEGORY_LINKS = [
  { href: "/montessori-training", label: "Montessori Teacher Training" },
  { href: "/child-psychology", label: "Child Psychology & Development" },
  { href: "/autism-adhd-coaching", label: "Autism & ADHD Coaching" },
  { href: "/courses", label: "View All Programmes" },
];

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdmin) return null;

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_prefill
  );

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Eduvalt Top Utility Bar */}
      <div className="hidden bg-deep-purple text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 text-[12.5px] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2 text-white/90">
              <MapPin className="h-3.5 w-3.5 text-crest-gold" />
              Cantonment, Tiruchirappalli, Tamil Nadu
            </span>
            {settings.email ? (
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-crest-gold"
              >
                <Mail className="h-3.5 w-3.5 text-crest-gold" />
                {settings.email}
              </a>
            ) : (
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-crest-gold"
              >
                <Phone className="h-3.5 w-3.5 text-crest-gold" />
                <span className="tabular-nums">{settings.phone}</span>
              </a>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-white/75">{settings.tagline}</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-crest-gold transition-colors hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Eduvalt Crisp White Main Navbar (Single-line on laptop & desktop) */}
      <div
        className={`w-full bg-white transition-shadow duration-200 ${
          scrolled
            ? "border-b border-border-soft shadow-[var(--shadow-header)]"
            : "border-b border-border-soft"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Left: Brand + Categories Dropdown Pill */}
          <div className="flex shrink-0 items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2.5"
              aria-label="Purple Eduhive International Institute Home"
            >
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white sm:h-12 sm:w-12">
                <Image
                  src="/images/purple-eduhive-logo.jpeg"
                  alt="Purple Eduhive International Institute official logo"
                  fill
                  sizes="48px"
                  priority
                  className="object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-serif text-lg font-bold text-[#1F242D] whitespace-nowrap xl:text-[20px]">
                  Purple <span className="text-brand-purple">Eduhive</span>
                </span>
                <span className="hidden text-[10px] font-semibold tracking-wider text-muted-ink uppercase xl:block">
                  International Institute
                </span>
              </div>
            </Link>

            {/* Categories Dropdown Pill (Eduvalt Home Three signature) */}
            <div className="relative hidden xl:block">
              <button
                type="button"
                onClick={() => setCatOpen((prev) => !prev)}
                onBlur={() => setTimeout(() => setCatOpen(false), 160)}
                className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-white px-4 py-2 text-[13px] font-medium text-plum-ink transition-colors hover:border-royal-purple hover:text-brand-purple"
              >
                <LayoutGrid className="h-4 w-4 text-royal-purple" />
                Categories
                <ChevronDown className="h-3.5 w-3.5 text-muted-ink" />
              </button>
              {catOpen ? (
                <div className="absolute left-0 top-full mt-2 w-64 rounded-lg border border-border-soft bg-white py-2 shadow-xl">
                  {CATEGORY_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setCatOpen(false)}
                      className="block px-4 py-2.5 text-sm font-medium text-plum-ink transition-colors hover:bg-soft-lavender hover:text-brand-purple"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Center/Right: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded px-2.5 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap xl:px-3 xl:text-[14px] ${
                    active
                      ? "text-royal-purple"
                      : "text-plum-ink hover:text-royal-purple"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact#enquiry-form"
              className="ml-2 inline-flex shrink-0 items-center rounded-full bg-brand-purple px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-royal-purple whitespace-nowrap"
            >
              Enquire Now
            </Link>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center rounded-full bg-brand-purple px-3.5 py-2 text-[11px] font-bold tracking-wide text-white uppercase"
            >
              Enquire
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-border-soft bg-white text-deep-purple hover:bg-pale-lavender"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle reading progress indicator */}
      <ScrollProgressBar />

      {/* Mobile Drawer */}
      {menuOpen ? (
        <div className="border-b border-border-soft bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded px-4 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-soft-lavender text-brand-purple"
                      : "text-plum-ink hover:bg-pale-lavender"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/autism-adhd-coaching"
              onClick={() => setMenuOpen(false)}
              className={`rounded px-4 py-2.5 text-sm font-semibold ${
                pathname.startsWith("/autism-adhd-coaching")
                  ? "bg-soft-lavender text-brand-purple"
                  : "text-plum-ink hover:bg-pale-lavender"
              }`}
            >
              Autism &amp; ADHD Coaching
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-border-soft pt-4">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded border border-border-soft bg-pale-lavender px-3 py-2.5 text-xs font-bold text-deep-purple"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-botanical-green px-3 py-2.5 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
