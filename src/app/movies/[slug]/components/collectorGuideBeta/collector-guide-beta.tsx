// Collector's Guide (beta), shown openly on the movie page above the eBay picks:
// the fixed "On VHS" text, then the latest published AI guide. Either one can appear without the other,
// and films without a guide render nothing at all (no empty gap).
import { prisma } from "@/app/services/prisma";
import { COLLECTOR_GUIDE_SLUGS, GUIDE_SECTION_TITLES } from "@/collectorGuide/config";
import type { GuideContent } from "@/collectorGuide/pipeline/writer";
import { VHS_NOTES } from "@/collectorGuide/vhsNotes";
import styles from "./collector-guide-beta.module.css";

interface CollectorGuideBetaProps {
  slug: string;
  filmTitle: string;
}

const SECTIONS = Object.keys(GUIDE_SECTION_TITLES) as (keyof GuideContent)[];

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

async function getPublishedGuide(slug: string) {
  try {
    const [guide, firstSnapshot] = await Promise.all([
      prisma.collectorGuide.findFirst({
        where: { slug, status: "published" },
        orderBy: { createdAt: "desc" },
        select: { content: true, createdAt: true },
      }),
      prisma.ebaySnapshot.findFirst({
        where: { slug },
        orderBy: { createdAt: "asc" },
        select: { createdAt: true },
      }),
    ]);
    if (!guide) return null;
    return {
      content: guide.content as GuideContent,
      updatedAt: guide.createdAt,
      trackedSince: firstSnapshot?.createdAt ?? guide.createdAt,
    };
  } catch (err) {
    // A beta feature must never break the movie page.
    console.error("CollectorGuideBeta failed:", err);
    return null;
  }
}

export default async function CollectorGuideBeta({ slug, filmTitle }: CollectorGuideBetaProps) {
  if (!COLLECTOR_GUIDE_SLUGS.includes(slug)) return null;

  const vhsNotes = VHS_NOTES[slug] ?? [];
  const guide = await getPublishedGuide(slug);

  return (
    <>
      {vhsNotes.length > 0 && (
        <section className={styles.section}>
          <h2 className="heading-secondary">{`${filmTitle} on VHS`}</h2>
          <div className={styles.columns}>
            {vhsNotes.map((paragraph, i) => (
              <p key={i} className={`text-content-muted ${styles.paragraph}`}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      {guide && (
        <section className={styles.section}>
          <h2 className="heading-secondary">Collector&apos;s Guide</h2>
          <p className={styles.note}>
            This guide is AI-written from our current eBay selection and checked automatically against it.
            Updated {formatDate(guide.updatedAt)}. Prices tracked since {formatDate(guide.trackedSince)}; weekly
            and monthly trends appear as history builds up.
          </p>
          <div className={styles.columns}>
            {SECTIONS.map((key) => (
              <div key={key}>
                <h3 className={styles.sectionTitle}>{GUIDE_SECTION_TITLES[key]}</h3>
                {guide.content[key]
                  .split(/\n{2,}/)
                  .filter((p) => p.trim())
                  .map((paragraph, i) => (
                    <p key={i} className={`text-content-muted ${styles.paragraph}`}>{paragraph}</p>
                  ))}
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
