import { Readex_Pro } from "next/font/google";

/** One family for both languages. `subsets` only decides which letters load first. */
export const readex = Readex_Pro({ subsets: ["arabic", "latin"], variable: "--font", display: "swap" });
