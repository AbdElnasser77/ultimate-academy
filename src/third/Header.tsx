import Image from "next/image";
import Link from "next/link";
import { Flag } from "./Flag";
import { Menu } from "./Menu";
import { SectionBar } from "./SectionBar";
import styles from "./Shell.module.css";
import type { Words } from "./content";
import { settings } from "./settings";

/**
 * One row that stays at the top: logo on the left, sections in the middle, buttons on the right, in both languages.
 * On phones and tablets the sections are behind the menu button.
 * `path` is the page after the language, such as "/join". Empty on the home page.
 */
export function Header({ words, path = "" }: { words: Words; path?: string }) {
  const { base, home, nav, other } = words;

  // Without entries these two sections are only there in the preview.
  const missing = { coaches: !settings.coaches.length, news: !settings.news.length };
  const items = nav.items.filter(({ id }) => settings.preview || !missing[id as keyof typeof missing]);

  // On the home page a plain link: Next.js does nothing for a link to the page you are on.
  const Brand = path ? Link : "a";
  const logo = <Image src="/brand/m7-monogram.svg" alt="" width={459} height={112} unoptimized loading="eager" />;
  const sections = { label: nav.label, items, dir: words.dir, home: path ? home : undefined };

  // A plain link: each language has its own root layout, so the page loads fresh.
  const language = { href: path ? other.base + path : other.home, lang: other.lang, hrefLang: other.lang };

  return (
    <header className={styles.header} dir="ltr">
      <div className={`wrap ${styles.row}`}>
        <Brand href={path ? home : "#home"} className={styles.brand} aria-label={words.brand}>
          {logo}
          <span dir={words.dir}>{words.brandWord}</span>
        </Brand>
        <SectionBar {...sections} />
        <div className={styles.tools}>
          {path !== "/join" && (
            <Link href={`${base}/join`} className={`button ${styles.join}`}>
              {nav.join}
            </Link>
          )}
          <a {...language} aria-label={other.label} className={styles.language}>
            <Flag />
            <span className={styles.long}>{other.label}</span>
            <span className={styles.short}>{other.short}</span>
          </a>
          <Menu {...sections} open={nav.open} close={nav.close} brand={logo}>
            {path !== "/join" && (
              <Link href={`${base}/join`} className="button">
                {words.join}
              </Link>
            )}
            <a {...language} className={styles.language}>
              <Flag />
              {other.label}
            </a>
          </Menu>
        </div>
      </div>
    </header>
  );
}
