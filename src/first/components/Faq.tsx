"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import type { Content } from "@/first/content/types";
import styles from "./Faq.module.css";

export function Faq({ content }: { content: Content["faq"] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={`wrap ${styles.layout}`}>
        <h2 id="faq-title">{content.title}</h2>
        <ul>
          {content.items.map((item, i) => (
            <li key={item.q} className={styles.item}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {item.q}
                  <span className={styles.sign} aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-${i}`}>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <m.div
                      className={styles.answer}
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 32 }}
                    >
                      <p>{item.a}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
              {open !== i && (
                <noscript>
                  <p className={styles.plain}>{item.a}</p>
                </noscript>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
