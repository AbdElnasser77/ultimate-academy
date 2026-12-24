export type Locale = "ar" | "en";

/** Write "EA FC" in the text files as "EA\u00a0FC", so it never splits over two lines. */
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
    /** What the menu button on phones does, for screen readers. */
    open: string;
    close: string;
    items: { href: string; label: string }[];
    switchTo: { href: string; label: string; lang: Locale };
  };
  /** Switched on and off in src/config/site.ts. */
  ministry: { text: string; reference: string };
  hero: {
    /** The first slide's title is the page's main heading. */
    slides: { title: string; lead: string; photoAlt: string }[];
    book: string;
    offer: string;
    /** Read out by screen readers. */
    controls: string;
    pause: string;
    play: string;
  };
  about: {
    title: string;
    lead: string;
    body: string[];
    photoAlt: string;
    facts: { label: string; value: string }[];
    /** Rows that appear once their value is filled in in src/config/site.ts. */
    groupSize: string;
    price: string;
  };
  offer: {
    title: string;
    lead: string;
    /** Follows the lead as a link to the contact form. */
    trial: string;
    /** `for` says who it suits, `body` says what they work on. */
    items: { name: string; for: string; body: string }[];
  };
  hour: {
    title: string;
    lead: string;
    /** {from} and {to} are filled in with the minutes of each stage. */
    minutes: string;
    /** From minute 0 to 60. `rest` marks the break in the chart. */
    stages: { from: number; to: number; name: string; body: string; rest?: true }[];
  };
  faq: { title: string; lead: string; ask: string; items: { q: string; a: string }[] };
  contact: {
    title: string;
    lead: string;
    name: string;
    nameError: string;
    age: string;
    agePick: string;
    ages: string[];
    message: string;
    messagePlaceholder: string;
    optional: string;
    submit: string;
    /** Shown after sending, with `openAgain` as a link in case nothing opened. */
    opened: string;
    openAgain: string;
    privacy: string;
    /** Rows that appear once their value is filled in in src/config/site.ts. */
    location: string;
    map: string;
    hours: string;
    /** The message that arrives on WhatsApp. */
    whatsapp: { greeting: string; name: string; age: string; question: string };
  };
  footer: { store: string; rights: string; disclaimer: string; photos: string };
  notFound: { title: string; body: string; home: string };
}
