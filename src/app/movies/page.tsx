import type { Metadata } from "next";
import Link from "next/link";
import DirectImage from "@/app/components/direct-image";
import { Container } from "react-bootstrap";
import { getSiteFilms, SiteFilm } from "@/app/services/siteFilms";
import styles from "./browse.module.css";

export const revalidate = 3600;

const title = "All Retro Horror Films by Decade – VHS, Posters & Collectibles | Retro Horror Hub";
const description =
  "Browse every film on Retro Horror Hub, from Italian zombie films to American slashers. Each page has posters, VHS and other collectibles, picked from live eBay listings.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://retrohorrorhub.com/movies" },
  openGraph: { title, description, url: "https://retrohorrorhub.com/movies" },
};

// "The Beyond" is listed under B
const sortKey = (t: string) => t.replace(/^(the|an|a)\s+/i, "").toLowerCase();

export default async function BrowsePage() {
  const films = await getSiteFilms();

  const decades = new Map<string, SiteFilm[]>();
  for (const film of films) {
    const decade = `${film.year.slice(0, 3)}0s`;
    decades.set(decade, [...(decades.get(decade) ?? []), film]);
  }

  return (
    <Container as="main" className="my-4">
      <h1>All Films</h1>
      <p className={styles.intro}>
        {films.length} retro horror films, each with its own page of posters, VHS and other collectibles
        picked from live eBay listings.
      </p>
      <nav className={styles.decadeNav} aria-label="Decades">
        {[...decades].map(([decade, list]) => (
          <a key={decade} href={`#${decade}`}>{decade} ({list.length})</a>
        ))}
      </nav>

      {[...decades].map(([decade, list]) => (
        <section key={decade} id={decade} className={styles.decade}>
          <h2>{decade}</h2>
          <ul className={styles.grid}>
            {[...list].sort((a, b) => sortKey(a.title).localeCompare(sortKey(b.title))).map(film => (
              <li key={film.slug}>
                {/* prefetch off: prefetching a film page would trigger its eBay/Discogs refresh */}
                <Link href={`/movies/${film.slug}`} prefetch={false} className={styles.card}>
                  {film.poster && (
                    <DirectImage src={film.poster} alt="" width={150} height={225} className={styles.poster} />
                  )}
                  <span className={styles.filmTitle}>{film.title} ({film.year})</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Container>
  );
}
