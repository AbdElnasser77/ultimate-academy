import type { Metadata, Viewport } from "next";
import type { Content } from "@/content/types";
import { site } from "@/config/site";

export const viewport: Viewport = { themeColor: "#0c0b0d", colorScheme: "light" };

export function pageMetadata({ locale, meta, brand }: Content): Metadata {
  const path = locale === "ar" ? "/" : "/en";
  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    ...(site.searchable ? {} : { robots: { index: false, follow: false } }),
    alternates: {
      canonical: path,
      languages: { ar: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: brand,
      title: meta.title,
      description: meta.description,
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      images: [{ url: `/share/${locale}.jpg`, width: 1200, height: 630, alt: brand }],
    },
    twitter: { card: "summary_large_image" },
  };
}
