import { site } from "@/config/site";
import type { Content } from "@/first/content/types";
import styles from "./Ministry.module.css";

export function Ministry({ content }: { content: Content["ministry"] }) {
  const { show, reference } = site.accreditation;
  if (!show) return null;
  return (
    <div className={styles.band}>
      <div className="wrap">
        <p className="display">{content.text}</p>
        {reference && (
          <p className={styles.reference}>
            {content.reference}: <bdi>{reference}</bdi>
          </p>
        )}
      </div>
    </div>
  );
}
