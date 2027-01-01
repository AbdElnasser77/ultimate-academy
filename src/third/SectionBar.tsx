"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Shell.module.css";

export interface Sections {
  label: string;
  items: { id: string; label: string }[];
  dir: "rtl" | "ltr";
  /** The address of the home page, on the pages that don't have these sections themselves. */
  home?: string;
}

/** The section being read: the last one that has passed a line a third of the way down the screen. */
export function sectionInView(items: Sections["items"]) {
  const sections = items.map(({ id }) => document.getElementById(id)).filter((section) => section !== null);
  const passed = sections.filter((section) => section.getBoundingClientRect().top <= window.innerHeight / 3);
  // At the very end it is always the last one. On a tall screen the end shows several short ones. Then it is the one the visitor asked for.
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const asked = sections.find((section) => `#${section.id}` === window.location.hash && section.getBoundingClientRect().top >= 0);
  return ((atEnd ? (asked ?? sections.at(-1)) : passed.at(-1)) ?? sections[0]).id;
}

/** The links to the sections on large screens, with the one being read marked. Smaller screens have Menu.tsx. */
export function SectionBar({ label, items, dir, home }: Sections) {
  const [current, setCurrent] = useState(home ? "" : items[0].id);
  const [scrolled, setScrolled] = useState(Boolean(home));

  useEffect(() => {
    if (home) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // Next.js ignores Back to an entry without a state, and links inside the page make such entries.
      if (!window.history.state) window.history.replaceState(null, "", window.location.href);
      setCurrent(sectionInView(items));
      // The header is see-through until here. On a short laptop the first words reach it soon after.
      setScrolled(window.scrollY > 16);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    onScroll();
    // A second press on the same link gives no hashchange.
    window.addEventListener("hashchange", onScroll);
    window.addEventListener("popstate", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("popstate", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items, home]);

  return (
    <nav aria-label={label} dir={dir} className={styles.sections} data-scrolled={scrolled}>
      <ul>
        {items.map(({ id, label: name }) => (
          <li key={id}>
            {/* Inside the page a plain link, which also moves the keyboard focus to the section. */}
            {home ? (
              <Link href={`${home}#${id}`}>{name}</Link>
            ) : (
              <a href={`#${id}`} aria-current={id === current ? "location" : undefined}>
                {name}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
