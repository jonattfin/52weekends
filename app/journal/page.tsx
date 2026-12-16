import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./journal.module.css";
import { years } from "../data/years";

export const metadata: Metadata = {
  title: "Journal",
  description: "A record of the 52-week outdoor project.",
};

const activeYear = years.find((item) => item.status === "active")!;
const entries = activeYear.entries;

export default function JournalPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="52 Weekends home">
          <span className={styles.brandMark}>52</span>
          <span>Weekends</span>
        </Link>
        <nav className={styles.nav} aria-label="Journal navigation">
          <Link href="/journal/2027">Journal</Link>
          <Link href="/#about">About</Link>
          <Link className={styles.navCta} href="/#weekends">
            This year
          </Link>
        </nav>
      </header>

      <main className={styles.container}>
        <section className={styles.hero}>
          <div>
            <p>Field notes / {activeYear.year}</p>
            <h1>The journal.</h1>
          </div>
          <div className={styles.heroCount}>
            <strong>01</strong>
            <span>of 52 complete</span>
          </div>
        </section>

        <nav className={styles.yearNav} aria-label="Choose journal year">
          {years.map((item) => (
            <Link
              className={
                item.year === activeYear.year ? styles.yearActive : undefined
              }
              href={`/journal/${item.year}`}
              key={item.year}
            >
              <span>{item.year}</span>
              <small>{item.status}</small>
            </Link>
          ))}
        </nav>

        <section className={styles.grid} aria-label="Weekend entries">
          {entries.map((entry, index) => (
            <article
              className={`${styles.card} ${
                index === 0 ? styles.cardFeatured : ""
              }`}
              key={entry.slug}
            >
              <Link href={`/journal/2027/${entry.slug}`}>
                <div className={styles.cardImage}>
                  <Image
                    src={entry.image}
                    alt=""
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 900px) 100vw, 66vw"
                        : "(max-width: 900px) 50vw, 33vw"
                    }
                  />
                  <span className={styles.number}>{entry.number}</span>
                </div>
                <div className={styles.meta}>
                  <span>{entry.date}</span>
                  <span>{entry.type}</span>
                </div>
                <h2>{entry.title}</h2>
                <p className={styles.cardPlace}>{entry.place}</p>
              </Link>
            </article>
          ))}
        </section>
      </main>

      <footer className={styles.footer}>
        <Link className={styles.brand} href="/">
          <span className={styles.brandMark}>52</span>
          <span>Weekends</span>
        </Link>
        <div className={styles.footerLinks}>
          <Link href="/#about">About</Link>
          <Link href="/journal">Journal</Link>
        </div>
      </footer>
    </div>
  );
}
