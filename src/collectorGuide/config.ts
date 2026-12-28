// Collector's Guide (beta) — shared settings for the pipeline and the movie-page component.

// Films that get a guide, by their /movies/[slug] slug. Each also has a fixed "On VHS" text in vhsNotes.ts.
export const COLLECTOR_GUIDE_SLUGS: string[] = [
  "critters",
  "black-christmas",
  "night-of-the-demons",
  "chopping-mall",
  "re-animator",
  "the-burning",
  "the-beyond",
  "videodrome",
  "maximum-overdrive",
  "creepshow",
  "pumpkinhead",
  "sleepaway-camp",
  "friday-the-13th-the-final-chapter",
];

// Claude model used for both the writer and the judge.
export const GUIDE_MODEL = "claude-haiku-5-5";

// Rewrite loop: first attempt + up to 2 rewrites, then the guide is flagged for manual review.
export const MAX_REWRITES = 2;

// Guide length: total words for the two AI sections together, and the paragraphs per section.
// Films with few listings (often obscure ones) get a guide about half as long, so it isn't padded.
export const GUIDE_LENGTH = { words: { min: 225, max: 450 }, minParagraphs: 2, maxParagraphs: 3 };
export const SHORT_GUIDE_MAX_LISTINGS = 9;
export const SHORT_GUIDE_LENGTH = { words: { min: 120, max: 260 }, minParagraphs: 1, maxParagraphs: 2 };

export function guideLength(totalListings: number) {
  return totalListings <= SHORT_GUIDE_MAX_LISTINGS ? SHORT_GUIDE_LENGTH : GUIDE_LENGTH;
}

// The fixed section shown above the AI ones.
export const VHS_SECTION_TITLE = "On VHS";

// AI section headings as readers see them, in display order (used by the page and by the judge, which reads the same text).
export const GUIDE_SECTION_TITLES = {
  market: "On the market now",
  whatToCollect: "What to collect",
} as const;

// Only the fact check decides whether a guide is published; the judge's 1–5 scores are logged, not enforced.

// When a film's newest snapshot only has a flagged guide, later runs retry it (same data)
// up to this many times instead of waiting for the next eBay refresh.
export const FLAGGED_RETRY_RUNS = 3;

// ─── Trends (all computed in code) ───────────────────────────────────────────
// Snapshots only happen when the eBay cache refreshes, so they are irregular: each window
// compares against the newest snapshot that is at least `minAgeDays` old.
export const TREND_WINDOWS = [
  { key: "week", days: 7, minAgeDays: 6 },
  { key: "month", days: 30, minAgeDays: 25 },
  { key: "quarter", days: 90, minAgeDays: 80 },
] as const;

// A category's average price counts as "higher"/"lower" beyond this change, and only
// when it has at least CATEGORY_TREND_MIN_LISTINGS listings at both ends of the window.
export const CATEGORY_TREND_THRESHOLD_PCT = 10;
export const CATEGORY_TREND_MIN_LISTINGS = 3;

// Share of current listings that are new since the window's baseline.
export const TURNOVER_HIGH_PCT = 50;
export const TURNOVER_LOW_PCT = 20;

// Listings in our selection for at least this long are reported as long-listed.
export const LONG_LISTED_DAYS = 14;

// ─── Retention for the guide's own tables (pruned at the end of each run) ────
export const SNAPSHOT_RETENTION_DAYS = 120; // longer than the 3-month window; the newest snapshot per film is always kept
export const GUIDES_KEPT_PER_FILM = 10; // the latest published guide is always kept on top of these
export const RUN_LOG_RETENTION_DAYS = 90;
