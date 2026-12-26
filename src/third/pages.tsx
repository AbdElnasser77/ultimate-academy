import { notFound } from "next/navigation";
import { Booking } from "./Booking";
import { Fresh } from "./Fresh";
import { Page } from "./Page";
import styles from "./Shell.module.css";
import { Waitlist } from "./Waitlist";
import type { Words } from "./content";
import { settings } from "./settings";

export function JoinPage({ words }: { words: Words }) {
  const { form, waitlist, programs, base, back } = words;
  return (
    <Page words={words} path="/join" title={waitlist.title} lead={waitlist.lead}>
      <Fresh>
        <Waitlist form={form} waitlist={waitlist} programs={programs.items} home={{ href: base, label: back }} />
      </Fresh>
    </Page>
  );
}

/** Only there while `preview` is on in ./settings.ts. */
export function BookPage({ words }: { words: Words }) {
  if (!settings.preview) notFound();
  const { booking, form, programs } = words;
  return (
    <Page words={words} path="/book" title={booking.title} lead={booking.notice}>
      <Fresh>
        <Booking booking={booking} form={form} programs={programs} />
      </Fresh>
    </Page>
  );
}

export function PoliciesPage({ words }: { words: Words }) {
  const { policies } = words;
  return (
    <Page words={words} path="/policies" title={policies.title} lead={policies.draft}>
      <div className={styles.policies}>
        {policies.sections.map(({ id, title, body }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            {body.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        ))}
      </div>
    </Page>
  );
}
