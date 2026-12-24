"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/types";
import styles from "./Landing.module.css";

/** One row on every screen. On phones the links are behind a menu button. */
export function Header({ nav, brandWord, locale }: Pick<Content, "nav" | "brandWord" | "locale">) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <header ref={header} className={`wrap ${styles.header}`} data-open={open}>
      {/* "M7 Academy" in English, "أكاديمية ام سفن" in Arabic: the word and the mark swap places. */}
      <p className={styles.brand}>
        {locale === "ar" && <span>{brandWord}</span>}
        <Image src="/brand/m7-monogram.svg" alt="M7" width={459} height={112} unoptimized loading="eager" />
        {locale === "en" && <span>{brandWord}</span>}
      </p>
      {/* Before the links in the page, so Tab goes from the button into the menu. CSS shows it last. */}
      <button
        ref={toggle}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? nav.close : nav.open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <nav id="site-nav" aria-label={nav.label}>
        <ul>
          {nav.items.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {/* A plain link: each language has its own root layout, so the page loads fresh. */}
      <a href={nav.switchTo.href} lang={nav.switchTo.lang} hrefLang={nav.switchTo.lang}>
        {nav.switchTo.label}
      </a>
    </header>
  );
}
