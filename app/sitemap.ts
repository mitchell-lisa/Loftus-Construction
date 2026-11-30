import type { MetadataRoute } from "next";
import { record } from "@/lib/site";
import { siteUrl } from "@/lib/launch";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/capabilities", "/about", "/team", "/careers", "/contact", "/privacy", "/terms", "/accessibility", ...record.map((r) => `/projects/${r.slug}`)].map((p) => ({ url: siteUrl + p }));
}
