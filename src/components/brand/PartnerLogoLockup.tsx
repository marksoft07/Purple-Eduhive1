import Image from "next/image";
import type { SiteSettings } from "@/types/database";

export function PartnerLogoLockup({ settings }: { settings: SiteSettings }) {
  return (
    <div className="flex flex-wrap items-center gap-5 sm:gap-7">
      {/* Purple Eduhive real uploaded logo */}
      <div className="flex items-center gap-3.5 rounded-2xl border border-deep-purple/12 bg-white px-4 py-3 shadow-[var(--shadow-card)]">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white">
          <Image
            src="/images/purple-eduhive-logo.jpeg"
            alt="Purple Eduhive International Institute official logo"
            fill
            sizes="56px"
            className="object-contain"
          />
        </div>
        <div className="min-w-0">
          <p className="font-serif text-lg font-semibold leading-tight text-deep-purple">
            Purple Eduhive
          </p>
          <p className="text-xs text-muted-ink">International Institute</p>
        </div>
      </div>

      {/* Collaboration cross mark */}
      <span
        className="font-serif text-2xl font-medium text-crest-gold"
        aria-label="in collaboration with"
      >
        ×
      </span>

      {/* Mind Harbour Mental Health Studio partner logo or clean typographic mark */}
      <div className="flex items-center gap-3.5 rounded-2xl border border-botanical-green/20 bg-white px-4 py-3 shadow-[var(--shadow-card)]">
        {settings.partner_logo_url ? (
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-sage-mist">
            <Image
              src={settings.partner_logo_url}
              alt={`${settings.partner_name} logo`}
              fill
              sizes="56px"
              className="object-contain p-1"
            />
          </div>
        ) : (
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-botanical-green/30 bg-sage-mist text-botanical-green"
            aria-hidden="true"
          >
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
              <path
                d="M14 4C9 4 5 8 5 13C5 18 9 22 14 24C19 22 23 18 23 13C23 8 19 4 14 4Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M14 9V20M14 14C11.5 14 10 12.2 9.5 10.5M14 16C16.5 16 18 14.2 18.5 12.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}
        <div className="min-w-0">
          <p className="font-serif text-lg font-semibold leading-tight text-plum-ink">
            Mind Harbour
          </p>
          <p className="text-xs text-muted-ink">Mental Health Studio</p>
        </div>
      </div>
    </div>
  );
}
