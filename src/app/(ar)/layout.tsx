import "../globals.css";
import { ar } from "@/content/ar";
import { pageMetadata } from "@/lib/metadata";
import { alexandria } from "../fonts-ar";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(ar);

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={alexandria.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
