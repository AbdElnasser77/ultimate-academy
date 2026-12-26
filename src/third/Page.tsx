import Link from "next/link";
import type { ReactNode } from "react";
import { DesignSwitch } from "@/components/DesignSwitch";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { KeepBack } from "./KeepBack";
import styles from "./Shell.module.css";
import type { Words } from "./content";

/** The frame of the smaller pages: waiting list, booking and policies. `path` is their address after the base. */
export function Page({ words, path, title, lead, children }: { words: Words; path: string; title: string; lead: string; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip">
        {words.skip}
      </a>
      <KeepBack />
      <DesignSwitch current={3} locale={words.locale} />
      <Header words={words} path={path} />
      <main id="main" tabIndex={-1} className={`wrap ${styles.page}`}>
        <Link href={words.base} className={styles.back}>
          <svg viewBox="0 0 16 16" className="arrow" aria-hidden="true">
            <path d="M15 8H2M7 3L2 8l5 5" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          {words.back}
        </Link>
        <h1>{title}</h1>
        <p className={styles.pageLead}>{lead}</p>
        {children}
      </main>
      <Footer words={words} />
    </>
  );
}
