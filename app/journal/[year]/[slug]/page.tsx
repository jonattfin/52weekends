import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getYear, years } from "../../../data/years";
import styles from "../../journal.module.css";

export function generateStaticParams() {
  return years.flatMap((year) =>
    year.entries.map((entry) => ({
      year: String(year.year),
      slug: entry.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string; slug: string }>;
}): Promise<Metadata> {
  const { year, slug } = await params;
  const entry = getYear(Number(year))?.entries.find((item) => item.slug === slug);

  return entry
    ? { title: entry.title, description: `${entry.type} in ${entry.place}.` }
    : { title: "Weekend not found" };
}

export default async function EntryPage({
  params,
}: {
  params: Promise<{ year: string; slug: string }>;
}) {
  const { year, slug } = await params;
  const selectedYear = getYear(Number(year));
  const entry = selectedYear?.entries.find((item) => item.slug === slug);

  if (!entry || !selectedYear) {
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
        <div className={styles.articleHero}>
          <Image
            src={entry.image}
            alt={`Mountain landscape from ${entry.place}`}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 1280px"
          />
        </div>

        <section className={styles.articleHeader}>
          <aside>
            Weekend {entry.number} / {selectedYear.year}
            <br />
            {entry.date}
          </aside>
          <h1>{entry.title}</h1>
        </section>

        <section className={styles.articleBody}>
          <aside className={styles.articleFacts}>
            <div>
              <span>Place</span>
              <strong>{entry.place}</strong>
            </div>
            <div>
              <span>Distance</span>
              <strong>{entry.distance}</strong>
            </div>
            <div>
              <span>Time</span>
              <strong>{entry.duration}</strong>
            </div>
            <div>
              <span>Weather</span>
              <strong>{entry.weather}</strong>
            </div>
          </aside>

          <article className={styles.articleCopy}>
            <p>
              The trail looked harmless on the map. A few contours, a short
              climb, a clear line back to the car. By the time the first ridge
              disappeared into cloud, every simple assumption had changed.
            </p>
            <p>
              There is a particular kind of clarity in moments when comfort
              stops being available. Attention narrows. The next step matters,
              then the next piece of equipment, then the next decision.
              Everything else falls quiet.
            </p>
            <p>
              We turned back before reaching the summit. It was not the result
              pictured when leaving home, but it was the right decision.
              Understanding the mountain means understanding where to stop.
            </p>
            <p>
              Confidence outside is not certainty. It is preparation, attention,
              humility, and the discipline to return to the same practice next
              weekend.
            </p>
            <Link className={styles.backLink} href={`/journal/${selectedYear.year}`}>
              ← Back to {selectedYear.year}
            </Link>
          </article>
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
