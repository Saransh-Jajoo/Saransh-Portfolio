import type { MetadataRoute } from "next";
import { nav, projects, siteUrl } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...nav.map((item) => ({
      url: `${siteUrl}${item.href === "/" ? "/" : `${item.href}/`}`,
      changeFrequency: "monthly" as const,
      priority: item.href === "/" ? 1 : 0.8,
    })),
    { url: `${siteUrl}/resume/`, changeFrequency: "monthly", priority: 0.7 },
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
