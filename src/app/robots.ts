// Crawlers that bring no visitors. netlify/edge-functions/block-bots.ts blocks the ones that ignore this,
// so keep the two lists in step.
const UNWANTED_BOTS = [
  // SEO tools
  "SemrushBot", "MJ12bot", "DotBot", "DataForSeoBot", "BLEXBot", "serpstatbot", "Barkrowler",
  "SeekportBot", "MegaIndex", "ZoominfoBot", "AwarioBot",
  // AI training and data collection
  "PetalBot", "Bytespider", "Amazonbot", "meta-externalagent", "CCBot", "GPTBot", "ClaudeBot",
  "Diffbot", "ImagesiftBot", "omgili", "Timpibot",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: UNWANTED_BOTS, disallow: "/" },
    ],
    sitemap: "https://retrohorrorhub.com/sitemap.xml",
  };
}
