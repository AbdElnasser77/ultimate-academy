import "@/third/globals.css";
import { words } from "@/third/content";
import { cairo } from "@/third/fonts-en";
import { pageMetadata } from "@/third/metadata";

export { viewport } from "@/third/metadata";
export const metadata = pageMetadata(words.en);

export default function ThirdEnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    // The build drops -webkit-text-size-adjust from CSS files. Without it iPhones enlarge the text when turned sideways.
    <html lang="en" dir="ltr" className={cairo.variable} data-scroll-behavior="smooth" style={{ WebkitTextSizeAdjust: "100%" }}>
      <body>{children}</body>
    </html>
  );
}
