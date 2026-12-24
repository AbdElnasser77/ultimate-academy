"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { Content } from "@/first/content/types";
import { MOTION_OK, ScrollTrigger, gsap } from "@/first/lib/gsap";
import { drawn, moves, sample } from "./drills";
import type { Face, Key, Move, Shoulder } from "./drills";
import styles from "./Lesson.module.css";

/** Where the buttons are in the photos, in percent: [x, y] in the wide crop, then in the tall one. */
const FACES: Record<Face, { wide: [number, number]; tall: [number, number] }> = {
  triangle: { wide: [78.6, 35.1], tall: [51.4, 35.1] },
  circle: { wide: [86.9, 55.1], tall: [70.1, 55.1] },
  cross: { wide: [78.7, 75.2], tall: [51.8, 75.2] },
  square: { wide: [70.4, 55.1], tall: [33.1, 55.1] },
};

/** Button numbers in the browser's standard gamepad layout. */
const PAD_FACES: Record<number, Face> = { 0: "cross", 1: "circle", 2: "square", 3: "triangle" };
const PAD_SHOULDERS: Record<number, Shoulder> = { 4: "L1", 5: "R1" };

type Phase = "watch" | "press" | "shoot" | "goal";
type Slip = "wrong" | "holdFirst" | null;

const line = (points: readonly Key[]) => `M${points.map(([, x, y]) => `${x} ${y}`).join("L")}`;

/** The ball rolls just ahead of the player, so it never covers the shirt number. */
function ballAt(move: Move, t: number) {
  const [x, y] = sample(move.ball, t);
  return `translate(${x + 24} ${y + 8})`;
}

/** Moves everything on the board to time `t`. Called on every frame, so it goes around React. */
function render(svg: SVGSVGElement, move: Move, t: number) {
  svg.querySelectorAll("[data-token]").forEach((el, i) => {
    el.setAttribute("transform", `translate(${sample(move.tokens[i].keys, t).join(" ")})`);
  });
  svg.querySelector("[data-ball]")?.setAttribute("transform", ballAt(move, t));
  svg.querySelectorAll("[data-line]").forEach((el, i) => {
    el.setAttribute("stroke-dashoffset", String(1 - drawn(move.lines[i], t)));
  });
}

