import Image from "next/image";
import Link from "next/link";
import { Menu } from "./Menu";
import { SectionBar } from "./SectionBar";
import styles from "./Shell.module.css";
import type { Words } from "./content";
import { shownSections } from "./sections";

/**
 * One row that stays at the top: logo on the left, sections in the middle, buttons on the right, in both languages.
 * On phones and tablets the sections are behind the menu button.
 * `path` is the page after the language, such as "/join". Empty on the home page.
 */
export function Header({ words, path = "" }: { words: Words; path?: string }) {
  const { base, home, locale, nav, other } = words;

  // On the home page a plain link: Next.js does nothing for a link to the page you are on.
  const Brand = path ? Link : "a";
  const logo = <Image src="/brand/m7-monogram.svg" alt="" width={459} height={112} unoptimized loading="eager" />;
  const sections = { label: nav.label, items: shownSections(words), dir: words.dir, home: path ? home : undefined };

  // A plain link: each language has its own root layout, so the page loads fresh.
  const language = (
    <a
      href={path ? other.base + path : other.home}
      lang={other.lang}
      hrefLang={other.lang}
      dir="ltr"
      aria-label={`${other.lang.toUpperCase()}, ${other.label}`}
      className={styles.language}
    >
      <span>
        {(["ar", "en"] as const).map((code) => (
          <span key={code} data-current={code === locale}>
            {code.toUpperCase()}
          </span>
        ))}
      </span>
    </a>
  );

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
          {language}
          <Menu {...sections} open={nav.open} close={nav.close} brand={logo}>
            {path !== "/join" && (
              <Link href={`${base}/join`} className="button">
                {words.join}
              </Link>
            )}
            {language}
          </Menu>
        </div>
      </div>
    </header>
  );
}
