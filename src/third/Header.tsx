import Image from "next/image";
import Link from "next/link";
import { Flag } from "./Flag";
import { SectionBar } from "./SectionBar";
import styles from "./Shell.module.css";
import type { Words } from "./content";
import { settings } from "./settings";

/**
 * Logo on the left, sections in the middle, language on the right, in both languages. One row that stays at the top
 * on large screens. On smaller ones the sections have their own row, and only that one stays.
 * `path` is the page after the language, such as "/join". Empty on the home page.
 */
export function Header({ words, path = "" }: { words: Words; path?: string }) {
  const { base, home, nav, other } = words;

  // Without entries these two sections are only there in the preview.
  const missing = { coaches: !settings.coaches.length, news: !settings.news.length };
  const items = nav.items.filter(({ id }) => settings.preview || !missing[id as keyof typeof missing]);

  // On the home page a plain link: Next.js does nothing for a link to the page you are on.
  const Brand = path ? Link : "a";

  return (
    <header className={styles.header} dir="ltr">
      <div className={`wrap ${styles.row}`}>
        <Brand href={path ? home : "#home"} className={styles.brand} aria-label={words.brand}>
          <Image src="/brand/m7-monogram.svg" alt="" width={459} height={112} unoptimized loading="eager" />
          <span dir={words.dir}>{words.brandWord}</span>
        </Brand>
        <SectionBar label={nav.label} items={items} dir={words.dir} home={path ? home : undefined} />
        <div className={styles.tools}>
          {path !== "/join" && (
            <Link href={`${base}/join`} className={`button ${styles.join}`}>
              {nav.join}
            </Link>
          )}
          {/* A plain link: each language has its own root layout, so the page loads fresh. */}
          <a href={path ? other.base + path : other.home} lang={other.lang} hrefLang={other.lang} aria-label={other.label} className={styles.language}>
            <Flag />
            <span className={styles.long}>{other.label}</span>
            <span className={styles.short}>{other.short}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