export function Lesson({ content }: { content: Content["lesson"] }) {
  const [index, setIndex] = useState(0);
  const [take, setTake] = useState(0);
  const [phase, setPhase] = useState<Phase>("press");
  const [held, setHeld] = useState<Shoulder | null>(null);
  const [slip, setSlip] = useState<Slip>(null);
  const [scored, setScored] = useState<readonly string[]>([]);
  const root = useRef<HTMLElement>(null);
  const board = useRef<SVGSVGElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  const drill = content.drills[index];
  const move = moves[drill.id];

  const left = content.drills.findIndex((d) => !scored.includes(d.id));
  const nextIndex = left === -1 ? (index + 1) % content.drills.length : left;
  const finished = phase === "goal" && left === -1;

  const play = (from: number, to: number, onUpdate?: (t: number) => void, onDone?: () => void) => {
    const svg = board.current;
    if (!svg) return;
    const clock = { t: from };
    tween.current?.kill();
    render(svg, move, from);
    tween.current = gsap.to(clock, {
      t: to,
      duration: matchMedia(MOTION_OK).matches ? (to - from) * move.duration : 0,
      ease: "none",
      onUpdate: () => {
        render(svg, move, clock.t);
        onUpdate?.(clock.t);
      },
      onComplete: onDone,
    });
  };

  const start = (i: number) => {
    setIndex(i);
    setTake((n) => n + 1);
    setPhase("watch");
    setHeld(null);
    setSlip(null);
  };

  // Plays the run-up whenever a move is chosen. `take` 0 is the still picture the page arrives with.
  const runUp = useEffectEvent(() => {
    if (take > 0) play(0, move.freeze, undefined, () => setPhase("press"));
  });
  useEffect(() => runUp(), [index, take]);

  // The first move starts by itself when the board comes into view.
  const firstLook = useEffectEvent(() => {
    if (take === 0) start(0);
  });
  useEffect(() => {
    if (!matchMedia(MOTION_OK).matches) return;
    const trigger = ScrollTrigger.create({
      trigger: board.current,
      start: "top 75%",
      once: true,
      onEnter: () => firstLook(),
    });
    return () => trigger.kill();
  }, []);
  useEffect(() => () => void tween.current?.kill(), []);

  const shoot = () => {
    setPhase("shoot");
    setSlip(null);
    const inTheNet = move.ball[move.ball.length - 1][0];
    let counted = false;
    const count = () => {
      if (counted) return;
      counted = true;
      setPhase("goal");
      setHeld(null);
      setScored((ids) => (ids.includes(drill.id) ? ids : [...ids, drill.id]));
      rumble();
    };
    play(move.freeze, 1, (t) => t >= inTheNet && count(), count);
  };

  const pressFace = (face: Face, holding = held) => {
    if (phase !== "press") return;
    if (face !== move.press) setSlip("wrong");
    else if (move.hold && holding !== move.hold) setSlip("holdFirst");
    else shoot();
  };

  const pressShoulder = (shoulder: Shoulder) => {
    if (phase !== "press") return;
    setSlip(shoulder === move.hold ? null : "wrong");
    setHeld((current) => (shoulder !== move.hold || current === shoulder ? null : shoulder));
  };

  // A real controller works too.
  const onPad = useEffectEvent((pad: Gamepad, pressed: number[]) => {
    const down = Object.keys(PAD_SHOULDERS).map(Number).find((i) => pad.buttons[i]?.pressed);
    const holding = down === undefined ? null : PAD_SHOULDERS[down];
    if (phase === "press" && holding !== held && (!holding || holding === move.hold)) setHeld(holding);
    for (const i of pressed) {
      if (phase === "goal" && i === 0) start(nextIndex);
      else if (PAD_FACES[i]) pressFace(PAD_FACES[i], holding);
    }
  });

  useEffect(() => {
    let frame = 0;
    let before: boolean[] = [];
    const tick = () => {
      const pad = navigator.getGamepads().find((p) => p?.connected);
      const box = root.current?.getBoundingClientRect();
      if (pad && box && box.top < innerHeight / 2 && box.bottom > innerHeight / 2) {
        const now = pad.buttons.map((b) => b.pressed);
        const pressed = now.flatMap((on, i) => (on && !before[i] ? [i] : []));
        if (now.some((on, i) => on !== Boolean(before[i]))) onPad(pad, pressed);
        before = now;
      }
      frame = requestAnimationFrame(tick);
    };
    const connect = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    const disconnect = () => cancelAnimationFrame(frame);
    window.addEventListener("gamepadconnected", connect);
    window.addEventListener("gamepaddisconnected", disconnect);
    return () => {
      disconnect();
      window.removeEventListener("gamepadconnected", connect);
      window.removeEventListener("gamepaddisconnected", disconnect);
    };
  }, []);

  const status =
    phase === "watch" || phase === "shoot"
      ? content.watch
      : phase === "goal"
        ? finished
          ? content.done
          : content.goalLine
        : slip === "wrong"
          ? content.wrong
          : slip === "holdFirst"
            ? content.holdFirst.replace("{key}", move.hold ?? "")
            : held
              ? content.held.replace("{key}", held)
              : "";

  const lit = phase === "press";

  return (
    <section ref={root} id="lesson" className={styles.section} aria-labelledby="lesson-title">
      <div className={styles.head}>
        <h2 id="lesson-title">{content.title}</h2>
        <p className="lead">{content.lead}</p>
        <p className={styles.gamepad}>{content.gamepad}</p>
      </div>

      <div className={styles.tabs} role="group" aria-label={content.tabsLabel}>
        {content.drills.map((item, i) => (
          <button key={item.id} type="button" aria-pressed={i === index} onClick={() => start(i)}>
            {item.name}
          </button>
        ))}
      </div>

      <div className={styles.screen}>
        <svg ref={board} viewBox="0 -33 1200 666" preserveAspectRatio="xMidYMid slice" role="img" aria-label={drill.description}>
          <rect y="-40" width="1200" height="680" className={styles.turf} />
          {[0, 2, 4].map((i) => (
            <rect key={i} x={i * 200} y="-40" width="200" height="680" className={styles.mown} />
          ))}
          <g className={styles.markings}>
            <path d="M-10 0H1150V600H-10M1150 130H960V470H1150M1150 215H1070V385H1150M960 230A90 90 0 0 0 960 370" />
            <path d="M1150 245H1190V355H1150" />
          </g>
          <g key={drill.id}>
            {move.lines.map((l, i) => (
              <path
                key={i}
                data-line
                data-kind={l.kind}
                d={line(l.d)}
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - drawn(l, move.freeze)}
                className={styles.line}
              />
            ))}
            {move.tokens.map((token) => (
              <g
                key={token.id}
                data-token
                className={styles[token.team]}
                transform={`translate(${sample(token.keys, move.freeze).join(" ")})`}
              >
                <circle r="38" />
                {token.number && (
                  <text textAnchor="middle" dy="0.36em">
                    {token.number}
                  </text>
                )}
              </g>
            ))}
            <circle data-ball r="16" className={styles.ball} transform={ballAt(move, move.freeze)} />
          </g>
        </svg>
        {phase === "goal" && (
          <p className={`display ${styles.goal}`} aria-hidden="true">
            <span>{content.goal}</span>
          </p>
        )}
      </div>

      <div className={styles.coach}>
        {phase !== "goal" && (
          <>
            <p className={styles.idea}>{drill.idea}</p>
            <p className={styles.press}>
              {drill.press} <span>({drill.xbox})</span>
            </p>
          </>
        )}
        <p role="status" className={styles.status} data-slip={slip !== null} data-goal={phase === "goal"}>
          {phase === "goal" && <span className="srOnly">{content.goal} </span>}
          {status}
        </p>
        {phase === "goal" && (
          <div className={styles.after}>
            {finished ? (
              <a href="#book" className="button onRed">
                {content.book}
              </a>
            ) : (
              <button type="button" className="button onRed" onClick={() => start(nextIndex)}>
                {content.next}
              </button>
            )}
            <button type="button" className="textLink" onClick={() => start(index)}>
              {content.again}
            </button>
          </div>
        )}
      </div>

      <div className={styles.pad} role="group" aria-label={content.controller}>
        <picture>
          <source media="(min-width: 48rem)" srcSet="/photos/lesson-wide.webp" width={2010} height={810} />
          {/* Two crops of one photo, so the browser picks. next/image can't switch crops. */}
          <img src="/photos/lesson-tall.webp" alt="" width={900} height={810} loading="lazy" decoding="async" />
        </picture>
        {(["L1", "R1"] as const).map((key) => (
          <button
            key={key}
            type="button"
            className={styles.shoulder}
            data-key={key}
            data-lit={lit && move.hold === key && held !== key}
            aria-pressed={held === key}
            onClick={() => pressShoulder(key)}
          >
            {key}
          </button>
        ))}
        {(Object.keys(FACES) as Face[]).map((face) => (
          <button
            key={face}
            type="button"
            className={styles.face}
            data-lit={lit && move.press === face && (!move.hold || held === move.hold)}
            aria-label={content.buttons[face]}
            style={
              {
                "--wx": `${FACES[face].wide[0]}%`,
                "--wy": `${FACES[face].wide[1]}%`,
                "--tx": `${FACES[face].tall[0]}%`,
                "--ty": `${FACES[face].tall[1]}%`,
              } as React.CSSProperties
            }
            onClick={() => pressFace(face)}
          />
        ))}
      </div>
    </section>
  );
}

/** A short buzz in the player's hands, on controllers that can. */
function rumble() {
  if (!matchMedia(MOTION_OK).matches || !("getGamepads" in navigator)) return;
  for (const pad of navigator.getGamepads()) {
    pad?.vibrationActuator?.playEffect("dual-rumble", { duration: 260, strongMagnitude: 0.7, weakMagnitude: 0.5 }).catch(() => {});
  }
}
