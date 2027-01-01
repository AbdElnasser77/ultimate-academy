import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { words as all } from "./content";
import type { Words } from "./content";
import { settings } from "./settings";

export const viewport: Viewport = { themeColor: "#0b0a0b", colorScheme: "dark" };

/** What all the pages of one language share. */
export function siteMetadata({ locale, meta, brand }: Words): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    // Nothing to be found while the forms only pretend to send.
    ...(site.searchable && !settings.preview ? {} : { robots: { index: false, follow: false } }),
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

/** What belongs to one page: its address in both languages and, on the smaller pages, its own title. */
export function pageMetadata(words: Words, path = "", title = ""): Metadata {
  const { base, home, brand } = words;
  const ar = path || all.ar.home;
  const full = `${title} | ${brand}`;
  return {
    // A page's openGraph replaces the layout's completely, so the rest is repeated here.
    ...(title && { title: full, openGraph: { ...siteMetadata(words).openGraph, title: full } }),
    alternates: { canonical: path ? base + path : home, languages: { ar, en: all.en.base + path, "x-default": ar } },
  };
}
