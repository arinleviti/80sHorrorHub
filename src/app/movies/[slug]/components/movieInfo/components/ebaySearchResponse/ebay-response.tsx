"use client";

import DirectImage from "@/app/components/direct-image";
import Link from "next/link";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import type { EbayItemSummary } from "@/app/services/ebay/getEbayItems";
import { DISPLAY_CATEGORY_ORDER, DisplayCategory } from "@/app/services/ebay/ebayCategories";
import styles from "./ebay-response.module.css";

interface EbayItemsListProps {
  ebayItems: EbayItemSummary[];
  filmName: string; // e.g. "The Burning (1981)"
}

// Text shown on the page only; the categories themselves stay as they are
const CATEGORY_LABELS: Partial<Record<DisplayCategory, string>> = {
  "Physical Media": "VHS & Physical Media",
};

function groupByCategory(items: EbayItemSummary[]): Map<DisplayCategory, EbayItemSummary[]> {
  const map = new Map<DisplayCategory, EbayItemSummary[]>();
  for (const item of items) {
    const cat = item.category ?? "Other";
    if (!map.has(cat)) map.set(cat, []);
    map.get(cat)!.push(item);
  }
  return map;
}

const EbayItemsList: React.FC<EbayItemsListProps> = ({ ebayItems, filmName }) => {
  if (!ebayItems || ebayItems.length === 0) {
    return <p className="text-muted-custom">No eBay items available.</p>;
  }

  const grouped = groupByCategory(ebayItems);
  const visibleCategories = DISPLAY_CATEGORY_ORDER.filter(
    (cat) => (grouped.get(cat)?.length ?? 0) > 0
  );

  if (visibleCategories.length === 0) {
    return <p className="text-muted-custom">No eBay items available.</p>;
  }

  return (
    <Card className="contributioncard">
      <Card.Header as="h2" className="heading-secondary">{filmName} VHS, Posters &amp; Memorabilia on eBay</Card.Header>
      <Card.Body>
        <p className={styles.note}>
          Picked automatically from eBay. Reprints can slip through, so check before you buy.{" "}
          <Link href="/guides/original-horror-collectibles">How to spot an original →</Link>
        </p>
        {visibleCategories.map((cat) => (
          <div key={cat} className={styles.categoryRow}>
            <h3 className={styles.categoryTitle}>{CATEGORY_LABELS[cat] ?? cat}</h3>
            <Row xs={3} sm={4} md={6} lg={7} className="g-3">
              {grouped.get(cat)!.map((item) => (
                <Col key={item.itemAffiliateWebUrl}>
                  <a
                    href={item.itemAffiliateWebUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.itemCard}
                    onClick={() => {
                      window.gtag?.("event", "ebay_item_click", {
                        item_title: item.title,
                        item_category: cat,           // e.g. "VHS", "Posters"
                        price: item.price?.value,
                        currency: item.price?.currency,
                        page_path: window.location.pathname, // which movie page
                      });
                    }}
                  >
                    {item.image?.imageUrl && (
                      <div className={styles.imageWrapper}>
                        <DirectImage
                          src={item.image.imageUrl}
                          alt={item.title}
                          fill
                          sizes="(max-width: 576px) 45vw, 180px"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    )}
                    <span className={styles.itemTitle}>{item.title}</span>
                    {item.price && (
                      <small className="text-muted-custom">
                        {item.price.value} {item.price.currency}
                      </small>
                    )}
                  </a>
                </Col>
              ))}
            </Row>
          </div>
        ))}
      </Card.Body>
    </Card>
  );
};

export default EbayItemsList;