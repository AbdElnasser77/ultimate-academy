"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { site } from "@/config/site";
import type { Content } from "@/first/content/types";
import { announcePlayer } from "@/first/lib/booking-events";
import { whatsappUrl } from "@/lib/whatsapp";
import { isArabic, shirtName, stillName, tidyName } from "./shirt/print";
import type { Shirt } from "./shirt/scene";
import styles from "./Hero.module.css";

const LONGEST_NAME = 40;

/** The moving shirt is an extra. Slow devices, data savers and people who prefer less motion keep the still. */
function canMove() {
  const { connection, deviceMemory = 4 } = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  return !matchMedia("(prefers-reduced-motion: reduce)").matches && !connection?.saveData && deviceMemory >= 2;
}

function nameStyle(name: string) {
  const { size, stretch, base } = stillName(name);
  return { "--size": size.toFixed(4), "--base": base.toFixed(4), fontStretch: `${stretch}%` } as CSSProperties;
}

export function Hero({
  content,
  ministry,
  question,
  rtl,
}: {
  content: Content["hero"];
  ministry: string;
  question: string;
  rtl: boolean;
}) {
  const { names } = content;
  const [typed, setTyped] = useState("");
  const [turn, setTurn] = useState(0);
  const [live, setLive] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const controller = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const book = useRef<HTMLAnchorElement>(null);
  const shirt = useRef<Shirt | null>(null);

  const player = tidyName(typed);
  const script = player ? (isArabic(player) ? "ar" : "en") : undefined;
  const printed = shirtName(typed) || names[turn];
  const latest = useRef({ printed, typing: false });

  // Once the page has settled, the still is swapped for the same shirt in motion.
  useEffect(() => {
    if (!canMove()) return;
    const stop = new AbortController();
    const { signal } = stop;
    let hung: Shirt | null = null;
    const giveUp = () => {
      hung?.destroy();
      hung = shirt.current = null;
      if (!signal.aborted) setLive(false);
    };

    const start = async () => {
      const { hangShirt } = await import("./shirt/scene");
      if (signal.aborted || !canvas.current || !frame.current || !hero.current) return;
      const css = getComputedStyle(document.documentElement);
      const own = css.getPropertyValue("--font");
      hung = await hangShirt({
        canvas: canvas.current,
        frame: frame.current,
        hero: hero.current,
        controller: controller.current,
        rtl,
        fonts: { latin: own, arabic: css.getPropertyValue("--font-names") || own },
        name: latest.current.printed,
        signal,
        onFail: giveUp,
      });
      if (signal.aborted) return hung.destroy();
      shirt.current = hung;
      hung.setName(latest.current.printed, "type");
      setLive(true);
    };

    let idle = 0;
    const whenIdle = () => {
      const go = () => void start().catch(giveUp);
      // Safari has no idle callback.
      idle = "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 300, undefined);
    };
    // After the light has come on, so nothing competes with it.
    const timer = setTimeout(() => {
      if (document.readyState === "complete") whenIdle();
      else window.addEventListener("load", whenIdle, { once: true, signal });
    }, 900);

    return () => {
      stop.abort();
      clearTimeout(timer);
      if ("cancelIdleCallback" in window) cancelIdleCallback(idle);
      else clearTimeout(idle);
      hung?.destroy();
      shirt.current = null;
    };
  }, [rtl]);

  useEffect(() => {
    latest.current.printed = printed;
    shirt.current?.setName(printed, latest.current.typing ? "type" : "write");
  }, [printed]);

  // Until someone types, a few names take their turn. The last one stays on.
  useEffect(() => {
    if (!live || typed || turn >= names.length - 1) return;
    const timer = setTimeout(() => {
      latest.current.typing = false;
      setTurn(turn + 1);
    }, 1900);
    return () => clearTimeout(timer);
  }, [live, typed, turn, names.length]);

  const change = (value: string) => {
    latest.current.typing = Boolean(tidyName(value));
    setTyped(value);
    announcePlayer(tidyName(value));
  };

  /** On phones the keyboard hides most of the page, so the shirt comes down to meet the field. */
  const meet = (on: boolean) => {
    const root = hero.current;
    if (!root || !copy.current || !field.current) return;
    if (!on) return root.removeAttribute("data-typing");
    const drop = field.current.getBoundingClientRect().top - copy.current.getBoundingClientRect().top;
    root.style.setProperty("--drop", `${Math.round(drop)}px`);
    root.setAttribute("data-typing", "");
  };

  return (
    <section
      ref={hero}
      id="top"
      className={styles.hero}
      data-live={live || undefined}
      aria-labelledby="hero-title"
    >
      <div className={styles.back} aria-hidden="true">
        <div className={styles.peg}>
          <div className={styles.wall} />
          <div ref={controller} className={styles.controller}>
            <Image src="/hero/controller.webp" alt="" width={615} height={1897} sizes="15vw" quality={80} />
          </div>
          <div className={styles.cast} />
        </div>
      </div>

      <div className={styles.front} aria-hidden="true">
        <div className={styles.peg}>
          <div className={styles.shirt}>
            {["unlit", "lit"].map((state) => (
              <Image
                key={state}
                src="/hero/still.webp"
                alt=""
                width={1008}
                height={1176}
                sizes="(min-width: 48rem) and (min-aspect-ratio: 1 / 1) 60vw, 140vw"
                quality={80}
                preload={state === "lit"}
                loading="eager"
                fetchPriority="high"
                className={styles[state]}
              />
            ))}
            <span className={styles.print} lang={isArabic(printed) ? "ar" : "en"} style={nameStyle(printed)}>
              {printed}
            </span>
          </div>
        </div>
      </div>

      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />

      {/* Tapping the shirt starts typing. The field itself is the control, so this is only a shortcut. */}
      <div className={styles.touch} aria-hidden="true">
        <div className={styles.peg}>
          <div ref={frame} className={styles.frame} onClick={() => field.current?.focus()} />
        </div>
      </div>

      <div className={`wrap ${styles.layout}`}>
        <div ref={copy} className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            {content.title.map((line, i) => (
              <span key={line} style={{ animationDelay: `${i * 60}ms` }}>
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className={styles.lead}>
            <strong>{content.what}</strong> {content.who}
          </p>

          <div className={styles.kit}>
            <label className={styles.name}>
              <span>{content.player}</span>
              <input
                ref={field}
                value={typed}
                maxLength={LONGEST_NAME}
                placeholder={content.playerPlaceholder}
                autoComplete="off"
                autoCapitalize="words"
                spellCheck={false}
                enterKeyHint="go"
                dir={typed ? "auto" : undefined}
                lang={script}
                onChange={(event) => change(event.target.value)}
                onFocus={() => meet(true)}
                onBlur={() => meet(false)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
                  event.currentTarget.blur();
                  book.current?.click();
                }}
              />
            </label>
            <a ref={book} href="#book" className={styles.book}>
              <b>{content.book}</b>
              <small data-on={Boolean(player)}>
                <span>
                  {content.bookFor.split("{name}")[0]}
                  <bdi lang={script}>{player}</bdi>
                </span>
              </small>
            </a>
          </div>

          <div className={styles.more}>
            <a href={whatsappUrl(question)} target="_blank" rel="noopener" className="textLink">
              {content.whatsapp}
            </a>
            {site.accreditation.show && <p>{ministry}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
