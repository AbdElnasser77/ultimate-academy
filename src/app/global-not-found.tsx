import "./globals.css";
import type { Metadata } from "next";
import { Readex_Pro } from "next/font/google";
import Image from "next/image";
import { ar } from "@/content/ar";
import { en } from "@/content/en";
import styles from "./not-found.module.css";

// Its own copy without preload: Next.js would otherwise preload it on the English page too.
const readex = Readex_Pro({ subsets: ["arabic", "latin"], variable: "--font", display: "swap", preload: false });

export const metadata: Metadata = { title: `404 | ${ar.brand}` };

/** Shown for any address that doesn't exist, so it speaks both languages. */
export default function NotFound() {
  return (
    // The build drops -webkit-text-size-adjust from CSS files. Without it iPhones enlarge the text when turned sideways.
    <html lang="ar" dir="rtl" className={readex.variable} style={{ WebkitTextSizeAdjust: "100%" }}>
      <body>
        <main className={styles.page}>
          <Image src="/brand/m7-academy-crest.svg" alt="" width={200} height={200} loading="eager" unoptimized />
          {[ar, en].map(({ locale, dir, notFound }) => (
            <section key={locale} lang={locale} dir={dir}>
              <h1>{notFound.title}</h1>
              <p>{notFound.body}</p>
              {/* A plain link: this page has no router of its own. */}
              <a href={locale === "ar" ? "/" : "/en"} className="button">
                {notFound.home}
              </a>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
