import Image from "next/image";
import { site } from "@/config/site";
import type { Content } from "@/first/content/types";
import styles from "./Footer.module.css";

export function Footer({
  content,
  nav,
  brand,
  ministry,
}: {
  content: Content["footer"];
  nav: Content["nav"];
  brand: string;
  ministry: string;
}) {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.about}>
            <Image src="/brand/m7-academy-crest.svg" alt="" width={128} height={128} unoptimized />
            <div>
              <p className={`display ${styles.name}`}>{brand}</p>
              <p>{content.tagline}</p>
              {site.accreditation.show && <p>{ministry}.</p>}
            </div>
          </div>
          <nav aria-label={content.links}>
            <ul>
              {[...nav.items, { href: "#book", label: nav.book }].map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              {site.storeUrl && (
                <li>
                  <a href={site.storeUrl}>{content.store}</a>
                </li>
              )}
            </ul>
          </nav>
        </div>
        <div className={styles.small}>
          <p>{content.disclaimer}</p>
          <p>{content.photos}</p>
          <p>
            © {brand}. {content.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
