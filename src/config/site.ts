/**
 * Everything you need to fill in before launch lives in this file.
 * Text for each language is in src/content/ar.ts and src/content/en.ts.
 */
export const site = {
  /** Public address of the site. Used for search engines and link previews. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /**
   * REQUIRED before launch. International format, digits only, no "+" or "00".
   * Example: "9715XXXXXXXX". While this is empty, WhatsApp opens and asks the
   * visitor to pick a contact, so bookings will not reach you.
   */
  whatsapp: "",

  /** Link to M7 Store. The footer link appears once this is set. */
  storeUrl: "",

  /**
   * Ministry sponsorship. Before the site goes public, have it in writing from
   * the ministry, including permission to use its name. Until then set `show`
   * to false, which removes every mention. `reference` is only for the number
   * on the ministry's own letter, never the trade licence number.
   */
  accreditation: {
    show: true,
    reference: "",
  },
} as const;
