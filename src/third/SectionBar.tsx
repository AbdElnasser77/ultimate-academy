"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./Shell.module.css";

interface Props {
  label: string;
  items: { id: string; label: string }[];
  dir: "rtl" | "ltr";
  /** The address of the home page, on the pages that don't have these sections themselves. */
  home?: string;
}

/** The links to the sections. Marks the one being read, and can be swiped sideways where they don't all fit. */
export function SectionBar({ label, items, dir, home }: Props) {
  const [current, setCurrent] = useState(home ? "" : items[0].id);
  const [scrolled, setScrolled] = useState(Boolean(home));
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (home) return;
    const sections = items.map(({ id }) => document.getElementById(id)).filter((section) => section !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      // Next.js ignores Back to an entry without a state, and links inside the page make such entries.
      if (!window.history.state) window.history.replaceState(null, "", window.location.href);
      // The section that has passed a line a third of the way down. At the very end it is always the last one.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter((section) => section.getBoundingClientRect().top <= window.innerHeight / 3);
      // On a tall screen the end shows several short sections. Then it is the one the visitor asked for.
      const asked = sections.find((section) => `#${section.id}` === window.location.hash && section.getBoundingClientRect().top >= 0);
      const section = atEnd ? (asked ?? sections.at(-1)) : passed.at(-1);
      setCurrent(section?.id ?? items[0].id);
      setScrolled(window.scrollY > 60);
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

  // Brings the marked link to the middle of the bar. Moves only the bar, never the page.
  useEffect(() => {
    const bar = list.current;
    const link = bar?.querySelector(`[href="#${current}"]`);
    if (!bar || !link) return;
    const outer = bar.getBoundingClientRect();
    const inner = link.getBoundingClientRect();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    bar.scrollBy({ left: inner.left + inner.width / 2 - outer.left - outer.width / 2, behavior: calm ? "instant" : "smooth" });
  }, [current]);

  return (
    <nav aria-label={label} dir={dir} className={styles.sections} data-scrolled={scrolled}>
      <ul ref={list}>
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
