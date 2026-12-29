import type { Metadata, Viewport } from "next";
import { Lexend_Deca, Hind } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/data";
import { getSiteUrl } from "@/lib/supabase/config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppFloat } from "@/components/common/WhatsAppFloat";
import { LyraWidget } from "@/components/lyra/LyraWidget";

const lexendDeca = Lexend_Deca({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-lexend-deca",
  display: "swap",
});

const hind = Hind({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2E0E37",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "Purple Eduhive International Institute | Montessori & Child Psychology in Trichy",
      template: "%s | Purple Eduhive International Institute",
    },
    description:
      "Montessori Teacher Training, Child Psychology, Child Development, and Autism & ADHD educational coaching in Tiruchirappalli (Trichy), Tamil Nadu. Practice | Progress | Power.",
    keywords: [
      "Montessori Teacher Training in Trichy",
      "Montessori Training Institute in Tiruchirappalli",
      "Child Psychology Course in Trichy",
      "Child Development Course Tamil Nadu",
      "Autism Coaching in Trichy",
      "ADHD Coaching in Trichy",
      "Early Childhood Education Training",
      "Montessori Teacher Training Tamil Nadu",
    ],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Purple Eduhive International Institute",
      title: "Purple Eduhive International Institute | Tiruchirappalli",
      description:
        "Empowering educators, parents and caregivers through Montessori teacher training, child psychology programmes and inclusive educational coaching in Trichy.",
      images: [
        {
          url: "/images/hero-montessori.jpg",
          width: 1200,
          height: 1200,
          alt: "Purple Eduhive International Institute Montessori classroom",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Purple Eduhive International Institute | Trichy",
      description:
        "Montessori Teacher Training, Child Psychology, Child Development & Inclusive Coaching in Tiruchirappalli.",
      images: ["/images/hero-montessori.jpg"],
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: settings.institute_name,
    url: siteUrl,
    logo: `${siteUrl}/images/purple-eduhive-logo.jpeg`,
    image: `${siteUrl}/images/hero-montessori.jpg`,
    description:
      "Educational training institution in Tiruchirappalli offering Montessori Teacher Training, Child Psychology & Development courses, and Autism & ADHD awareness and educational coaching.",
    telephone: settings.phone,
    slogan: settings.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Capgemini, 1st Floor, Sundaram Arcade, Opp. Williams Road, Near Central Bus Stand, Cantonment",
      addressLocality: "Tiruchirappalli",
      addressRegion: "Tamil Nadu",
      postalCode: "620001",
      addressCountry: "IN",
    },
    areaServed: ["Tiruchirappalli", "Tamil Nadu", "India"],
    ...(settings.email ? { email: settings.email } : {}),
  };

  return (
    <html
      lang="en"
      className={`${lexendDeca.variable} ${hind.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-plum-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-brand-purple focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader settings={settings} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter settings={settings} />
        <LyraWidget />
        <WhatsAppFloat
          whatsappNumber={settings.whatsapp_number}
          prefill={settings.whatsapp_prefill}
        />
      </body>
    </html>
  );
}
