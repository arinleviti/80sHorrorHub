import Link from "next/link";
import DirectImage from "@/app/components/direct-image";
import { Container } from "react-bootstrap";
import { getRelatedFilms, RelatedFilm } from "@/app/services/siteFilms";
import styles from "./related-films.module.css";

export default async function RelatedFilms({ tmdbId }: { tmdbId: number }) {
  let films: RelatedFilm[] = [];
  try {
    films = await getRelatedFilms(tmdbId);
  } catch (err) {
    console.error("Related films failed:", err); // the film page still works without this section
  }
  if (films.length === 0) return null;

  return (
    <Container as="section" className="mb-5">
      <h2 className="heading-secondary">More Films to Explore</h2>
      <ul className={styles.grid}>
        {films.map(film => (
          <li key={film.slug}>
            {/* prefetch off: prefetching a film page would trigger its eBay/Discogs refresh */}
            <Link href={`/movies/${film.slug}`} prefetch={false} className={styles.card}>
              {film.poster && (
                <DirectImage src={film.poster} alt="" width={150} height={225} className={styles.poster} />
              )}
              <span className={styles.title}>{film.title} ({film.year})</span>
              {film.reason && <span className={styles.reason}>{film.reason}</span>}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/movies" className={styles.allLink}>Browse all films</Link>
    </Container>
  );
}
