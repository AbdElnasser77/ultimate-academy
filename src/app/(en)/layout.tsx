import "../globals.css";
import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";
import { readex } from "../fonts-en";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(en);

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    // The build drops -webkit-text-size-adjust from CSS files. Without it iPhones enlarge the text when turned sideways.
    <html lang="en" dir="ltr" className={readex.variable} data-scroll-behavior="smooth" style={{ WebkitTextSizeAdjust: "100%" }}>
      <body>{children}</body>
    </html>
  );
}
