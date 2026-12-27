import { prisma } from "@/app/services/prisma";
import { slugToIdMap } from "@/app/services/movies";

export interface SiteFilm {
  dbId: string;
  tmdbId: number;
  slug: string;
  title: string;
  year: string;
  poster: string | null;
}

export interface RelatedFilm extends SiteFilm {
  reason: string;
}

const idToSlug = new Map(Object.entries(slugToIdMap).map(([slug, id]) => [id, slug]));

const NEIGHBOURS_EACH_SIDE = 2; // every film is linked by the 4 films released around it
const MAX_CONNECTIONS = 4;
const MAX_RELATED = 8;

/** Every film that has a page on the site, oldest first. */
export async function getSiteFilms(): Promise<SiteFilm[]> {
  const movies = await prisma.movie.findMany({
    where: { tmdbId: { in: [...idToSlug.keys()] } },
    select: { id: true, tmdbId: true, title: true, releaseDate: true, posterPath: true, imagekitPosterPath: true },
    orderBy: [{ releaseDate: "asc" }, { tmdbId: "asc" }],
  });

  return movies.map(m => ({
    dbId: m.id,
    tmdbId: m.tmdbId,
    slug: idToSlug.get(m.tmdbId)!,
    title: m.title,
    year: m.releaseDate?.slice(0, 4) ?? "",
    poster: m.imagekitPosterPath ?? (m.posterPath ? `https://image.tmdb.org/t/p/w342${m.posterPath}` : null),
  }));
}

/**
 * Films to link from a film page: first those sharing a director or lead actor, then the films
 * released just before and after it. The release-date neighbours wrap around the list, so every
 * film page is guaranteed at least 4 links from other film pages.
 */
export async function getRelatedFilms(tmdbId: number): Promise<RelatedFilm[]> {
  const films = await getSiteFilms();
  const index = films.findIndex(f => f.tmdbId === tmdbId);
  if (index === -1) return [];
  const current = films[index];
  const byDbId = new Map(films.map(f => [f.dbId, f]));

  const [directors, leads] = await Promise.all([
    prisma.crewMember.findMany({ where: { movieId: current.dbId, job: "Director" }, select: { name: true } }),
    prisma.castMember.findMany({ where: { movieId: current.dbId, castOrder: { lt: 6 } }, select: { actorId: true } }),
  ]);
  const [sameDirector, sameActor] = await Promise.all([
    prisma.crewMember.findMany({
      where: { job: "Director", name: { in: directors.map(d => d.name) }, movieId: { not: current.dbId } },
      select: { movieId: true, name: true },
    }),
    prisma.castMember.findMany({
      where: { actorId: { in: leads.map(l => l.actorId) }, castOrder: { lt: 6 }, movieId: { not: current.dbId } },
      select: { movieId: true, actor: { select: { name: true } } },
      orderBy: { castOrder: "asc" },
    }),
  ]);

  const neighbours: SiteFilm[] = [];
  for (let step = 1; step <= MAX_RELATED / 2; step++) {
    neighbours.push(
      films[(index + step) % films.length],
      films[(index - step + films.length) % films.length]
    );
  }
  const guaranteed = new Set(neighbours.slice(0, NEIGHBOURS_EACH_SIDE * 2).map(f => f.dbId));

  const related = new Map<string, RelatedFilm>();
  let connections = 0;
  const addConnection = (movieId: string, reason: string) => {
    const film = byDbId.get(movieId);
    if (!film || related.has(movieId)) return;
    // A guaranteed neighbour doesn't use up a connection slot, because it will be listed anyway.
    if (!guaranteed.has(movieId) && connections++ >= MAX_CONNECTIONS) return;
    related.set(movieId, { ...film, reason });
  };
  sameDirector.forEach(d => addConnection(d.movieId, `Directed by ${d.name}`));
  sameActor.forEach(a => addConnection(a.movieId, `With ${a.actor.name}`));

  for (const film of neighbours) {
    if (related.size >= MAX_RELATED && !guaranteed.has(film.dbId)) break;
    if (!related.has(film.dbId)) related.set(film.dbId, { ...film, reason: "" });
  }
  return [...related.values()];
}
