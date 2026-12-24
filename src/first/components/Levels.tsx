"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useState } from "react";
import type { Content, LevelId } from "@/first/content/types";
import { announceLevel } from "@/first/lib/booking-events";
import start from "../../../public/photos/start.webp";
import squad from "../../../public/photos/squad.webp";
import compete from "../../../public/photos/compete.webp";
import oneToOne from "../../../public/photos/one-to-one.webp";
import styles from "./Levels.module.css";

const PHOTOS: Record<LevelId, StaticImageData> = { start, improve: squad, compete, oneToOne };

/** Four photos side by side. The chosen one opens up. On phones they are simply all open. */
export function Levels({ content }: { content: Content["levels"] }) {
  const [open, setOpen] = useState<LevelId>("start");

  return (
    <section id="levels" className={styles.section} aria-labelledby="levels-title">
      <div className={`wrap ${styles.head}`}>
        <h2 id="levels-title">{content.title}</h2>
        <p className="lead">{content.lead}</p>
      </div>
      <ul className={styles.strips}>
        {content.items.map((level) => {
          const active = open === level.id;
          return (
            <m.li
              key={level.id}
              className={styles.strip}
              data-open={active}
              initial={false}
              animate={{ "--grow": active ? 3.4 : 1 } as never}
              transition={{ type: "spring", stiffness: 170, damping: 26 }}
              onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(level.id)}
            >
              <div className={styles.photo}>
                <Image
                  src={PHOTOS[level.id]}
                  alt={level.alt}
                  placeholder="blur"
                  sizes="(min-width: 62rem) 54vw, 100vw"
                  data-level={level.id}
                />
              </div>
              <h3>
                <span className={styles.plain}>{level.name}</span>
                <button
                  type="button"
                  className={styles.opener}
                  aria-expanded={active}
                  aria-controls={`level-${level.id}`}
                  onClick={() => setOpen(level.id)}
                >
                  {level.name}
                </button>
              </h3>
              <div id={`level-${level.id}`} className={styles.body}>
                <p>{level.body}</p>
                <a href="#book" className="button" onClick={() => announceLevel(level.id)}>
                  {level.cta}
                </a>
              </div>
            </m.li>
          );
        })}
      </ul>
    </section>
  );
}
