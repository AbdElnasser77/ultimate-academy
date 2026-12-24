"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Content } from "@/first/content/types";
import { ScrollTrigger, gsap, useGSAP } from "@/first/lib/gsap";
import styles from "./Rules.module.css";

export function Rules({ content }: { content: Content["rules"] }) {
  const root = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(0);

  // The card in the photo names the rule you are reading.
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-rule]", root.current).forEach((rule, i) => {
        ScrollTrigger.create({
          trigger: rule,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: ({ isActive }) => isActive && setShown(i),
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="rules" className={styles.section} aria-labelledby="rules-title">
      <div className={styles.photo}>
        <div className={styles.frame}>
          <Image
            src="/photos/red-card.webp"
            alt={content.imageAlt}
            width={1400}
            height={1867}
            sizes="(min-width: 62rem) 60vw, 100vw"
          />
          <div className={styles.card} aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={shown}
                className="display"
                initial={{ opacity: 0, y: "35%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "-25%" }}
                transition={{ duration: 0.18 }}
              >
                {content.off[shown].card}
              </m.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className={styles.text}>
        <h2 id="rules-title">{content.title}</h2>
        <p className="lead">{content.lead}</p>
        <ul className={styles.off}>
          {content.off.map((rule, i) => (
            <li key={rule.name} data-rule onPointerEnter={() => setShown(i)}>
              <h3>{rule.name}</h3>
              <p>{rule.body}</p>
            </li>
          ))}
        </ul>
        <p className={styles.onTitle}>{content.onTitle}</p>
        <ul className={styles.on}>
          {content.on.map((rule) => (
            <li key={rule.name}>
              <h3>{rule.name}</h3>
              <p>{rule.body}</p>
            </li>
          ))}
        </ul>
        <p className={styles.note}>{content.note}</p>
      </div>
    </section>
  );
}
