import "@/first/globals.css";
import { en } from "@/first/content/en";
import { arabicNames, archivo } from "@/first/fonts-en";
import { pageMetadata } from "@/first/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(en);

export default function FirstEnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    // The build drops -webkit-text-size-adjust from CSS files. Without it iPhones enlarge the text when turned sideways.
    <html lang="en" dir="ltr" className={`${archivo.variable} ${arabicNames.variable}`} data-scroll-behavior="smooth" style={{ WebkitTextSizeAdjust: "100%" }}>
      <body>{children}</body>
    </html>
  );
}
