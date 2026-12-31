// Turns away crawlers that bring no visitors, before they can use bandwidth or compute.
// It only runs when the visitor's user agent matches the list below, so people never touch it.
// Not blocked on purpose: Google, Bing, DuckDuckGo, Apple, Ahrefs, AI search (ChatGPT, Perplexity)
// and link previews (Facebook, X, WhatsApp...).
// Keep the list in step with src/app/robots.ts. Netlify needs it written out here as plain text.
export default async function blockBots() {
  return new Response("Forbidden", { status: 403 });
}

export const config = {
  path: "/*",
  excludedPath: "/robots.txt", // they must be able to read that they are not welcome
  header: {
    "user-agent":
      "(SemrushBot|MJ12bot|DotBot|DataForSeoBot|BLEXBot|serpstatbot|Barkrowler|SeekportBot|MegaIndex|ZoominfoBot|AwarioBot|PetalBot|Bytespider|Amazonbot|meta-externalagent|CCBot|GPTBot|ClaudeBot|Diffbot|ImagesiftBot|omgili|Timpibot|Scrapy|python-requests)",
  },
};
