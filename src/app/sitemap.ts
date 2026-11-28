import type { MetadataRoute } from "next";

import { SITE } from "@/components/site";
import { pricedModels, snapshot } from "@/lib/data";

// Built once into a static file, as the static export requires.
export const dynamic = "force-static";

/** Every page, so search engines find all the model pages; lastModified is the day prices were checked. */
export default function sitemap(): MetadataRoute.Sitemap {
  const checked = new Date(snapshot().checkedAt);
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "yearly"): MetadataRoute.Sitemap[number] =>
    ({ url: `${SITE}${path}`, lastModified: checked, changeFrequency, priority });
  return [
    page("/", 1, "weekly"),
    page("/calculator", 0.9, "weekly"),
    page("/models", 0.9, "daily"),
    ...pricedModels().map((m) => page(`/models/${m.key}`, 0.7, "weekly")),
    page("/api", 0.6, "weekly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
