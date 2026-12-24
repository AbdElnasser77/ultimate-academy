import { Alexandria } from "next/font/google";

/** Used for everything on the Arabic page, headlines included. */
export const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font",
  display: "swap",
});
