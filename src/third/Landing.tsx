import Image from "next/image";
import Link from "next/link";
import { DesignSwitch } from "@/components/DesignSwitch";
import { whatsappUrl } from "@/lib/whatsapp";
import { Audience } from "./Audience";
import { Banner } from "./Banner";
import { Cooperation } from "./Cooperation";
import { Footer } from "./Footer";
import { Fresh } from "./Fresh";
import { Header } from "./Header";
import styles from "./Landing.module.css";
import { VideoButton } from "./VideoButton";
import type { Words } from "./content";
import { settings } from "./settings";

/** Target, chart, trophy: one for each of `hero.pillars`. */
const icons = [
  <g key="target" fill="none" stroke="currentColor" strokeWidth="2.5">
    <circle cx="16" cy="16" r="11" />
    <circle cx="16" cy="16" r="5" />
    <path d="M16 1v8M16 23v8M1 16h8M23 16h8" />
  </g>,
  <path key="chart" d="M3 27h26v3H3zM4 19h5v6H4zM11 14h5v11h-5zM18 9h5v16h-5zM25 3h5v22h-5z" />,
  <path
    key="trophy"
    d="M9 3h14v3h6v4c0 4-3 7-7 7.5A7 7 0 0 1 18 20.7V25h4v4H10v-4h4v-4.3A7 7 0 0 1 10 17.5C6 17 3 14 3 10V6h6zM6 9v1c0 2 1 3.5 2.9 4.2L9 9zM23 9v5.2C25 13.5 26 12 26 10V9z"
  />,
];

const programPhotos = { single: "/photos/football-red.webp", monthly: "/photos/levels-red.webp" };

/**
 * The home page of the third design: ten sections in the order of the academy's brief. Its words are in ./content.ts,
 * what the academy still has to supply in ./settings.ts.
 */
