import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getYear, years } from "../../data/years";
import styles from "../journal.module.css";

export function generateStaticParams() {
  return years.map((item) => ({ year: String(item.year) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string }>;
}): Promise<Metadata> {
  const { year } = await params;
  const selected = getYear(Number(year));
  return selected
    ? {
        title: `${selected.year} journal`,
        description: `${selected.theme}: the ${selected.year} 52 Weekends outdoor journal.`,
      }
    : { title: "Journal year not found" };
}

export default async function YearPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  const selected = getYear(Number(year));

  if (!selected) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="52 Weekends home">
          <span className={styles.brandMark}>52</span>
          <span>Weekends</span>
        </Link>
        <nav className={styles.nav} aria-label="Journal navigation">
          <Link href="/journal">Journal</Link>
          <Link href="/#about">About</Link>
          <Link className={styles.navCta} href="/#weekends">
            This year
          </Link>
        </nav>
      </header>

      <main className={styles.container}>
        <section className={styles.hero}>
          <div>
            <p>Field notes / {selected.year}</p>
            <h1>{selected.theme}.</h1>
          </div>
          <div className={styles.heroCount}>
            <strong>{String(selected.entries.length).padStart(2, "0")}</strong>
            <span>of 52 complete</span>
          </div>
        </section>

        <nav className={styles.yearNav} aria-label="Choose journal year">
          {years.map((item) => (
            <Link
              className={item.year === selected.year ? styles.yearActive : undefined}
              href={`/journal/${item.year}`}
              key={item.year}
            >
              <span>{item.year}</span>
              <small>{item.status}</small>
            </Link>
          ))}
        </nav>

        {selected.entries.length > 0 ? (
          <section className={styles.grid} aria-label={`${selected.year} weekend entries`}>
            {selected.entries.map((entry, index) => (
              <article
                className={`${styles.card} ${index === 0 ? styles.cardFeatured : ""}`}
                key={entry.slug}
              >
                <Link href={`/journal/${selected.year}/${entry.slug}`}>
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
        ) : (
          <section className={styles.planned}>
            <p>Preparation season</p>
            <h2>This year is still taking shape.</h2>
            <p>
              The route will begin with skills, local knowledge, and a clear
              judgment of conditions—not with a fixed summit.
            </p>
          </section>
        )}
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
