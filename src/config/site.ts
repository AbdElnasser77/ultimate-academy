/**
 * Everything you need to fill in before launch lives in this file.
 * Text for each language is in src/content/ar.ts and src/content/en.ts.
 */

/** The same fact in both languages. Leave it empty until you know it. */
type Fact = { ar: string; en: string };
const later: Fact = { ar: "", en: "" };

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
   * visitor to pick a contact, so bookings will not reach you.
   */
  whatsapp: "",

  /**
   * What parents ask first. Each one appears on the page once it is filled in:
   * price and group size under "About us", location and hours next to the form.
   * Then shorten the "Where are you, and what does it cost?" answer in the text files.
   */
  location: later,
  /** A Google Maps link to the academy. Appears next to the location. */
  map: "",
  hours: later,
  price: later,
  groupSize: later,

  /**
   * The two buttons at the very top that switch between the first and the second design. Set to `false` once
   * the second one is chosen: the buttons go, and the first design's address (/design-1) leads to the second.
   */
  compareDesigns: true,

  /** Link to M7 Store. The footer link appears once this is set. */
  storeUrl: "",

  /**
   * Ministry sponsorship. Before the site goes public, have it in writing from
   * the ministry, including permission to use its name. Until then set `show`
   * to false, which removes every mention and the UAE flag beside it. The official
   * flag guidelines do not allow the flag to be used for commercial purposes or
   * advertising, so ask about that as well. `reference` is only for the number
   * on the ministry's own letter, never the trade licence number.
   */
  accreditation: {
    show: true,
    reference: "",
  },
};
