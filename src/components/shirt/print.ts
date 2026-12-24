/**
 * What is printed on the shirt: the 7 from the M7 mark, and a name above it.
 * Positions are in metres on the cloth, measured from the high point of the shoulders.
 */
export const NAME = { x: -0.2, y: -0.165, w: 0.4, h: 0.125, W: 2048, H: 640 };
export const NUMBER = { x: -0.21, y: -0.442, w: 0.42, h: 0.28, W: 1536, H: 1024 };

const FILM = "#f6f5f2";
/** Canvas pixels in a metre of cloth. */
const METRE = NAME.W / NAME.w;
/** Letter height in canvas pixels, and where Latin letters stand. */
const TYPE = { latin: 440, base: 538, arabic: 0.08 * METRE };
/** Arabic ink stays between the yoke seam and a line just above the 7, however tall its letters or deep its tails. */
const AIR = { top: -0.056, foot: -0.1555 };
const ROOM = NAME.W * 0.9;
const CURVE = 0.0265;
const LONGEST = 16;
/** Words that belong to the one after them, so a shortened name never ends on one. */
const JOINERS = /^(عبد|بن|ابن|بنت|آل|ال|أبو|ابو|أم|abdul|abdel|abd|bin|ibn|bint|al|el|abu|umm|van|de|la)$/i;

export const isArabic = (text: string) => /[\u0600-\u06ff\u0750-\u077f]/.test(text);

/** Letters, marks and the few signs that names use. */
export const tidyName = (text: string) =>
  text
    .replace(/[^\p{L}\p{M}\s'’.-]/gu, "")
    .replace(/\s+/g, " ")
    .trim();

/** As much of a long name as fits on a shirt, cut between words. */
export function shirtName(text: string) {
  const name = tidyName(text);
  if ([...name].length <= LONGEST) return name;
  const words = name.split(" ");
  const kept: string[] = [];
  for (const word of words) {
    if (kept.length && [...kept, word].join(" ").length > LONGEST) break;
    kept.push(word);
  }
  while (kept.length > 1 && JOINERS.test(kept[kept.length - 1])) kept.pop();
  return kept.join(" ");
}

type Point = [number, number];

export function drawNumber() {
  const canvas = document.createElement("canvas");
  canvas.width = NUMBER.W;
  canvas.height = NUMBER.H;
  const g = canvas.getContext("2d")!;
  const metre = NUMBER.W / NUMBER.w;
  const unit = 0.00157 * metre;
  const left = NUMBER.W / 2 + 0.005 * metre - ((234 + 459) / 2) * unit;
  const top = 0.01 * metre;
  const foot = 136;

  const shard = (points: Point[], fill: string) => {
    g.beginPath();
    points.forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](left + x * unit, top + y * unit));
    g.closePath();
    g.fillStyle = fill;
    g.fill();
  };

  // The mark's own cuts, with a longer stem.
  shard([[268, 0], [424, 0], [424 - foot, foot], [373 - foot, foot], [339, 34], [234, 34]], FILM);
  shard([[440.5, 0], [459, 0], [415, 44], [396.5, 44]], "#0a8a43");
  shard([[393, 47.5], [411.5, 47.5], [367.5, 91.5], [349, 91.5]], FILM);
  shard([[345.5, 95], [364, 95], [323, foot], [304.5, foot]], "#17151a");
  return canvas;
}

/** One repeat of the jersey knit as a grey tile: 12 by 14 staggered eyelets, lit from the upper right like the shirt. */
export const KNIT_SIZE = 256;
export function drawKnit() {
  const grey = new Uint8Array(KNIT_SIZE * KNIT_SIZE);
  let seed = 5;
  // The same cloth on every visit.
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const eyelets = Array.from({ length: 12 * 14 }, random);
  const yarns = Array.from({ length: KNIT_SIZE }, random);
  const unit = (x: number) => Math.min(1, Math.max(0, x));
  for (let j = 0; j < KNIT_SIZE; j++) {
    for (let i = 0; i < KNIT_SIZE; i++) {
      const y = (j / KNIT_SIZE) * 14;
      const row = Math.floor(y);
      const x = (i / KNIT_SIZE) * 12 + (row & 1) * 0.5;
      const column = Math.floor(x) % 12;
      // Millimetres from the middle of the eyelet.
      const dx = (x - Math.floor(x) - 0.5) * 4.2;
      const dy = (y - row - 0.5) * 3.6;
      const away = Math.hypot(dx, dy * 1.12);
      const near = 1 - unit((away - 0.35) / 0.75);
      const hole = near * near * (3 - 2 * near);
      const rim = Math.exp(-(((away - 1.05) / 0.42) ** 2));
      const loop = Math.sin(((i / KNIT_SIZE) * 48 + 0.28 * Math.abs((((j / KNIT_SIZE) * 64) % 1) - 0.5) * 4) * 2 * Math.PI);
      grey[j * KNIT_SIZE + i] =
        255 *
        unit(
          0.55 -
            0.36 * hole -
            (0.15 * rim * (dx * 0.75 + dy * 0.66)) / Math.max(away, 0.2) +
            0.03 * loop +
            0.05 * (eyelets[row * 12 + column] - 0.5) +
            0.035 * (yarns[j] - 0.5),
        );
    }
  }
  return grey;
}

