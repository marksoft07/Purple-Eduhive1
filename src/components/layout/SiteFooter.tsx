"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/types/database";
import { buildWhatsAppUrl } from "@/lib/validation";
import { ScrollToTopButton } from "@/components/brand/EduvaltAccents";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_prefill
  );

  const socials = [
    { label: "Facebook", href: settings.social_facebook },
    { label: "Instagram", href: settings.social_instagram },
    { label: "LinkedIn", href: settings.social_linkedin },
    { label: "YouTube", href: settings.social_youtube },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="bg-deep-purple text-white">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white p-0.5 shadow-sm">
                <Image
                  src="/images/purple-eduhive-logo.jpeg"
                  alt="Purple Eduhive International Institute official logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-bold leading-none text-white">
                  Purple Eduhive
                </p>
                <p className="mt-1 text-[11px] font-medium tracking-wider text-crest-gold uppercase">
                  International Institute
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              {settings.supporting_tagline}
            </p>

            <ul className="mt-5 space-y-2.5 text-xs font-medium text-white/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crest-gold" />
                <span className="leading-relaxed">{settings.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2.5 tabular-nums hover:text-crest-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-crest-gold" />
                  {settings.phone}
                </a>
              </li>
              {settings.email ? (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-crest-gold"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-crest-gold" />
                    {settings.email}
                  </a>
                </li>
              ) : null}
            </ul>

            {socials.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-white/20 px-2.5 py-1 text-xs text-white/85 hover:border-crest-gold hover:text-crest-gold"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Col 2: Resources */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-white">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li><Link href="/about" className="hover:text-crest-gold">About Us</Link></li>
              <li><Link href="/courses" className="hover:text-crest-gold">All Courses</Link></li>
              <li><Link href="/gallery" className="hover:text-crest-gold">Gallery</Link></li>
              <li><Link href="/ethical-practice" className="hover:text-crest-gold">Ethical Practice</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-crest-gold">Privacy Policy</Link></li>
              <li><Link href="/contact" className="hover:text-crest-gold">Contact Us</Link></li>
            </ul>
          </div>

          {/* Col 3: Courses */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-white">
              Programmes
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/montessori-training" className="hover:text-crest-gold">
                  Montessori Teacher Training
                </Link>
              </li>
              <li>
                <Link href="/child-psychology" className="hover:text-crest-gold">
                  Child Psychology &amp; Development
                </Link>
              </li>
              <li>
                <Link href="/autism-adhd-coaching" className="hover:text-crest-gold">
                  Autism &amp; ADHD Coaching
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/certificate-in-child-psychology"
                  className="hover:text-crest-gold"
                >
                  Certificate (1 Month)
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/diploma-in-child-psychology-and-development"
                  className="hover:text-crest-gold"
                >
                  Diploma (6 Months)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Admissions Info (Eduvalt divider-row style, no invented hours) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-white">
              Admissions Desk
            </h3>
            <div className="mt-4 divide-y divide-white/15 text-sm">
              <div className="flex items-center justify-between py-2.5">
                <span className="text-white/80">Enquiries</span>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="font-semibold text-white tabular-nums hover:text-crest-gold"
                >
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-white/80">WhatsApp</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-crest-gold hover:underline"
                >
                  Message Now
                </a>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-white/80">Office Hours</span>
                <span className="text-white/90">
                  {settings.office_hours || "Confirm on call"}
                </span>
              </div>
            </div>
            <div className="mt-5 flex justify-end">
              <ScrollToTopButton />
            </div>
          </div>
        </div>

        {/* Educational Scope Note */}
        <p className="mt-10 border-t border-white/12 pt-6 text-xs leading-relaxed text-white/65">
          Educational notice: Purple Eduhive International Institute provides
          educational training, awareness and coaching support. Programmes do
          not diagnose, cure or medically treat Autism, ADHD or clinical mental
          health conditions, and do not replace qualified clinical care.
        </p>

        {/* Bottom Copyright Bar */}
        <div className="mt-4 flex flex-col gap-3 border-t border-white/12 pt-5 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright © {new Date().getFullYear()} {settings.institute_name}. All
            Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/ethical-practice" className="hover:text-crest-gold">
              Ethical Practice
            </Link>
            <Link href="/privacy-policy" className="hover:text-crest-gold">
              Privacy Policy
            </Link>
            <Link href="/admin/login" className="hover:text-crest-gold">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
