import type { Metadata } from "next";
import { getPublishedGallery } from "@/lib/data";
import { PageHeaderBand } from "@/components/home/PageHeaderBand";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Gallery & Learning Environment",
  description:
    "Explore Montessori learning materials, classroom spaces, workshops and collaborative environments at Purple Eduhive International Institute, Tiruchirappalli.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const items = await getPublishedGallery();

  return (
    <>
      <PageHeaderBand
        title="Our Learning Environment"
        subtitle="Montessori materials, calm classroom spaces, training workshops and collaborative consultation corners."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />

      <section className="bg-warm-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid items={items} showFilters />
          <p className="mt-8 text-xs text-muted-ink">
            Note: Illustrative editorial photographs are displayed until real
            institute event photography is uploaded via the Admin Dashboard.
            No images depict fabricated students or staff.
          </p>
        </div>
      </section>
    </>
  );
}
