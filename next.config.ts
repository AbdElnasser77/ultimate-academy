import type { NextConfig } from "next";
import { site } from "./src/config/site";

if (process.env.NODE_ENV === "production") {
  if (!site.whatsapp) {
    console.warn("\n  No WhatsApp number set in src/config/site.ts. Bookings will not reach you until you add it.\n");
  }
  if (site.url.startsWith("http://localhost")) {
    console.warn("\n  NEXT_PUBLIC_SITE_URL is not set. Link previews and search engines will be sent to localhost.\n");
  }
  if (!site.searchable) {
    console.warn("\n  Search engines are asked not to list this site: it is a Railway review address, or NEXT_PUBLIC_HIDE_FROM_SEARCH is on.\n");
  }
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Once a design is chosen, the other designs' addresses lead to the second one.
  redirects: async () =>
    site.compareDesigns
      ? []
      : [
          { source: "/design-1", destination: "/", permanent: false },
          { source: "/design-1/en", destination: "/en", permanent: false },
          { source: "/design-3/en/:page*", destination: "/en", permanent: false },
          { source: "/design-3/:page*", destination: "/", permanent: false },
        ],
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
