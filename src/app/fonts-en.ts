import { Archivo } from "next/font/google";

/** Used for everything on the English page. The width axis makes the headlines wide. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font",
  display: "swap",
});
