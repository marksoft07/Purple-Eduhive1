import type { MetadataRoute } from "next";
import { getPublishedCourses } from "@/lib/data";
import { getSiteUrl } from "@/lib/supabase/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const courses = await getPublishedCourses();

  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/montessori-training",
    "/child-psychology",
    "/autism-adhd-coaching",
    "/gallery",
    "/contact",
    "/ethical-practice",
    "/privacy-policy",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : 0.8,
  }));

  const courseRoutes = courses.map((course) => ({
    url: `${siteUrl}/courses/${course.slug}`,
    lastModified: course.updated_at ? new Date(course.updated_at) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...courseRoutes];
}
