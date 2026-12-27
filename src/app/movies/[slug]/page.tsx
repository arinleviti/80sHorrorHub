import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import styles from './movies.module.css';
import MovieInfo from './components/movieInfo/movie-info';
import RelatedFilms from './components/relatedFilms/related-films';
import CollectorGuideBeta from './components/collectorGuideBeta/collector-guide-beta';
import { slugToIdMap } from '@/app/services/movies';

import { getMovie, getConfiguration } from '@/app/services/tmdb';

interface MoviePageProps {
  params: Promise<{
    slug: string;
  }>;
}
export const revalidate = 3600; // This is a next.js 13 feature that allows us to specify how often the page should be revalidated. Setting it to 3600 means the page will be revalidated every hour, ensuring that we serve fresh data without needing to rebuild the entire site.
export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  const { slug } = await params;
  const movieId = slugToIdMap[slug];
  if (!movieId) return {};

  const movie = await getMovie(movieId);
  console.log("generateMetadata movie:", movie.title, movie.poster_path);
  const filmName = `${movie.title} (${movie.release_date?.slice(0, 4)})`;
  const description = `Shop ${filmName} VHS tapes, posters and memorabilia, picked from live eBay listings. Plus collector notes, cast and videos.`;
  return {
    title: `${filmName} VHS, Posters & Collectibles for Sale`,
    description,
    alternates: {
      canonical: `https://retrohorrorhub.com/movies/${slug}`,
    },
    openGraph: {
      title: movie.title,
      description,
      images: movie.imagekitPosterPath
        ? [movie.imagekitPosterPath]
        : movie.poster_path
          ? [`https://image.tmdb.org/t/p/w500${movie.poster_path}`]
          : [],
    },

    twitter: {
      card: "summary_large_image",
      title: movie.title,
      description,
      images: movie.imagekitPosterPath
        ? [movie.imagekitPosterPath]
        : movie.poster_path
          ? [`https://image.tmdb.org/t/p/w500${movie.poster_path}`]
          : [],
    },
  };
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { slug } = await params; // 👈 must await
  const movieId = slugToIdMap[slug];
  if (!movieId) {
    notFound(); // a real 404, so Google drops addresses that aren't films on the site
  }

  try {
    // Fetch movie (includes cast/crew) and config in parallel
    const [movie, config] = await Promise.all([
      getMovie(movieId),
      getConfiguration(),
    ]);
    // Extract credits from movie
    const credits = {
      id: movieId,
      cast: movie.cast ?? [],
      crew: movie.crew ?? [],
    };
    return (
      <>
        {/* ✅ JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Movie",
              name: movie.title,
              dateCreated: movie.release_date,
              description: movie.overview,
              image: movie.imagekitPosterPath
                ? movie.imagekitPosterPath
                : movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : undefined,
            }),
          }}
        />

        <MovieInfo movie={movie} config={config} credits={credits} />
        <RelatedFilms tmdbId={movieId} />
        <CollectorGuideBeta slug={slug} />
      </>
    );
  } catch (err) {
    console.error(err);
    return <p>Failed to fetch movie data</p>;
  }
}

