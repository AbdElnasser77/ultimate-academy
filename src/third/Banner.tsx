"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./Landing.module.css";
import type { Words } from "./content";

/**
 * In the order of `hero.photos` in ./content.ts. The first one fills the banner, the others stand at its right side.
 * A clip has no sound and plays over its own first picture. Make it a second longer than `seconds`.
 */
const slides = [
  { photo: "/photos/arena.webp", clip: "" },
  { photo: "/photos/hero-play.webp", clip: "/video/hero-play.mp4" },
  { photo: "/photos/hero-win.webp", clip: "/video/hero-win.mp4" },
];
const seconds = 8;

/** Only loads once it is its turn. Until it plays, or if the browser refuses, the picture below it shows. */
function Clip({ src, current, playing }: { src: string; current: boolean; playing: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    if (current && !playing) return clip.pause();
    if (!current) {
      // Keeps moving while it fades out, and starts from the beginning next time.
      const faded = setTimeout(() => {
        clip.pause();
        clip.currentTime = 0;
      }, 900);
      return () => clearTimeout(faded);
    }
    clip.muted = true;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const view = new IntersectionObserver(([banner]) => {
      if (banner.isIntersecting && !calm.matches) clip.play().catch(() => {});
      else clip.pause();
    });
    // Observing again reports again. Chrome pauses clips in pages it puts to sleep and does not resume them.
    const check = () => {
      view.unobserve(clip);
      view.observe(clip);
    };
    check();
    calm.addEventListener("change", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      view.disconnect();
      calm.removeEventListener("change", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [current, playing]);

  // Also when the visitor goes to another page: this one stays in the background.
  useEffect(() => {
    const clip = video.current;
    return () => clip?.pause();
  }, []);

  return (
    <video
      ref={video}
      src={src}
      data-started={started}
      onPlaying={() => setStarted(true)}
      preload="none"
      muted
      loop
      playsInline
      disablePictureInPicture
      aria-hidden="true"
    />
  );
}

/** The slides fade in place behind the words, which stay. `foot` stands in the last row, beside the slide buttons. */
export function Banner({ hero, foot, children }: { hero: Words["hero"]; foot: ReactNode; children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  // A visitor who picks a slide keeps it. If it is a clip, that goes on playing.
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (!playing || picked) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!calm.matches && !document.hidden) setCurrent((index) => (index + 1) % slides.length);
    }, seconds * 1000);
    return () => clearInterval(timer);
  }, [playing, picked]);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.photos}>
        {slides.map(({ photo, clip }, index) => (
          <div key={photo} data-current={index === current} aria-hidden={index !== current}>
            {/* On phones the first picture is cropped to about half its width, so it needs more than 100vw. */}
            <Image
              src={photo}
              alt={hero.photos[index]}
              fill
              quality={80}
              {...(index === 0
                ? { sizes: "(min-width: 60rem) max(100vw, 78rem), 190vw", preload: true, fetchPriority: "high" }
                : { sizes: "(min-width: 60rem) 65vw, 150vw", fetchPriority: "low" })}
            />
            {clip && <Clip src={clip} current={index === current} playing={playing} />}
          </div>
        ))}
      </div>

      <div className={`wrap ${styles.heroText}`}>
        {children}
        <div className={styles.foot}>
          {foot}
          <div className={styles.controls} role="group" aria-label={hero.controls}>
            {slides.map(({ photo, clip }, index) => (
              <button
                key={photo}
                type="button"
                aria-label={`${hero.slide} ${index + 1}`}
                aria-current={index === current}
                onClick={() => {
                  setCurrent(index);
                  setPicked(true);
                  setPlaying(Boolean(clip));
                }}
              >
                <span />
              </button>
            ))}
            <button
              type="button"
              className={styles.pause}
              aria-label={playing ? hero.pause : hero.play}
              onClick={() => {
                setPlaying(!playing);
                if (!playing) setPicked(false);
              }}
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d={playing ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z" : "M4 2l10 6-10 6z"} />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
