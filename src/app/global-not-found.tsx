import "@/third/globals.css";
import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import Image from "next/image";
import { words } from "@/third/content";
import styles from "./not-found.module.css";

// Its own copy without preload: Next.js would otherwise preload it on the English page too.
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font", display: "swap", preload: false });

export const metadata: Metadata = { title: `404 | ${words.ar.brand}` };
export const viewport: Viewport = { themeColor: "#0b0a0b", colorScheme: "dark" };

/** Shown for any address that doesn't exist, so it speaks both languages. */
export default function NotFound() {
  return (
    // The build drops -webkit-text-size-adjust from CSS files. Without it iPhones enlarge the text when turned sideways.
    <html lang="ar" dir="rtl" className={cairo.variable} style={{ WebkitTextSizeAdjust: "100%" }}>
      <body>
        <main className={styles.page}>
          <Image src="/brand/m7-academy-crest.svg" alt="" width={200} height={200} loading="eager" unoptimized />
          {[words.ar, words.en].map(({ locale, dir, home, notFound }) => (
            <section key={locale} lang={locale} dir={dir}>
              <h1>{notFound.title}</h1>
              <p>{notFound.body}</p>
              {/* A plain link: this page has no router of its own. */}
              <a href={home} className="button">
                {notFound.home}
              </a>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
