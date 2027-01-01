/**
 * What the academy still has to supply. Everything else the site says is in ./content.ts.
 * Empty entries show as marked empty places while `preview` is on, and disappear from the page when it is off.
 */

type Both = { ar: string; en: string };

export interface Coach {
  name: Both;
  /** A file in public/photos, for example "/photos/coach-1.webp". */
  photo: string;
  speciality: Both;
  experience: Both;
  /** Only what can be proven. */
  achievements: Both;
}

export interface News {
  kind: "news" | "event";
  title: Both;
  date: Both;
  /** Details, or sign-up once it is open. Leave empty until then. */
  link: string;
}

/** Leave a value empty until the package is approved. The page then says it will be announced. */
interface Package {
  price: string;
  sessions: string;
  minutes: string;
}

const none: Package = { price: "", sessions: "", minutes: "" };

export const settings = {
  /**
   * On: marked empty places, the walk-through of booking and payment (/book), and forms that only pretend
   * to send. Search engines are kept out. Off: none of that, and the forms refuse to send until ./send.ts is connected.
   */
  preview: true,

  /** A video file, for example "/video/academy.mp4". It only loads when a visitor presses the button. */
  video: "",

  /**
   * The federation's place in the banner. Fill it in only once the approval is there in writing:
   * the logo is a file in public/brand.
   */
  partner: { approved: false, logo: "", text: { ar: "", en: "" } as Both },

  coaches: [] as Coach[],
  news: [] as News[],

  /** Price in dirhams, number of sessions, minutes per session. */
  packages: { single: none, monthly: none },

  email: "",
  instagram: "",
};