export function Landing({ words }: { words: Words }) {
  const { about, audience, base, coaches, faq, hero, journey, join, locale, news, partners, programs, vision } = words;
  const { preview, partner, packages } = settings;

  // Without entries these two are only there in the preview.
  const empty = { coaches: !settings.coaches.length, news: !settings.news.length };

  return (
    <>
      <a href="#main" className="skip">
        {words.skip}
      </a>

      <DesignSwitch current={3} locale={locale} />
      <Header words={words} />

      <main id="main" tabIndex={-1}>
        <Banner
          hero={hero}
          foot={
            <>
              <ol className={styles.pillars}>
                {hero.pillars.map((pillar, index) => (
                  <li key={pillar}>
                    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                      {icons[index]}
                    </svg>
                    <p>
                      <b aria-hidden="true">0{index + 1}</b>
                      {pillar}
                    </p>
                  </li>
                ))}
              </ol>
              {partner.approved ? (
                <p className={styles.partner}>
                  {partner.logo && <Image src={partner.logo} alt="" width={160} height={80} unoptimized />}
                  {partner.text[locale]}
                </p>
              ) : (
                preview && <p className={`${styles.partner} ${styles.pending}`}>{hero.partner}</p>
              )}
            </>
          }
        >
          <div>
            <p className={styles.kicker}>{hero.kicker}</p>
            <h1>
              <span>{hero.title.first}</span>{" "}
              <span>
                {hero.title.second} <em>{hero.title.accent}</em>
              </span>
            </h1>
            <p className={styles.motto}>{hero.motto}</p>
            <p className={styles.lead}>{hero.lead}</p>
            <div className={styles.actions}>
              <a href="#about" className="button">
                {hero.discover}
                <svg viewBox="0 0 16 16" className="arrow" aria-hidden="true">
                  <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
              {(settings.video || preview) && (
                <VideoButton video={settings.video} label={hero.video} empty={hero.videoEmpty} close={hero.close} />
              )}
              {/* On larger screens this button is in the header. */}
              <Link href={`${base}/join`} className={styles.joinLink}>
                {join}
              </Link>
            </div>
          </div>
        </Banner>

        <section id="about" className={`wrap ${styles.section} ${styles.about}`} aria-labelledby="about-title">
          <div>
            <h2 id="about-title">{about.title}</h2>
            <p className={styles.statement}>{about.lead}</p>
            <div className={styles.parts}>
              {about.parts.map((part) => (
                <div key={part.title}>
                  <h3>{part.title}</h3>
                  <p>{part.body}</p>
                </div>
              ))}
            </div>
            {preview && <p className={styles.pending}>{about.pending}</p>}
          </div>
          <div className={`${styles.photo} ${styles.aboutPhoto}`}>
            <Image src="/photos/coach-red.webp" alt={about.photoAlt} fill sizes="(min-width: 60rem) 45vw, 100vw" />
          </div>
        </section>

        <section id="vision" className={styles.vision} aria-labelledby="vision-title">
          <div className="wrap">
            <h2 id="vision-title">{vision.title}</h2>
            <dl>
              {vision.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="audience" className={`wrap ${styles.section}`} aria-labelledby="audience-title">
          <div className={styles.head}>
            <h2 id="audience-title">{audience.title}</h2>
            <p>{audience.lead}</p>
          </div>
          <Audience groups={audience.groups} label={audience.title} />
        </section>

        <section id="journey" className={styles.band} aria-labelledby="journey-title">
          <div className="wrap">
            <div className={styles.head}>
              <h2 id="journey-title">{journey.title}</h2>
              <p>{journey.lead}</p>
            </div>
            <ol className={styles.journey}>
              {journey.steps.map((step, index) => (
                <li key={step.title}>
                  <b aria-hidden="true">{index + 1}</b>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="programs" className={`wrap ${styles.section}`} aria-labelledby="programs-title">
          <div className={styles.head}>
            <h2 id="programs-title">{programs.title}</h2>
            <p>{programs.lead}</p>
          </div>
          <ul className={styles.programs}>
            {programs.items.map((item) => {
              const pack = packages[item.id];
              return (
                <li key={item.id}>
                  <div className={`${styles.photo} ${styles.programPhoto}`}>
                    <Image src={programPhotos[item.id]} alt="" fill sizes="(min-width: 60rem) 45vw, 100vw" />
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.for}</p>
                  <ul className={styles.points}>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <dl>
                    <div>
                      <dt>{programs.price}</dt>
                      <dd>{pack.price ? programs.currency.replace("{n}", pack.price) : programs.later}</dd>
                    </div>
                    <div>
                      <dt>{programs.sessions}</dt>
                      <dd>{pack.sessions || programs.later}</dd>
                    </div>
                    <div>
                      <dt>{programs.minutes}</dt>
                      <dd>{pack.minutes ? programs.minutesUnit.replace("{n}", pack.minutes) : programs.later}</dd>
                    </div>
                  </dl>
                  <Link href={`${base}/join?program=${item.id}`} className="button" aria-label={`${join}: ${item.name}`}>
                    {join}
                  </Link>
                </li>
              );
            })}
          </ul>
          {preview && (
            <Link href={`${base}/book`} className={`${styles.pending} ${styles.previewLink}`}>
              {programs.preview}
            </Link>
          )}
        </section>

        {(preview || !empty.coaches) && (
          <section id="coaches" className={styles.band} aria-labelledby="coaches-title">
            <div className="wrap">
              <div className={styles.head}>
                <h2 id="coaches-title">{coaches.title}</h2>
                <p>{empty.coaches ? coaches.lead : coaches.leadReady}</p>
              </div>
              <ul className={styles.coaches}>
                {settings.coaches.map((coach) => (
                  <li key={coach.name.en}>
                    <div className={styles.portrait}>
                      <Image src={coach.photo} alt="" fill sizes="9rem" />
                    </div>
                    <div>
                      <h3>{coach.name[locale]}</h3>
                      <dl>
                        {(["speciality", "experience", "achievements"] as const).map((key) => (
                          <div key={key}>
                            <dt>{coaches[key]}</dt>
                            <dd>{coach[key][locale]}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                ))}
                {empty.coaches &&
                  [1, 2, 3].map((place) => (
                    <li key={place} className={styles.emptyCoach}>
                      <div className={styles.portrait}>
                        <svg viewBox="0 0 80 100" aria-hidden="true">
                          <path fill="currentColor" d="M40 18a17 17 0 1 1 0 34 17 17 0 0 1 0-34zM6 100c0-24 13-40 34-40s34 16 34 40z" />
                        </svg>
                      </div>
                      <div>
                        <h3>{coaches.name}</h3>
                        <dl>
                          {([coaches.speciality, coaches.experience, coaches.achievements] as const).map((name) => (
                            <div key={name}>
                              <dt>{name}</dt>
                              <dd>{coaches.pending}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          </section>
        )}

        <section id="partners" className={styles.partners} aria-labelledby="partners-title">
          <div className="wrap">
            <div>
              <h2 id="partners-title">{partners.title}</h2>
              <p>{partners.lead}</p>
              <div className={`${styles.photo} ${styles.partnersPhoto}`}>
                <Image src="/photos/partners-red.webp" alt="" fill sizes="(min-width: 60rem) 40vw, 100vw" />
              </div>
              {preview && <p className={styles.pending}>{partners.pending}</p>}
            </div>
            <Fresh>
              <Cooperation partners={partners} form={words.form} />
            </Fresh>
          </div>
        </section>

        {(preview || !empty.news) && (
          <section id="news" className={`wrap ${styles.section}`} aria-labelledby="news-title">
            <div className={styles.head}>
              <h2 id="news-title">{news.title}</h2>
              <p>{news.lead}</p>
            </div>
            <ul className={styles.news}>
              {settings.news.map((item) => (
                <li key={item.title.en}>
                  <p>
                    {news.kinds[item.kind]} · {item.date[locale]}
                  </p>
                  <h3>{item.title[locale]}</h3>
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noopener">
                      {item.kind === "event" ? news.signUp : news.more}
                    </a>
                  )}
                </li>
              ))}
              {empty.news &&
                (["news", "event"] as const).map((kind) => (
                  <li key={kind} className={styles.pending}>
                    <p>{news.kinds[kind]}</p>
                    <p>{news.pending[kind]}</p>
                  </li>
                ))}
            </ul>
          </section>
        )}

        <section id="faq" className={styles.band} aria-labelledby="faq-title">
          <div className={`wrap ${styles.faq}`}>
            <div>
              <h2 id="faq-title">{faq.title}</h2>
              <p>{faq.contact}</p>
              <a href={whatsappUrl(faq.whatsappMessage)} target="_blank" rel="noopener" className="button">
                {faq.whatsapp}
              </a>
              <ul className={styles.links}>
                {settings.email && (
                  <li>
                    <a href={`mailto:${settings.email}`}>{faq.email}</a>
                  </li>
                )}
                {settings.instagram && (
                  <li>
                    <a href={settings.instagram} target="_blank" rel="noopener">
                      {faq.instagram}
                    </a>
                  </li>
                )}
                <li>
                  <Link href={`${base}/policies#privacy`}>{faq.privacy}</Link>
                </li>
                <li>
                  <Link href={`${base}/policies#refund`}>{faq.refund}</Link>
                </li>
              </ul>
            </div>
            <div>
              {faq.items.map(({ q, a }) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer words={words} />
    </>
  );
}
