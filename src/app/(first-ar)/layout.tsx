import "@/first/globals.css";
import { ar } from "@/first/content/ar";
import { alexandria } from "@/first/fonts-ar";
import { pageMetadata } from "@/first/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(ar);

export default function FirstArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    // The build drops -webkit-text-size-adjust from CSS files. Without it iPhones enlarge the text when turned sideways.
    <html lang="ar" dir="rtl" className={alexandria.variable} data-scroll-behavior="smooth" style={{ WebkitTextSizeAdjust: "100%" }}>
      <body>{children}</body>
    </html>
  );
}
