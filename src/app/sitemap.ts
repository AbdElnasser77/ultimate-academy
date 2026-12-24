import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const address = (path: string) => new URL(path, site.url).toString();
  const languages = { ar: address("/"), en: address("/en") };
  return [
    { url: languages.ar, alternates: { languages } },
    { url: languages.en, alternates: { languages } },
  ];
}
