import "../globals.css";
import { ar } from "@/content/ar";
import { pageMetadata } from "@/lib/metadata";
import { readex } from "../fonts-ar";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(ar);

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    // The build drops -webkit-text-size-adjust from CSS files. Without it iPhones enlarge the text when turned sideways.
    <html lang="ar" dir="rtl" className={readex.variable} data-scroll-behavior="smooth" style={{ WebkitTextSizeAdjust: "100%" }}>
      <body>{children}</body>
    </html>
  );
}
