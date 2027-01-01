import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Without the policies, which are a draft, and the booking, which is only a walk-through. */
const pages = ["", "/join"];

export default function sitemap(): MetadataRoute.Sitemap {
  const address = (path: string) => new URL(path, site.url).toString();
  return pages.flatMap((page) => {
    const languages = { ar: address(page || "/"), en: address(`/en${page}`) };
    return [
      { url: languages.ar, alternates: { languages } },
      { url: languages.en, alternates: { languages } },
    ];
  });
}
