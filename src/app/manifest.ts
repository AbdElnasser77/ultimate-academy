import type { MetadataRoute } from "next";
import { ar } from "@/content/ar";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: ar.brand,
    short_name: "M7",
    description: ar.meta.description,
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    display: "standalone",
    background_color: "#0c0b0d",
    theme_color: "#0c0b0d",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
