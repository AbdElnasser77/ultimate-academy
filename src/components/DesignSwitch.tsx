import { site } from "@/config/site";
import styles from "./DesignSwitch.module.css";

const designs = {
  ar: { label: "اختر التصميم", names: ["التصميم الأول", "التصميم الثاني", "التصميم الثالث"], hrefs: ["/design-1", "/", "/design-3"] },
  en: { label: "Choose a design", names: ["Design 1", "Design 2", "Design 3"], hrefs: ["/design-1/en", "/en", "/design-3/en"] },
};

/** Three buttons above every design, for comparing them. `compareDesigns` in src/config/site.ts takes them away. */
export function DesignSwitch({ current, locale }: { current: 1 | 2 | 3; locale: "ar" | "en" }) {
  if (!site.compareDesigns) return null;
  const { label, names, hrefs } = designs[locale];

  return (
    <nav className={styles.bar} aria-label={label}>
      {names.map((name, index) => (
        // Plain links: each design has its own root layout, so the page loads fresh.
        <a key={name} href={hrefs[index]} aria-current={index + 1 === current ? "page" : undefined}>
          {name}
        </a>
      ))}
    </nav>
  );
}
