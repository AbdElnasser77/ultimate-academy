"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import type { PointerEvent, ReactNode } from "react";
import type { Content } from "@/content/types";
import styles from "./Landing.module.css";

/** One photo per slide, in the order of `hero.slides` in src/content. */
const photos = ["/photos/hero-red.webp", "/photos/parents-red.webp", "/photos/levels-red.webp"];

const never = () => () => {};
const onZoom = (changed: () => void) => {
  const view = window.visualViewport;
  view?.addEventListener("resize", changed);
  return () => view?.removeEventListener("resize", changed);
};

/**
 * The slides fade in place. The current slide's line fills up, and when it is full the next slide shows,
 * so the pace is set in Landing.module.css (`.line`). Choosing a slide or swiping stops that.
 *
 * Every slide's words stay in the page for screen readers, which can read all three without the buttons.
 */
export function HeroCarousel({ hero, children }: { hero: Content["hero"]; children: ReactNode }) {
  const { slides } = hero;
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const started = useRef<{ x: number; y: number } | null>(null);
  // The line only starts filling once the script is here to notice that it is full.
  const ready = useSyncExternalStore(never, () => true, () => false);
  // While the page is pinch-zoomed, one finger moves the view: no swiping, and no change while reading.
  const zoomed = useSyncExternalStore(onZoom, () => (window.visualViewport?.scale ?? 1) > 1.01, () => false);

  const move = (step: number) => setCurrent((index) => (index + step + slides.length) % slides.length);

  const swipe = (event: PointerEvent<HTMLElement>) => {
    const from = started.current;
    started.current = null;
    if (!from) return;
    const x = event.clientX - from.x;
    if (Math.abs(x) < 40 || Math.abs(x) < Math.abs(event.clientY - from.y)) return;
    const forwards = document.documentElement.dir === "rtl" ? x > 0 : x < 0;
    setPlaying(false);
    move(forwards ? 1 : -1);
  };

  return (
    <section
      className={styles.hero}
      data-playing={ready && playing && !zoomed}
      style={zoomed ? { touchAction: "auto" } : undefined}
      onPointerDown={(event) => {
        started.current = event.pointerType === "mouse" ? null : { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={swipe}
    >
      <div className={styles.heroPhotos}>
        {slides.map((slide, index) => (
          // On phones the photo is taller than it is wide on screen, so it needs more than 100vw.
          <Image
            key={slide.title}
            src={photos[index]}
            alt={slide.photoAlt}
            fill
            sizes="(min-width: 48rem) 100vw, 648px"
            quality={80}
            data-current={index === current}
            {...(index === 0 ? { preload: true, fetchPriority: "high" } : { fetchPriority: "low" })}
          />
        ))}
      </div>

      <div className={`wrap ${styles.heroText}`}>
        {slides.map((slide, index) => {
          const Title = index === 0 ? "h1" : "h2";
          return (
            <div key={slide.title} className={styles.slide} data-current={index === current}>
              <Title>{slide.title}</Title>
              <p className="lead">{slide.lead}</p>
            </div>
          );
        })}

        <p className={styles.actions}>
          <a href="#contact" className="button">
            {hero.book}
          </a>
          <a href="#offer" className="link">
            {hero.offer}
          </a>
        </p>

        <div className={styles.foot}>
          <div className={styles.controls} role="group" aria-label={hero.controls}>
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                aria-label={slide.title}
                aria-current={index === current}
                onClick={() => {
                  setPlaying(false);
                  setCurrent(index);
                }}
              >
                <span className={styles.line} onAnimationEnd={() => move(1)} />
              </button>
            ))}
            <button
              type="button"
              className={styles.pause}
              aria-label={playing ? hero.pause : hero.play}
              onClick={() => setPlaying(!playing)}
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d={playing ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z" : "M4 2l10 6-10 6z"} />
              </svg>
            </button>
          </div>

          {children}
        </div>
      </div>
    </section>
  );
}
