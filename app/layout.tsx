import type { Metadata, Viewport } from "next";
import { Archivo, Source_Serif_4 } from "next/font/google";
const display = Archivo({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--f-display", display: "swap" });
const body = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-body", display: "swap" });
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { schema } from "@/lib/schema";
import { firm } from "@/lib/site";
import { theme } from "@/lib/theme";
import { live, siteUrl } from "@/lib/launch";
import { ogImage } from "@/lib/meta";

const SITE_URL = siteUrl;

export const viewport: Viewport = { themeColor: "#18191b" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${firm.legalName} | Bridges and heavy civil construction since 1994`, template: `%s | ${firm.legalName}` },
  description: "Heavy civil engineers and contractors in King of Prussia, Pennsylvania, since 1994. Bridges, rehabilitation, retaining walls, foundations, culverts and dams.",
  openGraph: { title: `${firm.legalName} | Bridges and heavy civil construction since 1994`, description: "Heavy civil engineers and contractors in King of Prussia, Pennsylvania, since 1994.", url: "/", siteName: firm.legalName, type: "website", locale: "en_US", images: [ogImage] },
  twitter: { card: "summary_large_image", images: [ogImage.url] },
  alternates: { canonical: "/" },
  robots: live ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} dir-${theme.key}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a href="#content" className="skip">Skip to content</a>
        <Header />
        <main id="content" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <Reveal />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(SITE_URL)) }} />
        <script defer src="/_vercel/insights/script.js"></script>
      </body>
    </html>
  );
}
