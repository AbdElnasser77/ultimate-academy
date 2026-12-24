"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { BookingLevel, Content, LevelId } from "@/first/content/types";
import { LEVEL_EVENT, PLAYER_EVENT } from "@/first/lib/booking-events";
import { MOTION_OK, gsap, useGSAP } from "@/first/lib/gsap";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import styles from "./Booking.module.css";

export function Booking({ content }: { content: Content["booking"] }) {
  const [level, setLevel] = useState<BookingLevel>("unsure");
  const [player, setPlayer] = useState("");
  const [nameMissing, setNameMissing] = useState(false);
  const [opened, setOpened] = useState(false);
  const nameField = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const choose = (event: Event) => setLevel((event as CustomEvent<LevelId>).detail);
    const meet = (event: Event) => setPlayer((event as CustomEvent<string>).detail);
    window.addEventListener(LEVEL_EVENT, choose);
    window.addEventListener(PLAYER_EVENT, meet);
    return () => {
      window.removeEventListener(LEVEL_EVENT, choose);
      window.removeEventListener(PLAYER_EVENT, meet);
    };
  }, []);

  // The hand reaches in as the section arrives.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-reach]", {
          yPercent: 16,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: 0.6 },
        });
      });
    },
    { scope: root },
  );

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    if (!text("name")) {
      setNameMissing(true);
      nameField.current?.focus();
      return;
    }
    const { message, ages, levels } = content;
    const age = ages.find((a) => a.value === text("age"));
    const note = text("note");
    const lines = [
      message.greeting,
      "",
      `${message.name}: ${text("name")}`,
      ...(text("player") ? [`${message.player}: ${text("player")}`] : []),
      ...(age ? [`${message.age}: ${age.label}`] : []),
      `${message.level}: ${levels.find((l) => l.id === text("level"))?.label}`,
      ...(note ? [`${message.note}: ${note}`] : []),
    ];
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener");
    setOpened(true);
  };

  return (
    <section ref={root} id="book" className={styles.section} aria-labelledby="book-title">
      <div className={styles.photo}>
        <Image
          data-reach
          src="/photos/your-turn.webp"
          alt={content.imageAlt}
          width={1700}
          height={1887}
          sizes="(min-width: 62rem) 55vw, 100vw"
        />
      </div>
      <div className={`wrap ${styles.layout}`}>
        <h2 id="book-title">{content.title}</h2>

        {/* method="dialog" makes the browser's own submit do nothing. If someone presses the
            button before the script has loaded, names and ages never end up in the address bar. */}
        <form method="dialog" className={styles.form} onSubmit={submit} noValidate>
          <p className={styles.lead}>{content.lead}</p>
          <div className={styles.field}>
            <label htmlFor="book-name">{content.name}</label>
            <input
              ref={nameField}
              id="book-name"
              name="name"
              autoComplete="name"
              placeholder={content.namePlaceholder}
              required
              aria-invalid={nameMissing}
              aria-describedby={nameMissing ? "book-name-error" : undefined}
              onChange={() => setNameMissing(false)}
            />
            <AnimatePresence initial={false}>
              {nameMissing && (
                <m.p
                  id="book-name-error"
                  className={styles.error}
                  role="alert"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  {content.nameError}
                </m.p>
              )}
            </AnimatePresence>
          </div>

          <div className={styles.field}>
            <label htmlFor="book-player">
              {content.player} <span className={styles.optional}>({content.optional})</span>
            </label>
            <input
              id="book-player"
              name="player"
              autoComplete="off"
              placeholder={content.playerPlaceholder}
              value={player}
              onChange={(event) => setPlayer(event.target.value)}
            />
          </div>

          <fieldset className={styles.field}>
            <legend>{content.age}</legend>
            <div className={styles.choices}>
              {content.ages.map((age) => (
                <label key={age.value}>
                  <input type="radio" name="age" value={age.value} />
                  <span>{age.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className={styles.field}>
            <legend>{content.level}</legend>
            <div className={styles.choices}>
              {content.levels.map((item) => (
                <label key={item.id}>
                  <input type="radio" name="level" value={item.id} checked={level === item.id} onChange={() => setLevel(item.id)} />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={styles.field}>
            <label htmlFor="book-note">
              {content.note} <span className={styles.optional}>({content.optional})</span>
            </label>
            <textarea id="book-note" name="note" rows={2} placeholder={content.notePlaceholder} />
          </div>

          <button type="submit" className={`button ${styles.submit}`}>
            <WhatsAppIcon />
            {content.submit}
          </button>
          <noscript>
            <a href={whatsappUrl(content.message.greeting)} className={`button ${styles.submit}`}>
              {content.submit}
            </a>
          </noscript>
          <p role="status" className={styles.opened}>
            {opened && content.opened}
          </p>
          <p className={styles.privacy}>{content.privacy}</p>
        </form>
      </div>
    </section>
  );
}
