"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import styles from "./Landing.module.css";
import type { Words } from "./content";

const middle = (element: Element) => {
  const { left, width } = element.getBoundingClientRect();
  return left + width / 2;
};

/** The visitor chooses who they are and sees what fits them, without leaving the page. */
export function Audience({ groups, label }: { groups: Words["audience"]["groups"]; label: string }) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  /** On phones the row of choices is wider than the screen: the chosen one moves to its middle. The page stays still. */
  const choose = (index: number) => {
    setCurrent(index);
    const row = tabs.current;
    if (row) row.scrollBy({ left: middle(row.querySelectorAll("button")[index]) - middle(row) });
  };

  const onKey = (event: KeyboardEvent) => {
    // Alt and an arrow is the browser's own Back.
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const forwards = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
    const backwards = forwards === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
    const last = groups.length - 1;
    const next = { [forwards]: current === last ? 0 : current + 1, [backwards]: current === 0 ? last : current - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs.current?.querySelectorAll("button")[next].focus();
    choose(next);
  };

  return (
    <>
      <div ref={tabs} className={styles.tabs} role="tablist" aria-label={label} onKeyDown={onKey}>
        {groups.map((group, index) => (
          <button
            key={group.id}
            type="button"
            role="tab"
            id={`tab-${group.id}`}
            aria-controls={`panel-${group.id}`}
            aria-selected={index === current}
            tabIndex={index === current ? 0 : -1}
            onClick={() => choose(index)}
          >
            {group.name}
          </button>
        ))}
      </div>
      {/* All in one place, so the page below doesn't move when the choice changes. */}
      <div className={styles.panels}>
        {groups.map((group, index) => (
          <div
            key={group.id}
            role="tabpanel"
            id={`panel-${group.id}`}
            aria-labelledby={`tab-${group.id}`}
            className={styles.panel}
            data-current={index === current}
          >
            <div>
              <h3>{group.title}</h3>
              <p>{group.body}</p>
              <ul className={styles.points}>
                {group.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a href={group.action.href} className="button outline">
                {group.action.label}
              </a>
            </div>
            <div className={`${styles.photo} ${styles.groupPhoto}`} data-group={group.id}>
              <Image src={`/third/${group.id}.webp`} alt="" fill sizes="(min-width: 60rem) 45vw, 100vw" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
