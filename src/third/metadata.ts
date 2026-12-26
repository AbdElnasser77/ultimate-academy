import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import type { Words } from "./content";

export const viewport: Viewport = { themeColor: "#0b0a0b", colorScheme: "dark" };

/** Kept out of search engines: it is only here to be compared with the other designs. */
export function pageMetadata({ locale, meta, brand }: Words): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: brand,
      title: meta.title,
      description: meta.description,
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      images: [{ url: `/share/${locale}.jpg`, width: 1200, height: 630, alt: brand }],
    },
    twitter: { card: "summary_large_image" },
  };
}
