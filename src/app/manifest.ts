import type { MetadataRoute } from "next";
import { words } from "@/third/content";

const { ar } = words;

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: ar.brand,
    short_name: "M7",
    description: ar.meta.description,
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0a0b",
    theme_color: "#0b0a0b",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
