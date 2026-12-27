import EbayItemsList from "./ebay-response";
import { getCuratedEbayItems } from "@/app/services/ebay/getCuratedEbayItems";
import { Movie } from "@/app/services/tmdb";

interface EbaySectionProps {
  movie: Movie;
}

export default async function EbaySection({ movie }: EbaySectionProps) {
  const year = movie.release_date?.slice(0, 4) || "";
  const items = await getCuratedEbayItems(
    movie.id,
    movie.title,
    year
  );

  return <EbayItemsList ebayItems={items} filmName={year ? `${movie.title} (${year})` : movie.title} />;
}