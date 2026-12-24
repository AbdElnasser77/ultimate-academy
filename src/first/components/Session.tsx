"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Content } from "@/first/content/types";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/first/lib/gsap";
import styles from "./Session.module.css";

export function Session({ content }: { content: Content["session"] }) {
  const root = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const { stages } = content;

  // The clock runs with the scroll, and the hand comes down to put the controller away at half-time.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 62rem)`, () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-stage]", root.current);
        const hand = root.current!.querySelector("[data-hand]");
        const list = rows[0].parentElement!;
        const halfTime = stages.findIndex((s) => s.from === 30);
        const middle = (row: HTMLElement) => row.offsetTop + row.offsetHeight / 2;

        ScrollTrigger.create({
          trigger: list,
          start: "top 50%",
          end: "bottom 50%",
          onUpdate: ({ progress }) => {
            const y = progress * list.offsetHeight;
            const i = rows.findLastIndex((row) => y >= row.offsetTop);
            const row = rows[Math.max(i, 0)];
            const from = stages[Math.max(i, 0)].from;
            const to = stages[i + 1]?.from ?? 60;
            const minute = from + (to - from) * Math.min(1, (y - row.offsetTop) / row.offsetHeight);
            clock.current!.textContent = String(Math.max(0, Math.round(minute))).padStart(2, "0");
            rows.forEach((r, n) => r.toggleAttribute("data-now", n === i));
          },
        });

        const share = middle(rows[halfTime]) / list.offsetHeight;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: list, start: "top 50%", end: "bottom 50%", scrub: 0.5 },
          })
          .fromTo(hand, { yPercent: -78 }, { yPercent: 0, duration: share, ease: "power2.out" })
          .to(hand, { yPercent: -64, duration: 1 - share, ease: "power2.in" });

        return () => {
          clock.current!.textContent = "60";
          rows.forEach((r) => r.removeAttribute("data-now"));
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={styles.section} aria-labelledby="session-title">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.head}>
          <h2 id="session-title">{content.title}</h2>
          <p className="lead">{content.lead}</p>
        </div>
        <div className={styles.stage}>
          <div className={styles.sticky}>
            <p className={`display ${styles.clock}`} aria-hidden="true">
              <span ref={clock}>60</span>
              <small>{content.unit}</small>
            </p>
            <div data-hand className={styles.hand}>
              <Image
                src="/photos/hand-half-time.webp"
                alt={content.imageAlt}
                width={1480}
                height={2500}
                sizes="(min-width: 62rem) 34vw, 62vw"
              />
            </div>
          </div>
        </div>
        <ol className={styles.list}>
          {stages.map((stage) => (
            <li key={stage.from} data-stage className={styles.item}>
              <span className={styles.minute}>
                <span dir="ltr">{stage.from}′</span>
              </span>
              <h3>{stage.name}</h3>
              <p>{stage.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
