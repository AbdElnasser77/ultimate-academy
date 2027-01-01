"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { sectionInView } from "./SectionBar";
import type { Sections } from "./SectionBar";
import styles from "./Shell.module.css";

interface Props extends Sections {
  open: string;
  close: string;
  /** The logo beside the close button, and what stands below the links. */
  brand: ReactNode;
  children: ReactNode;
}

/** The sections on phones and tablets: a button that opens them over the whole screen. */
export function Menu({ label, items, dir, home, open, close, brand, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState("");
  const shut = () => dialog.current?.close();

  // Next.js keeps the page a visitor leaves. An open menu there would block the page they go to.
  // Safari keeps it too, exactly as it was, and shows it again on Back.
  useLayoutEffect(() => {
    const menu = dialog.current;
    const hide = () => menu?.close();
    window.addEventListener("pagehide", hide);
    window.addEventListener("popstate", hide);
    return () => {
      window.removeEventListener("pagehide", hide);
      window.removeEventListener("popstate", hide);
      hide();
    };
  }, []);

  return (
    <>
      <button
        type="button"
        className={styles.menuButton}
        aria-label={open}
        aria-haspopup="dialog"
        onClick={() => {
          if (!home) setCurrent(sectionInView(items));
          dialog.current?.showModal();
          // Otherwise Safari frames the close button after every tap.
          dialog.current?.focus({ preventScroll: true });
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 6h20M2 12h20M2 18h20" fill="none" stroke="currentColor" strokeWidth="2.25" />
        </svg>
      </button>
      <dialog ref={dialog} tabIndex={-1} className={styles.menu} aria-label={label}>
        <div className={styles.menuTop}>
          {brand}
          <button type="button" className={styles.menuButton} aria-label={close} onClick={shut}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4l16 16M20 4L4 20" fill="none" stroke="currentColor" strokeWidth="2.25" />
            </svg>
          </button>
        </div>
        <nav aria-label={label} dir={dir}>
          <ul>
            {items.map(({ id, label: name }) => (
              <li key={id}>
                {home ? (
                  <Link href={`${home}#${id}`} onClick={shut}>
                    {name}
                  </Link>
                ) : (
                  <a href={`#${id}`} aria-current={id === current ? "location" : undefined} onClick={shut}>
                    {name}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.menuEnd} dir={dir}>
          {children}
        </div>
      </dialog>
    </>
  );
}
