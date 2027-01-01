import type { NextConfig } from "next";
import { site } from "./src/config/site";
import { settings } from "./src/third/settings";

if (process.env.NODE_ENV === "production") {
  if (!site.whatsapp) {
    console.warn("\n  No WhatsApp number set in src/config/site.ts. Messages will not reach you until you add it.\n");
  }
  if (site.url.startsWith("http://localhost")) {
    console.warn("\n  NEXT_PUBLIC_SITE_URL is not set. Link previews and search engines will be sent to localhost.\n");
  }
  if (!site.searchable) {
    console.warn("\n  Search engines are asked not to list this site: it is a Railway review address, or NEXT_PUBLIC_HIDE_FROM_SEARCH is on.\n");
  }
  if (settings.preview) {
    console.warn("\n  This is a preview: the forms send nothing, and search engines are asked not to list the site. See src/third/settings.ts.\n");
  }
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The site was design 3 of seven. Links to its old address still work, and those to the other designs lead home.
  redirects: async () => [
    { source: "/design-3", destination: "/", permanent: false },
    { source: "/design-3/:page+", destination: "/:page+", permanent: false },
    { source: "/design-:number(\\d)/en/:page*", destination: "/en", permanent: false },
    { source: "/design-:number(\\d)/:page*", destination: "/", permanent: false },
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
