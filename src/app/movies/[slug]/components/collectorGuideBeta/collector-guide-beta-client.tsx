"use client";

import { useEffect, useState } from "react";
import { GUIDE_SECTION_TITLES, VHS_SECTION_TITLE } from "@/collectorGuide/config";
import type { GuideContent } from "@/collectorGuide/pipeline/writer";
import styles from "./collector-guide-beta.module.css";

interface CollectorGuideBetaClientProps {
  vhsNotes: string[]; // fixed text, one item per paragraph
  // The AI-written part; missing until the film's first guide is published.
  guide?: {
    content: GuideContent;
    updatedAt: string; // ISO date of the published guide
    trackedSince: string; // ISO date of the film's first eBay snapshot
  };
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const SECTIONS = (Object.keys(GUIDE_SECTION_TITLES) as (keyof GuideContent)[]).map((key) => ({
  key,
  title: GUIDE_SECTION_TITLES[key],
}));

export default function CollectorGuideBetaClient({ vhsNotes, guide }: CollectorGuideBetaClientProps) {
  const [open, setOpen] = useState(false);

  // Escape closes the panel, like a standard side panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls="collector-guide"
        onClick={() => setOpen((o) => !o)}
      >
        Collector&apos;s Guide <span className={styles.badge}>Beta</span>
      </button>

      {/* Always rendered so the guide text is in the page's HTML for search engines; CSS slides it in
          and out. No backdrop, so the page stays scrollable while it is open. Inert while closed. */}
      <aside
        id="collector-guide"
        aria-label="Collector's Guide"
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
        inert={!open}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>
            Collector&apos;s Guide <span className={styles.badge}>Beta</span>
          </h2>
          <button type="button" className={styles.close} aria-label="Close" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>
        <div className={styles.body}>
          {vhsNotes.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{VHS_SECTION_TITLE}</h2>
              {vhsNotes.map((paragraph, i) => (
                <p key={i} className={styles.paragraph}>{paragraph}</p>
              ))}
            </section>
          )}
          {guide && (
            <>
              <p className={styles.note}>
                The sections below are AI-written from our current eBay selection and checked automatically
                against it. Updated {formatDate(guide.updatedAt)}. Prices tracked since{" "}
                {formatDate(guide.trackedSince)}; weekly and monthly trends appear as history builds up.
              </p>
              {SECTIONS.map(({ key, title }) => (
                <section key={key} className={styles.section}>
                  <h2 className={styles.sectionTitle}>{title}</h2>
                  {guide.content[key]
                    .split(/\n{2,}/)
                    .filter((p) => p.trim())
                    .map((paragraph, i) => (
                      <p key={i} className={styles.paragraph}>{paragraph}</p>
                    ))}
                </section>
              ))}
            </>
          )}
        </div>
      </aside>
    </>
  );
}
