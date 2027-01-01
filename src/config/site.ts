/**
 * The technical settings to fill in before launch. What the academy has to supply, such as coaches, news and prices,
 * is in src/third/settings.ts, and all the text in both languages in src/third/content.ts.
 */

// Railway fills in RAILWAY_PUBLIC_DOMAIN itself: its own review address, or your domain once you add one.
const railway = process.env.RAILWAY_PUBLIC_DOMAIN;

export const site = {
  /** Public address of the site. Used for search engines and link previews. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (railway ? `https://${railway}` : "http://localhost:3000"),

  /**
   * Search engines are asked not to list a Railway review address (….up.railway.app). On your own domain the
   * site can be found, unless NEXT_PUBLIC_HIDE_FROM_SEARCH=1 is set.
   */
  searchable: process.env.NEXT_PUBLIC_HIDE_FROM_SEARCH !== "1" && !railway?.endsWith(".up.railway.app"),

  /**
   * REQUIRED before launch. International format, digits only, no "+" or "00".
   * Example: "9715XXXXXXXX". While this is empty, WhatsApp opens and asks the
   * visitor to pick a contact, so messages will not reach you.
   */
  whatsapp: "",

  /** Link to M7 Store. The footer link appears once this is set. */
  storeUrl: "",
};
