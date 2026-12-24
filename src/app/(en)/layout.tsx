import "../globals.css";
import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";
import { arabicNames, archivo } from "../fonts-en";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(en);

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${archivo.variable} ${arabicNames.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
