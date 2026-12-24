"use client";

import { useRef } from "react";
import type { Content } from "@/first/content/types";
import { MOTION_OK, gsap, useGSAP } from "@/first/lib/gsap";
import styles from "./Lineup.module.css";

export function Lineup({ content }: { content: Content["lineup"] }) {
  const root = useRef<HTMLElement>(null);

  // The pitch is drawn, then the players walk out from the halfway line to their positions.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const pitch = root.current!.querySelector("[data-pitch]")!;
        const box = pitch.getBoundingClientRect();
        const middle = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
        gsap
          .timeline({ scrollTrigger: { trigger: pitch, start: "top 70%", once: true } })
          .from("[data-mark]", { drawSVG: "50% 50%", duration: 1.1, ease: "power2.inOut", stagger: 0.08 })
          .from(
            "[data-player]",
            {
              x: (_, el: Element) => {
                const r = el.getBoundingClientRect();
                return middle.x - (r.left + r.width / 2);
              },
              y: (_, el: Element) => {
                const r = el.getBoundingClientRect();
                return (middle.y - (r.top + r.height / 2)) * 0.35;
              },
              opacity: 0,
              duration: 1,
              ease: "power3.out",
              stagger: 0.045,
            },
            0.45,
          );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={styles.section} aria-labelledby="lineup-title">
      <div className={`wrap ${styles.head}`}>
        <h2 id="lineup-title">{content.title}</h2>
        <p className="lead">{content.lead}</p>
      </div>
      <div className={styles.pitch} data-pitch>
        <svg className={styles.wide} viewBox="0 0 1600 800" preserveAspectRatio="none" aria-hidden="true">
          <Marks d={["M10 10H1590V790H10Z", "M800 10V790", "M10 276H290V524H10", "M1590 276H1310V524H1590"]} />
          <ellipse data-mark cx="800" cy="400" rx="120" ry="120" />
        </svg>
        <svg className={styles.tall} viewBox="0 0 400 640" preserveAspectRatio="none" aria-hidden="true">
          <Marks d={["M4 4H396V636H4Z", "M4 320H396", "M126 4V122H274V4", "M126 636V518H274V636"]} />
          <ellipse data-mark cx="200" cy="320" rx="58" ry="58" />
        </svg>
        <ol className={styles.lines}>
          {content.lines.map((group) => (
            <li key={group.name} className={styles.line}>
              <h3 className="srOnly">{group.name}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill.number} data-player className={styles.player}>
                    <span className="display" aria-hidden="true">
                      {skill.number}
                    </span>
                    <b>{skill.name}</b>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const Marks = ({ d }: { d: string[] }) => d.map((path) => <path key={path} data-mark d={path} />);
