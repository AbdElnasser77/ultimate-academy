export type Locale = "ar" | "en";

export type LevelId = "start" | "improve" | "compete" | "oneToOne";
/** What the booking form can be set to. */
export type BookingLevel = LevelId | "unsure";
export type AgeId = "6-9" | "10-13" | "14-17" | "18+";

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
    /** The bar at the bottom of the screen on phones. Short words only. */
    bar: { guide: string; session: string; parents: string; faq: string; book: string };
    book: string;
    open: string;
    close: string;
    switchTo: { href: string; label: string; lang: Locale };
  };
  /** Shown in several places. Switched on and off in src/config/site.ts. */
  ministry: { text: string; reference: string };
  hero: {
    /** One entry per line. */
    title: string[];
    lead: string;
    guide: string;
    book: string;
    factsLabel: string;
    facts: { value: string; label: string }[];
  };
  guide: {
    title: string;
    lead: string;
    ageQuestion: string;
    ages: { id: AgeId; label: string; /** What matters most at this age. */ note: string }[];
    levelQuestion: string;
    options: { id: LevelId; label: string }[];
    resultLabel: string;
    workLabel: string;
    noteLabel: string;
    book: string;
    change: string;
    /** Shown before both questions are answered. */
    waiting: string;
  };
  session: {
    title: string;
    lead: string;
    unit: string;
    stages: { from: number; to: number; name: string; body: string }[];
  };
  levels: {
    title: string;
    lead: string;
    forLabel: string;
    workLabel: string;
    formatLabel: string;
    items: { id: LevelId; name: string; for: string; body: string; work: string[]; format: string; cta: string }[];
  };
  skills: {
    title: string;
    lead: string;
    /** From the attack back to the goalkeeper. `number` is the shirt number. */
    lines: { name: string; skills: { number: number; name: string; body: string }[] }[];
    movesTitle: string;
    movesLead: string;
    playstation: string;
    xbox: string;
    hold: string;
    press: string;
    moves: {
      name: string;
      idea: string;
      playstation: { hold?: string; press: "cross" | "circle" | "triangle"; name: string };
      xbox: { hold?: string; press: string };
    }[];
  };
  parents: {
    title: string;
    lead: string;
    offTitle: string;
    off: { name: string; body: string }[];
    onTitle: string;
    on: { name: string; body: string }[];
    note: string;
  };
  steps: { title: string; lead: string; items: { name: string; body: string }[] };
  details: {
    title: string;
    rows: { label: string; value: string }[];
    /** Rows that appear once their value is filled in in src/config/site.ts. */
    location: string;
    map: string;
    hours: string;
    price: string;
    groupSize: string;
    /** Shown while some of them are missing. */
    ask: { label: string; value: string };
    whatsapp: string;
  };
  faq: { title: string; groups: { name: string; items: { q: string; a: string }[] }[] };
  booking: {
    title: string;
    lead: string;
    name: string;
    namePlaceholder: string;
    nameError: string;
    player: string;
    playerPlaceholder: string;
    age: string;
    level: string;
    unsure: string;
    note: string;
    notePlaceholder: string;
    optional: string;
    submit: string;
    opened: string;
    privacy: string;
    message: { greeting: string; name: string; player: string; age: string; level: string; note: string };
    quick: string;
  };
  share: { button: string; copied: string; text: string };
  footer: { tagline: string; store: string; links: string; rights: string; disclaimer: string };
  notFound: { title: string; body: string; home: string };
}
