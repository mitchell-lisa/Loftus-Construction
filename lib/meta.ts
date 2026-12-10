import type { Metadata } from "next";
import { firm } from "./site";
export const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: "Loftus Construction, crew tying rebar in the substructure at Chapman Road" };
export function meta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${firm.legalName}`, description, url: path, siteName: firm.legalName, type: "website", locale: "en_US", images: [ogImage] },
    twitter: { card: "summary_large_image", title: `${title} | ${firm.legalName}`, description, images: [ogImage.url] },
  };
}
