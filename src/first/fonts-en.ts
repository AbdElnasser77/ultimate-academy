import { Alexandria, Archivo } from "next/font/google";

/** Used for everything on the English page. The width axis makes the headlines wide. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font",
  display: "swap",
});

/** Only for a name typed in Arabic on the English page. The browser fetches it when that happens. */
export const arabicNames = Alexandria({
  subsets: ["arabic"],
  variable: "--font-names",
  display: "swap",
  preload: false,
});
