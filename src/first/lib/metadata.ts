import type { Metadata } from "next";
import { site } from "@/config/site";
import type { Content } from "@/first/content/types";

/** Kept out of search engines: it is only here to be compared with the second design. */
export function pageMetadata({ locale, meta, brand }: Content): Metadata {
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
      images: [{ url: `/share/first-${locale}.jpg`, width: 1200, height: 630, alt: brand }],
    },
    twitter: { card: "summary_large_image" },
  };
}
