// Collector's Guide (beta). Mounted on the movie page with one line: <CollectorGuideBeta slug={slug} />.
// Shows the fixed "On VHS" text plus the latest published AI guide; either one can appear without the other.
import { prisma } from "@/app/services/prisma";
import { COLLECTOR_GUIDE_SLUGS } from "@/collectorGuide/config";
import type { GuideContent } from "@/collectorGuide/pipeline/writer";
import { VHS_NOTES } from "@/collectorGuide/vhsNotes";
import CollectorGuideBetaClient from "./collector-guide-beta-client";

interface CollectorGuideBetaProps {
  slug: string;
}

export default async function CollectorGuideBeta({ slug }: CollectorGuideBetaProps) {
  if (!COLLECTOR_GUIDE_SLUGS.includes(slug)) return null;
  const vhsNotes = VHS_NOTES[slug] ?? [];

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
    if (!guide) return vhsNotes.length > 0 ? <CollectorGuideBetaClient vhsNotes={vhsNotes} /> : null;

    return (
      <CollectorGuideBetaClient
        vhsNotes={vhsNotes}
        guide={{
          content: guide.content as GuideContent,
          updatedAt: guide.createdAt.toISOString(),
          trackedSince: (firstSnapshot?.createdAt ?? guide.createdAt).toISOString(),
        }}
      />
    );
  } catch (err) {
    // A beta feature must never break the movie page.
    console.error("CollectorGuideBeta failed:", err);
    return vhsNotes.length > 0 ? <CollectorGuideBetaClient vhsNotes={vhsNotes} /> : null;
  }
}
