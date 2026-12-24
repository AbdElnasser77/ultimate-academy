import type { NextConfig } from "next";
import { site } from "./src/config/site";

if (process.env.NODE_ENV === "production" && !site.whatsapp) {
  console.warn("\n  No WhatsApp number set in src/config/site.ts. Bookings will not reach you until you add it.\n");
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80],
  },
  experimental: {
    // Arabic and English have separate root layouts, so the 404 page needs its own.
    globalNotFound: true,
  },
};

export default nextConfig;
