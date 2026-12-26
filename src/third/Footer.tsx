import Link from "next/link";
import { site } from "@/config/site";
import styles from "./Shell.module.css";
import type { Words } from "./content";

export function Footer({ words }: { words: Words }) {
  const { footer, faq, base, brand } = words;
  return (
    <footer className={styles.footer}>
      <div className="wrap">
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
          {site.storeUrl && (
            <li>
              <a href={site.storeUrl}>{footer.store}</a>
            </li>
          )}
        </ul>
        <p>
          {footer.disclaimer} {footer.photos}
        </p>
      </div>
    </footer>
  );
}
