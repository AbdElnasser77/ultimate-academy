import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./Footer.module.css";
import type { Words } from "./content";
import { shownSections } from "./sections";
import { settings } from "./settings";

/** The academy, the way to every part of the site, and the small print. `path` is the same as in Header.tsx. */
export function Footer({ words, path = "" }: { words: Words; path?: string }) {
  const { base, brand, faq, footer, home, join } = words;
  const names = Object.fromEntries(shownSections(words).map(({ id, label }) => [id, label]));

  const section = (id: string, name = names[id]) =>
    name && (path ? <Link href={`${home}#${id}`}>{name}</Link> : <a href={`#${id}`}>{name}</a>);
  const outside = (href: string, name: string) => (
    <a href={href} target="_blank" rel="noopener">
      {name}
    </a>
  );

  // Whatever is still empty in the settings leaves no gap.
  const columns: { title: string; links: ReactNode[] }[] = [
    { title: footer.academy, links: ["about", "vision", "audience", "journey", "coaches", "news"].map((id) => section(id)) },
    { title: footer.joinUs, links: [section("programs"), path !== "/join" && <Link href={`${base}/join`}>{words.nav.join}</Link>, section("partners")] },
    {
      title: footer.contact,
      links: [
        outside(whatsappUrl(faq.whatsappMessage), footer.whatsapp),
        settings.email && <a href={`mailto:${settings.email}`}>{faq.email}</a>,
        settings.instagram && outside(settings.instagram, faq.instagram),
        section("faq", footer.questions),
        site.storeUrl && outside(site.storeUrl, footer.store),
      ],
    },
  ];

  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.academy}>
            <Image src="/brand/m7-academy-crest.svg" alt="" width={96} height={96} unoptimized />
            <div>
              <p className={styles.name}>{brand}</p>
              <p>{footer.about}</p>
            </div>
            {path !== "/join" && (
              <Link href={`${base}/join`} className="button">
                {join}
              </Link>
            )}
          </div>
          <nav aria-label={footer.label} className={styles.columns}>
            {columns.map(({ title, links }) => (
              <div key={title}>
                <h2>{title}</h2>
                <ul>{links.map((link, index) => link && <li key={index}>{link}</li>)}</ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.end}>
          <p>
            © {brand}. {footer.rights}
          </p>
          <ul>
            <li>
              <Link href={`${base}/policies#privacy`}>{faq.privacy}</Link>
            </li>
            <li>
              <Link href={`${base}/policies#refund`}>{faq.refund}</Link>
            </li>
          </ul>
        </div>
        <p className={styles.small}>
          {footer.disclaimer} {footer.photos}
        </p>
      </div>
    </footer>
  );
}
