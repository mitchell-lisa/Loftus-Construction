import type { MetadataRoute } from "next";
import { live, siteUrl } from "@/lib/launch";
export default function robots(): MetadataRoute.Robots {
  if (!live) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${siteUrl}/sitemap.xml` };
}
