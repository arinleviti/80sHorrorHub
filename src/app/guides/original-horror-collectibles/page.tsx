import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "react-bootstrap";
import styles from "./guide.module.css";

const url = "https://retrohorrorhub.com/guides/original-horror-collectibles";
const title = "How to Tell if a Horror Movie Poster or VHS Is Original";
const description =
  "Poster sizes by country, folds, NSS numbers, VHS labels, laser rot and vinyl run-out codes: how to tell original horror collectibles from reprints and bootlegs.";

export const metadata: Metadata = {
  title: `${title} | Retro Horror Hub`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

const POSTER_SIZES: { country: string; formats: [format: string, size: string, note: string][] }[] = [
  {
    country: "US",
    formats: [
      ["One-sheet", "27 x 41", "Became 27 x 40 during the 1980s"],
      ["Insert", "14 x 36", "Tall and narrow"],
      ["Half sheet", "22 x 28", "Horizontal"],
      ["Lobby card", "11 x 14", "Usually sold in sets"],
    ],
  },
  {
    country: "Italy",
    formats: [
      ["Locandina", "13 x 28", "Blank space on top for showtimes, sometimes cut off"],
      ["Due fogli", "39 x 55", "Usually folded"],
      ["Quattro fogli", "55 x 78", "Usually in two sections"],
      ["Fotobusta", "Varies", "Photo sheets, printed in sets"],
    ],
  },
  {
    country: "Australia",
    formats: [
      ["Daybill", "13 x 30, later 13 x 26", "The shorter size arrived in the 1980s"],
      ["One-sheet", "27 x 40", "Rare before the 1970s"],
    ],
  },
  {
    country: "UK",
    formats: [
      ["Quad", "30 x 40", "Horizontal, usually folded until the mid 1980s"],
      ["Double crown", "20 x 30", "Often on heavy card, sometimes shown on London buses"],
      ["One-sheet", "27 x 40", "Uncommon, made for UK films shown overseas"],
      ["Banner", "20 x 40", "Can be slightly under 20 high"],
      ["3 sheet", "81 x 41", "In two or three sections, older ones are 90 x 40"],
      ["4 sheet", "40 x 60", "Also called a double quad"],
      ["6 sheet", "81 x 81", "Usually in four sections"],
    ],
  },
  { country: "Japan", formats: [["B2", "20 x 29", "The most common Japanese size"]] },
  {
    country: "France",
    formats: [
      ["Grande", "47 x 63", "The standard French size"],
      ["Petite", "16 x 24", ""],
    ],
  },
  { country: "Germany", formats: [["A1", "23 x 33", "Often has its own artwork"]] },
  { country: "Belgium", formats: [["Standard", "14 x 22", "Varies quite a bit"]] },
];

const SOURCES: [label: string, href: string][] = [
  ["Posteritati: poster sizes", "https://posteritati.com/poster-sizes"],
  ["eMoviePoster: sizes by country", "https://www.emovieposter.com/tips_archive.php?id=699"],
  ["eMoviePoster: NSS numbers", "https://emovieposter.com/tips_archive.php?id=419"],
  ["eMoviePoster: folded and rolled posters", "https://emovieposter.com/tips_archive.php?id=738"],
  ["Art of the Movies: Australian posters", "https://artofthemovies.co.uk/blogs/original-movie-posters/australian-movie-posters-names-and-sizes"],
  ["Cinemasterpieces: known reproductions", "https://www.cinemasterpieces.com/pages/authenticity"],
  ["Keep It Classic: VHS distributors", "https://keepitclassiclv.com/pages/vhs-distributor-eras"],
  ["Wikipedia: pre-certification video", "https://en.wikipedia.org/wiki/Pre-certification_video"],
  ["University of Illinois: disc rot", "https://psap.library.illinois.edu/collection-id-guide/opticalmedia"],
];

export default function OriginalCollectiblesGuide() {
  return (
    <Container as="main" className={styles.guide}>
      <h1>How to Tell if Horror Posters, VHS and Records Are Original</h1>
      <p>
        Originals were made to promote or sell a film when it came out. Reprints, reissues and bootlegs came
        later. No single clue settles it, so check several.
      </p>

      <h2>Is a horror movie poster original?</h2>

      <h3>Start with the country, then measure</h3>
      <p>
        Every country had its own sizes. Work out where a poster is from, then see if the size fits. Small
        differences are normal, because printers trimmed paper differently.
      </p>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Country</th>
              <th scope="col">Format</th>
              <th scope="col">Size (inches)</th>
              <th scope="col">Good to know</th>
            </tr>
          </thead>
          <tbody>
            {POSTER_SIZES.map(({ country, formats }) =>
              formats.map(([format, size, note], i) => (
                <tr key={`${country}-${format}`}>
                  {i === 0 && <th scope="rowgroup" rowSpan={formats.length}>{country}</th>}
                  <td>{format}</td>
                  <td>{size}</td>
                  <td>{note}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p>
        The quad is the UK size you’ll see most. Thanks to{" "}
        <a href="https://filmbutcher-horror-posters.com/" target="_blank" rel="noopener">Filmbutcher</a>, a
        specialist in original horror posters, for the details on UK formats.
      </p>
      <p>
        A 24 x 36 poster is almost certainly a shop print. Watch for near misses too: many fake US one-sheets
        are about an inch short.
      </p>

      <h3>Look for folds</h3>
      <p>
        Most US one-sheets were machine-folded until the 1980s. Rolled originals exist but are scarcer, so a
        cheap one deserves questions. Folds aren’t proof, though: some counterfeiters fold their copies.
      </p>

      <h3>Read the bottom edge</h3>
      <p>
        Many US posters carry a National Screen Service (NSS) number that starts with the year. <em>Jaws</em> is
        75/155. The slash disappeared in 1977, and an R in front means a re-release.
      </p>
      <p>
        Fakes often copy the number. And a missing one doesn’t mean a fake: many independent films never used
        NSS, and that includes plenty of horror. Foreign posters don’t have one either.
      </p>

      <h3>Check the print</h3>
      <p>
        Small credits and logos should be sharp. Blurry or swollen letters suggest a copy of a copy.
      </p>

      <h2>Is a horror VHS original?</h2>
      <ul>
        <li>
          <strong>Find the distributor and catalog number.</strong> The number is usually on the spine. Look it
          up, and check that the box and tape label match.
        </li>
        <li>
          <strong>Read the copyright date on the box.</strong> The film’s own date tells you nothing about when
          the tape was made. A later packaging date means a reissue.
        </li>
        <li>
          <strong>Check the recording speed.</strong> “EP” or “SLP” on the box often points to a budget reissue.
        </li>
        <li>
          <strong>Look at the label and cover.</strong> Fuzzy artwork, or a paper label stuck over a blank tape,
          suggests a bootleg.
        </li>
        <li>
          <strong>Don’t confuse new with old.</strong> Companies still make licensed horror tapes in retro boxes.
          They’re genuine, but they aren’t from the 80s.
        </li>
        <li>
          <strong>Don’t fear rental stickers.</strong> They’re part of a tape’s history, not a sign of a fake.
        </li>
      </ul>
      <p>
        <strong>UK tapes:</strong> collectors look for “pre-certs”, released before the Video Recordings Act took
        effect in September 1985. They usually have no BBFC certificate on the box. Many were uncut, which is why
        horror fans chase them.
      </p>

      <h2>Laserdiscs: check the condition</h2>
      <p>
        The bigger risk here is usually a damaged disc. “Laser rot” happens when the metal layer inside breaks
        down. Look for pinholes, bronze patches or fine cracks, and ask whether the disc has been played recently.
        Speckles in the picture are a warning sign.
      </p>

      <h2>Soundtrack vinyl: read the run-out</h2>
      <p>
        Look at the smooth ring between the last groove and the label. The code there can identify the pressing.
        Compare it, along with the label and catalog number, with the exact release on Discogs. A matching code
        isn’t proof by itself, and cult horror scores such as Goblin’s have been reissued many times.
      </p>

      <h2>A listing on Retro Horror Hub isn’t a guarantee</h2>
      <p>
        We don’t sell these items or see them in person. Our filters search eBay and try to remove reprints,
        bootlegs and unrelated items, but they rely mostly on what sellers write. If a seller leaves out the word
        “reprint”, or gets a date wrong, a copy can slip through.
      </p>
      <p>
        So treat our picks as a shortlist, not a certificate. Check the photos, read the full description and ask
        questions before you pay. It’s also worth checking the seller’s feedback and return policy.
      </p>
      <p>
        Spotted something that shouldn’t be here? Email us at{" "}
        <a href="mailto:retrohorrorhub@gmail.com">retrohorrorhub@gmail.com</a> and tell us which film page it’s on.
      </p>

      <h2>What to ask an eBay seller</h2>
      <ol>
        <li>
          <strong>Poster:</strong> What are the exact measurements? Can I see the bottom edge and the back?
        </li>
        <li>
          <strong>VHS:</strong> Can I see the spine, the back of the box and the tape label?
        </li>
        <li>
          <strong>Laserdisc:</strong> Has it been played recently? Any speckles?
        </li>
        <li>
          <strong>Vinyl:</strong> What is written in the run-out on each side?
        </li>
      </ol>
      <p>
        “Reprint”, “reproduction” and “giclée” all mean not original. For anything expensive, ask a specialist
        before you pay.
      </p>
      <p>
        <Link href="/movies">Browse all films</Link>
      </p>

      <h2>Sources</h2>
      <ul>
        {SOURCES.map(([label, href]) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          </li>
        ))}
      </ul>
    </Container>
  );
}
