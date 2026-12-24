"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/config/site";
import type { Content } from "@/content/types";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./Hero.module.css";

export function Hero({ content, ministry, question }: { content: Content["hero"]; ministry: string; question: string }) {
  const root = useRef<HTMLElement>(null);

  // The entrance is CSS, so it starts with the first paint. Scrolling then lifts the controller away.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
          })
          .to("[data-hand]", { yPercent: -17, scale: 1.06 }, 0)
          .to("[data-line]", { yPercent: (i) => 26 - i * 14 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.layout}`}>
        <h1 id="hero-title" className={styles.title}>
          {content.title.map((line, i) => (
            <span key={line} data-line className={styles.line}>
              <span style={{ animationDelay: `${i * 90}ms` }}>{line}</span>{" "}
            </span>
          ))}
        </h1>

        <div className={styles.copy}>
          <p className="lead">{content.lead}</p>
          <div className={styles.actions}>
            <a href="#book" className="button">
              {content.book}
            </a>
            <a href={whatsappUrl(question)} target="_blank" rel="noopener" className="textLink">
              {content.whatsapp}
            </a>
          </div>
          {site.accreditation.show && <p className={styles.ministry}>{ministry}</p>}
        </div>
      </div>

      <div data-hand className={styles.hand}>
        <Image
          src="/photos/hand-hero.webp"
          alt={content.imageAlt}
          width={1230}
          height={1193}
          sizes="(min-width: 48rem) and (min-aspect-ratio: 1 / 1) 46vw, 112vw"
          quality={80}
          preload
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
