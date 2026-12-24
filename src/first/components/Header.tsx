"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/first/content/types";
import styles from "./Header.module.css";

export function Header({ nav, brand, brandWord }: { nav: Content["nav"]; brand: string; brandWord: string }) {
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  // Out of the way while reading down the page, back as soon as you scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const before = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - before) > 4 || y < 80) setAway(y > before && y > 400);
    setAtTop(y < 24);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = matchMedia("(min-width: 62rem)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={styles.header}
      data-open={open}
      data-away={away && !open}
      data-top={atTop && !open}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className={`wrap ${styles.bar}`}>
        <a href="#top" className={styles.brand} aria-label={brand} onClick={() => setOpen(false)}>
          <Image src="/brand/m7-monogram.svg" alt="" width={459} height={112} loading="eager" unoptimized />
          <span className="display">{brandWord}</span>
        </a>

        {/* Before the menu in the page, so Tab goes from the button into the links. CSS shows it last. */}
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? nav.close : nav.open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav id="site-nav" className={styles.nav} aria-label={nav.label}>
          <ul>
            {nav.items.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li className={styles.menuBook}>
              <a href="#book" className="button onRed" onClick={() => setOpen(false)}>
                {nav.book}
              </a>
            </li>
          </ul>
        </nav>

        <div className={styles.actions}>
          {/* Each language has its own root layout, so switching is always a full page load. */}
          <a href={nav.switchTo.href} hrefLang={nav.switchTo.lang} lang={nav.switchTo.lang} className={styles.lang}>
            {nav.switchTo.label}
          </a>
          <a href="#book" className={`button onRed ${styles.book}`}>
            {nav.book}
          </a>
        </div>
      </div>
    </header>
  );
}