export interface Printed {
  /** Where the last letter is, 0 to 1 across the canvas. */
  last: [number, number];
  /** Where each letter ends, in reading order, starting with the edge the name starts from. */
  ends: number[];
  rtl: boolean;
}

export interface Fonts {
  latin: string;
  arabic: string;
}

const STRETCHES = ["expanded", "semi-expanded", "normal", "semi-condensed", "condensed", "extra-condensed"];
/** The same in percent, and how much of its widest width a letter keeps. */
const WIDTHS = [[125, 1], [112.5, 0.91], [100, 0.83], [87.5, 0.74], [75, 0.66], [62.5, 0.56]] as const;

/**
 * Where and how large the name goes on the still shirt, close to what drawName does with real
 * measurements. The page is written on a server, which can't measure letters.
 */
export function stillName(name: string) {
  const arabic = isArabic(name);
  const size = arabic ? TYPE.arabic : TYPE.latin;
  const letters = [...name.toUpperCase()];
  const wide = arabic
    ? letters.length * 0.56
    : letters.reduce((sum, letter) => sum + (/[I'’. ]/.test(letter) ? 0.42 : /[MW]/.test(letter) ? 1.16 : /[EFJKLST]/.test(letter) ? 0.88 : 1), 0);
  const room = ROOM / size;
  const [stretch, keeps] = arabic ? [100, 1] : (WIDTHS.find(([, kept]) => wide * kept <= room) ?? WIDTHS[WIDTHS.length - 1]);
  const shrunk = (size / METRE) * Math.min(1, room / (wide * keeps));
  return {
    size: shrunk,
    stretch,
    /** From the shoulders down. The picture shows it lower than the flat cloth does, because the back curves away. */
    base: CURVE + (arabic ? -AIR.foot - shrunk * 0.33 : TYPE.base / METRE - NAME.y - NAME.h),
  };
}

export function nameFont(name: string, fonts: Fonts, size = 60, stretch = "expanded") {
  return isArabic(name) ? `800 ${size}px ${fonts.arabic}` : `900 ${stretch} ${size}px ${fonts.latin}`;
}

/** Prints a name as wide as the shoulders allow. Long Latin names get narrower letters before smaller ones. */
export function drawName(canvas: HTMLCanvasElement, name: string, fonts: Fonts): Printed {
  const g = canvas.getContext("2d")!;
  const { W, H } = NAME;
  const rtl = isArabic(name);
  const text = rtl ? name : name.toLocaleUpperCase("en");
  const room = ROOM;
  let size = rtl ? TYPE.arabic : TYPE.latin;
  let base = TYPE.base;
  let squeeze = 1;
  let width = 0;

  g.clearRect(0, 0, W, H);
  g.direction = rtl ? "rtl" : "ltr";
  g.textAlign = "left";
  g.textBaseline = "alphabetic";

  const fits = (stretch: string) => {
    g.font = nameFont(name, fonts, size, stretch);
    g.letterSpacing = rtl ? "0px" : `${size * 0.012}px`;
    width = g.measureText(text).width;
    return width <= room;
  };

  if (rtl) {
    if (!fits("normal")) {
      size *= room / width;
      fits("normal");
    }
    const ink = () => {
      const { actualBoundingBoxAscent: up, actualBoundingBoxDescent: down } = g.measureText(text);
      return [up, Math.max(down, size * 0.33)];
    };
    let [up, down] = ink();
    const air = (AIR.top - AIR.foot) * METRE;
    if (up + down > air) {
      size *= air / (up + down);
      fits("normal");
      [up, down] = ink();
    }
    base = (NAME.y + NAME.h - AIR.foot) * METRE - down;
  } else if (!STRETCHES.some(fits)) {
    squeeze = room / width;
    if (squeeze < 0.8) {
      size *= squeeze / 0.8;
      fits("extra-condensed");
      squeeze = Math.min(1, room / width);
    }
  }

  const printed = width * squeeze;
  const start = (W - printed) / 2;
  g.save();
  g.translate(start, base);
  g.scale(squeeze, 1);
  g.fillStyle = FILM;
  g.fillText(text, 0, 0);
  g.restore();

  const letters = [...text];
  const upTo = (count: number) => g.measureText(letters.slice(0, count).join("")).width * squeeze;
  const at = (x: number) => (rtl ? start + printed - x : start + x) / W;
  const ends = [at(0), ...letters.map((_, i) => at(upTo(i + 1)))];
  const edges = [ends[ends.length - 1], ends[ends.length - 2] ?? ends[0]];
  return { last: [Math.min(...edges) - 0.01, Math.max(...edges) + 0.01], ends, rtl };
}
