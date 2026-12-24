import { DesignSwitch } from "@/components/DesignSwitch";
import type { Content } from "@/first/content/types";
import { Booking } from "./Booking";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Lesson } from "./Lesson";
import { Levels } from "./Levels";
import { Lineup } from "./Lineup";
import { Ministry } from "./Ministry";
import { MotionRoot } from "./MotionRoot";
import { Rules } from "./Rules";
import { Session } from "./Session";

export function Landing({ content }: { content: Content }) {
  return (
    <MotionRoot>
      <a href="#main" className="skip">
        {content.skip}
      </a>
      <DesignSwitch current={1} locale={content.locale} />
      <Header nav={content.nav} brand={content.brand} brandWord={content.brandWord} />
      <main id="main" tabIndex={-1}>
        <Hero
          content={content.hero}
          ministry={content.ministry.text}
          question={content.booking.quick}
          rtl={content.dir === "rtl"}
        />
        <Lesson content={content.lesson} />
        <Lineup content={content.lineup} />
        <Levels content={content.levels} />
        <Session content={content.session} />
        <Rules content={content.rules} />
        <Ministry content={content.ministry} />
        <Faq content={content.faq} />
        <Booking content={content.booking} />
      </main>
      <Footer content={content.footer} nav={content.nav} brand={content.brand} ministry={content.ministry.text} />
    </MotionRoot>
  );
}
