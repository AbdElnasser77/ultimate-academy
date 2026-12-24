import Image from "next/image";
import { site } from "@/config/site";
import type { Content } from "@/content/types";
import { whatsappUrl } from "@/lib/whatsapp";
import { ContactForm } from "./ContactForm";
import { DesignSwitch } from "./DesignSwitch";
import { HeroCarousel } from "./HeroCarousel";
import styles from "./Landing.module.css";

/** The whole page. Its words are in src/content, its settings in src/config/site.ts. */
export function Landing({ content }: { content: Content }) {
  const { about, contact, faq, footer, hero, hour, ministry, nav, offer, locale } = content;
  const { accreditation } = site;

  const facts = [
    ...about.facts,
    { label: about.groupSize, value: site.groupSize[locale] },
    { label: about.price, value: site.price[locale] },
  ].filter((fact) => fact.value);

  return (
    <>
      <a href="#main" className="skip">
        {content.skip}
      </a>

      <DesignSwitch current={2} locale={locale} />

      <header className={`wrap ${styles.header}`}>
        {/* "M7 Academy" in English, "أكاديمية ام سفن" in Arabic: the word and the mark swap places. */}
        <p className={styles.brand}>
          {locale === "ar" && <span>{content.brandWord}</span>}
          <Image src="/brand/m7-monogram.svg" alt="M7" width={459} height={112} unoptimized loading="eager" />
          {locale === "en" && <span>{content.brandWord}</span>}
        </p>
        <nav aria-label={nav.label}>
          <ul>
            {nav.items.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {/* A plain link: each language has its own root layout, so the page loads fresh. */}
        <a href={nav.switchTo.href} lang={nav.switchTo.lang} hrefLang={nav.switchTo.lang} className={styles.language}>
          {nav.switchTo.label}
        </a>
      </header>

      <main id="main" tabIndex={-1}>
        <HeroCarousel hero={hero}>
          {accreditation.show && (
            <p className={styles.ministry}>
              {/* The pole is always on the left, also in Arabic, so the flag must not be mirrored. */}
              <svg viewBox="0 0 12 6" aria-hidden="true">
                <path fill="#00843d" d="M0 0h12v2H0z" />
                <path fill="#fff" d="M0 2h12v2H0z" />
                <path fill="#000" d="M0 4h12v2H0z" />
                <path fill="#c8102e" d="M0 0h3v6H0z" />
              </svg>
              <span>
                {ministry.text}
                {accreditation.reference && ` (${ministry.reference}: ${accreditation.reference})`}
              </span>
            </p>
          )}
        </HeroCarousel>

        <section id="about" className={`wrap ${styles.about}`} aria-labelledby="about-title">
          <div>
            <h2 id="about-title">{about.title}</h2>
            <p className={styles.statement}>{about.lead}</p>
            {about.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <dl className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Image src="/photos/about-red.webp" alt={about.photoAlt} width={1400} height={1789} sizes="(min-width: 60rem) 42vw, 100vw" />
        </section>

        <section id="offer" className={`wrap ${styles.offer}`} aria-labelledby="offer-title">
          <div className={styles.head}>
            <h2 id="offer-title">{offer.title}</h2>
            <p className="lead">
              {offer.lead} <a href="#contact">{offer.trial}</a>
            </p>
          </div>
          <ul>
            {offer.items.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.for}</p>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.hour} aria-labelledby="hour-title">
          <div className="wrap">
            <div className={styles.head}>
              <h2 id="hour-title">{hour.title}</h2>
              <p className="lead">{hour.lead}</p>
            </div>
            <ol>
              {hour.stages.map(({ from, to, name, body, rest }) => (
                <li key={from}>
                  <p className={styles.minutes}>
                    {hour.minutes.replace("{from}", String(from)).replace("{to}", String(to))}
                  </p>
                  <h3>{name}</h3>
                  <p>{body}</p>
                  <div className={styles.track} aria-hidden="true">
                    <span
                      data-rest={rest}
                      style={{ insetInlineStart: `${from / 0.6}%`, inlineSize: `${(to - from) / 0.6}%` }}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className={`wrap ${styles.faq}`} aria-labelledby="faq-title">
          <div>
            <h2 id="faq-title">{faq.title}</h2>
            <p>{faq.lead}</p>
            <a href={whatsappUrl(contact.whatsapp.question)} target="_blank" rel="noopener" className="link">
              {faq.ask}
            </a>
          </div>
          <div>
            {faq.items.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <div className="wrap">
            <div>
              <h2 id="contact-title">{contact.title}</h2>
              <p className="lead">{contact.lead}</p>
              {(site.location[locale] || site.hours[locale]) && (
                <dl>
                  {site.location[locale] && (
                    <div>
                      <dt>{contact.location}</dt>
                      <dd>
                        {site.location[locale]}{" "}
                        {site.map && (
                          <a href={site.map} target="_blank" rel="noopener">
                            {contact.map}
                          </a>
                        )}
                      </dd>
                    </div>
                  )}
                  {site.hours[locale] && (
                    <div>
                      <dt>{contact.hours}</dt>
                      <dd>{site.hours[locale]}</dd>
                    </div>
                  )}
                </dl>
              )}
            </div>
            <ContactForm content={contact} />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className="wrap">
          <p>
            © {content.brand}. {footer.rights}
            {site.storeUrl && (
              <>
                {" "}
                <a href={site.storeUrl}>{footer.store}</a>
              </>
            )}
          </p>
          <p>
            {footer.disclaimer} {footer.photos}
          </p>
        </div>
      </footer>
    </>
  );
}
