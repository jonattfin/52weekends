import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { getYear } from "./data/years";

const year = getYear(2027)!;
const adventures = year.entries;

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="52 Weekends home">
          <span className={styles.brandMark}>52</span>
          <span>Weekends</span>
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/journal/2027">Journal</Link>
          <Link href="#about">About</Link>
          <Link className={styles.navCta} href="#weekends">
            This year
          </Link>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span />
              An outdoor journal
            </p>
            <h1>
              A year of
              <br />
              <em>going outside.</em>
            </h1>
            <p className={styles.heroText}>
              Fifty-two weekends to learn how to move, adapt, and feel at home
              beyond the path.
            </p>
            <p className={styles.motto}>
              To Serve. To Strive. Not To Yield.
            </p>
            <Link className={styles.primaryButton} href="/journal/2027">
              Read the journal
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroImage}>
              <Image
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=90"
                alt="A hiker looking across a misty mountain landscape"
                fill
                priority
                sizes="(max-width: 800px) 100vw, 58vw"
              />
            </div>
            <div className={styles.heroCounter}>
              <strong>01</strong>
              <span>/ 52</span>
            </div>
            <div className={styles.heroCaption}>
              <span>Latest weekend</span>
              <strong>Snowdonia, 17 Jan 2027</strong>
            </div>
          </div>
        </section>

        <section className={styles.intro} id="about">
          <p className={styles.sectionLabel}>The idea</p>
          <div className={styles.introText}>
            <h2>
              This is not a race to the summit.
              <br />
              It&apos;s a way to understand it.
            </h2>
            <p>
              A weekly record of cold starts, wrong turns, quiet mornings, and
              the slow work of becoming more capable outside. The goal is not
              to conquer the mountain, but to learn how to move through it
              with judgment, humility, and care. This project follows the
              Outward Bound spirit of <em>To Serve, To Strive and not To Yield</em>.
            </p>
          </div>
        </section>

        <section className={styles.philosophy}>
          <div>
            <p className={styles.sectionLabel}>The Outward Bound motto</p>
            <h2>To Serve.<br />To Strive.<br />Not To Yield.</h2>
          </div>
          <ol className={styles.principles}>
            <li>
              <span>01</span>
              <div>
                <h3>To Serve</h3>
                <p>Show care for people and place. Share knowledge, strengthen others, and leave the outdoors better than we found it.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>To Strive</h3>
                <p>Prepare with purpose, meet uncertainty directly, and keep learning through every uncomfortable step.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Not To Yield</h3>
                <p>Persist with discipline and self-reliance, while having the judgement to adapt, turn around, or begin again.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className={styles.weekends} id="weekends">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionLabel}>From the journal</p>
              <h2>Recent weekends</h2>
            </div>
            <Link href="/journal/2027">View all entries ↗</Link>
          </div>

          <div className={styles.adventureGrid}>
            {adventures.map((adventure, index) => (
              <article
                className={`${styles.adventureCard} ${
                  index === 0 ? styles.featuredCard : ""
                }`}
                key={adventure.number}
              >
                <Link
                  href={`/journal/2027/${adventure.slug}`}
                  aria-label={`Read ${adventure.title}`}
                >
                  <div className={styles.cardImage}>
                    <Image
                      src={adventure.image}
                      alt=""
                      fill
                      sizes={
                        index === 0
                          ? "(max-width: 800px) 100vw, 50vw"
                          : "(max-width: 800px) 100vw, 25vw"
                      }
                    />
                    <span className={styles.cardNumber}>
                      {adventure.number}
                    </span>
                  </div>
                  <div className={styles.cardMeta}>
                    <span>{adventure.date}</span>
                    <span>{adventure.type}</span>
                  </div>
                  <h3>{adventure.title}</h3>
                  <p>{adventure.place}</p>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.progress}>
          <div className={styles.progressCopy}>
            <p className={styles.sectionLabel}>The 52-week project</p>
            <h2>One year.<br />One weekend at a time.</h2>
          </div>
          <div className={styles.progressVisual}>
            <div className={styles.progressTop}>
              <strong>01</strong>
              <span>weekends complete</span>
            </div>
            <div
              className={styles.weekGrid}
              aria-label="One of 52 weekends complete"
            >
              {Array.from({ length: 52 }, (_, index) => (
                <span
                  className={index === 0 ? styles.completed : ""}
                  key={index}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p>Starting January 2027</p>
          </div>
        </section>

        <section className={styles.newsletter}>
          <p>Notes from the trail</p>
          <h2>Go outside. Think slowly.</h2>
          <form action="#" className={styles.signup}>
            <label className={styles.srOnly} htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Your email address"
            />
            <button type="submit" aria-label="Subscribe">
              ↗
            </button>
          </form>
        </section>
      </main>

      <footer className={styles.footer}>
        <Link className={styles.brand} href="/">
          <span className={styles.brandMark}>52</span>
          <span>Weekends</span>
        </Link>
        <p>Outside is a practice.</p>
        <div className={styles.footerLinks}>
          <a href="#about">About</a>
          <Link href="/journal">Journal</Link>
        </div>
      </footer>
    </div>
  );
}
