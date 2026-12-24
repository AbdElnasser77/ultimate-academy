export type Locale = "ar" | "en";

export type DrillId = "oneTwo" | "through" | "finesse";
export type LevelId = "start" | "improve" | "compete" | "oneToOne";
/** What the booking form can be set to. */
export type BookingLevel = LevelId | "unsure";

export interface Drill {
  id: DrillId;
  name: string;
  /** The coach's one sentence. */
  idea: string;
  /** Which buttons to press on the PlayStation controller in the photo. */
  press: string;
  xbox: string;
  /** Read out by screen readers in place of the animation. */
  description: string;
}

/** Write "EA FC" in the text files as "EA\\u00a0FC", so it never splits over two lines. */
export interface Content {
  locale: Locale;
  dir: "rtl" | "ltr";
  meta: { title: string; description: string };
  brand: string;
  /** Set next to the M7 mark in the header. */
  brandWord: string;
  skip: string;
  nav: {
    label: string;
    items: { href: string; label: string }[];
    book: string;
    open: string;
    close: string;
    switchTo: { href: string; label: string; lang: Locale };
  };
  /** Shown in several places. Switched on and off in src/config/site.ts. */
  ministry: { text: string; reference: string };
  hero: {
    /** One entry per line on wide screens. */
    title: string[];
    /** What the academy is. Set in bold, because the picture only says football. */
    what: string;
    who: string;
    player: string;
    playerPlaceholder: string;
    /** Printed on the shirt one after the other until someone types. The last one stays. */
    names: string[];
    book: string;
    /** Second line of the button once there is a name. */
    bookFor: string;
    whatsapp: string;
  };
  lesson: {
    title: string;
    lead: string;
    tabsLabel: string;
    controller: string;
    buttons: { cross: string; circle: string; triangle: string; square: string };
    gamepad: string;
    watch: string;
    held: string;
    holdFirst: string;
    wrong: string;
    goal: string;
    goalLine: string;
    next: string;
    again: string;
    done: string;
    book: string;
    drills: Drill[];
  };
  lineup: {
    title: string;
    lead: string;
    /** From the goalkeeper forwards. `number` is the shirt number. */
    lines: { name: string; skills: { number: number; name: string }[] }[];
  };
  levels: {
    title: string;
    lead: string;
    items: { id: LevelId; name: string; body: string; cta: string; alt: string }[];
  };
  session: {
    title: string;
    lead: string;
    unit: string;
    imageAlt: string;
    stages: { from: number; name: string; body: string }[];
  };
  rules: {
    title: string;
    lead: string;
    imageAlt: string;
    /** `card` is the short version printed on the red card in the photo. */
    off: { name: string; card: string; body: string }[];
    onTitle: string;
    on: { name: string; body: string }[];
    note: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  booking: {
    title: string;
    lead: string;
    imageAlt: string;
    name: string;
    namePlaceholder: string;
    nameError: string;
    player: string;
    playerPlaceholder: string;
    age: string;
    ages: { value: string; label: string }[];
    level: string;
    levels: { id: BookingLevel; label: string }[];
    note: string;
    notePlaceholder: string;
    optional: string;
    submit: string;
    opened: string;
    privacy: string;
    message: { greeting: string; name: string; player: string; age: string; level: string; note: string };
    quick: string;
  };
  footer: {
    tagline: string;
    store: string;
    links: string;
    rights: string;
    disclaimer: string;
    photos: string;
  };
  notFound: { title: string; body: string; home: string };
}
