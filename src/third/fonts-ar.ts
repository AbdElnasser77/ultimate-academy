import { Cairo } from "next/font/google";

/** One family for both languages. `subsets` only decides which letters load first. */
export const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font", display: "swap" });
