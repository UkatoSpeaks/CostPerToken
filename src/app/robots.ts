import type { MetadataRoute } from "next";

import { SITE } from "@/components/site";

// Built once into a static file, as the static export requires.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` };
}
